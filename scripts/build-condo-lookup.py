#!/usr/bin/env python3
"""Rebuild the data behind /fha-approved-condos-florida.

Run `npm run refresh:condos` to do both steps:
  node scripts/export-condo-reserve-studies.mjs sirs.xlsx
  python3 scripts/build-condo-lookup.py sirs.xlsx

1. HUD's FHA condo list for Florida is fetched live (about 200 small pages).
2. The state's reserve study (SIRS) list is read from the exported spreadsheet.
   https://www2.myfloridalicense.com/condos-timeshares-mobile-homes/condominiums-and-cooperatives-sirs-reporting/

Writes public/data/florida-condos.json (searched in the browser) and
src/data/condos/fha-approved.json (the server-rendered approved list). If the
numbers move far more than a month should allow, it stops without writing.
"""
import collections
import datetime
import html
import json
import re
import sys
import time
import urllib.parse
import urllib.request
import zipfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parent.parent
HUD_URL = "https://entp.hud.gov/idapp/html/condo1.cfm"
PAGE = 25


def fetch_hud_page(start):
    fields = dict(
        FAPPROVAL_METHOD="NEW", FSORTED_BY="county", FSTATE="FL", FCOUNTY="",
        FCONDO_ID="", FCONDO_NAME="", FCITY="", FZIP="", FSTATUS_CODE="X",
        FSEARCH_TYPE="P", FBEGIN_MO="", FBEGIN_DY="", FBEGIN_YR="", FEND_MO="",
        FEND_DY="", FEND_YR="", CAME_FROM="oth", IN_FHAC="true",
        startAt=start, maxRows=start + PAGE - 1,  # maxRows is the last record
        pageIn="https://entp.hud.gov/idapp/html/condlook.cfm",
        thisPage="condo1.cfm",
    )
    request = urllib.request.Request(
        HUD_URL,
        urllib.parse.urlencode(fields).encode(),
        {"User-Agent": "Mozilla/5.0", "Referer": HUD_URL},
    )
    for attempt in range(4):
        try:
            text = urllib.request.urlopen(request, timeout=60).read().decode("utf-8", "replace")
            rows = parse_hud_rows(text)
            if rows:
                return text, rows
        except OSError:
            pass
        time.sleep(1 + attempt)
    raise SystemExit(f"HUD page starting at {start} failed")


def parse_hud_rows(text):
    def clean(cell):
        cell = re.sub(r"<br\s*/?>", "\n", cell).replace("\n", " | ")
        cell = html.unescape(re.sub(r"<[^>]+>", "", cell))
        return re.sub(r"(\| )+", "| ", re.sub(r"\s+", " ", cell)).strip(" |")

    rows = []
    for row in re.findall(r"(?is)<tr.*?</tr>", text):
        cells = [clean(c) for c in re.findall(r"(?is)<t[dh].*?</t[dh]>", row)]
        if len(cells) == 13 and re.match(r"[A-Z]\w+ .*\d{3}", cells[1]):
            rows.append(cells)
    return rows


def fetch_hud():
    first, rows = fetch_hud_page(1)
    total = int(re.search(r"\((\d+) records were selected", first)[1])
    with ThreadPoolExecutor(6) as pool:
        for _, page in pool.map(fetch_hud_page, range(1 + PAGE, total + 1, PAGE)):
            rows += page
    unique = {r[1]: r for r in rows}
    if len(unique) != total:
        raise SystemExit(f"Expected {total} HUD records, got {len(unique)}")
    return list(unique.values())


def read_sirs(path):
    ns = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"
    book = zipfile.ZipFile(path)
    strings = [
        "".join(t.text or "" for t in s.iter(ns + "t"))
        for s in ElementTree.fromstring(book.read("xl/sharedStrings.xml"))
    ]
    rows = []
    for row in ElementTree.fromstring(book.read("xl/worksheets/sheet1.xml")).iter(ns + "row"):
        cells = {}
        for cell in row:
            value = cell.find(ns + "v")
            text = value.text if value is not None else ""
            if cell.get("t") == "s":
                text = strings[int(text)]
            cells[re.match("[A-Z]+", cell.get("r"))[0]] = (text or "").strip()
        rows.append([cells.get(c, "") for c in "ABCDE"])
    if rows[0] != ["Project Name", "Association Name", "City", "Zip Code", "County"]:
        raise SystemExit(f"Unexpected SIRS columns: {rows[0]}")
    return rows[1:]


FILLER = (
    r"\b(A|AN|THE|CONDO|CONDOS|CONDOMIN\w*|ASSN|ASSOC|ASSOCIATION|INC|ASSNINC|NO|NUMBER|OF|AT|AND)\b"
)


def match_key(name):
    name = name.upper().replace("&", " AND ").replace("'", "").replace("@", " AT ")
    name = re.sub(r"[^A-Z0-9 ]", " ", name)
    return " ".join(re.sub(FILLER, " ", name).split())


KEEP_UPPER = set("II III IV VI VII VIII IX XI XII XIII XIV XV XVI XVII NE NW SE SW LLC HOA US".split())
KEEP_LOWER = set("of at the and by on in".split())


def title(text):
    text = re.sub(r"[\s*]+", " ", text).strip(" ,.")
    text = re.sub(r"(?i)^(.*?),? (the)$", r"\2 \1", text)
    text = re.sub(r"(?i),?\s+an? condo(minium)?s?$", "", text)
    text = re.sub(r"(?i)^(.*?),? (the)$", r"\2 \1", text)
    words = []
    for i, word in enumerate(text.split(" ")):
        bare = re.sub(r"\W", "", word)
        if bare.upper() in KEEP_UPPER:
            words.append(word.upper())
        elif i and word.lower() in KEEP_LOWER:
            words.append(word.lower())
        else:
            words.append(
                re.sub(r"(^|[^A-Za-z'’0-9])([a-z])", lambda m: m[1] + m[2].upper(), word.lower())
            )
    return re.sub(r"\bMc([a-z])", lambda m: "Mc" + m[1].upper(), " ".join(words)).replace("A1a", "A1A")


def city_name(text):
    text = re.sub(r"(?i),? fl(orida)?$", "", text.strip())
    for pattern, full in (
        (r"\bBCH\b", "BEACH"), (r"\bFT\b\.?", "FORT"), (r"\bPT\b\.?", "PORT"),
        (r"^N\b\.?", "NORTH"), (r"^S\b\.?", "SOUTH"), (r"^W\b\.?", "WEST"),
        (r"\b(ST|SAINT)\b\.?", "ST."), (r"\bSPGS\b", "SPRINGS"),
    ):
        text = re.sub(pattern, full, text.upper())
    return title(text).replace("St ", "St. ")


def county_name(text):
    name = title(re.sub(r"(?i) county$", "", text.strip()))
    return {
        "Dade": "Miami-Dade", "Desoto": "DeSoto", "Saint Johns": "St. Johns",
        "St Johns": "St. Johns", "St Lucie": "St. Lucie", "Saint Lucie": "St. Lucie",
    }.get(name, name)


def iso_date(text):
    m = re.match(r"(\d\d)/(\d\d)/(\d{4})", text)
    return f"{m[3]}-{m[1]}-{m[2]}" if m else ""


def build(hud, sirs):
    groups = collections.defaultdict(list)
    for name, _, where, county, notes, _, fha_share, _, _, status, _, decided, expires in hud:
        if re.search(r"DO NOT USE", notes, re.I):  # HUD duplicate IDs
            continue
        street, city_line = where.split(" | ", 1) if " | " in where else ("", where)
        m = re.match(r"(.*?),? ?FL (\d{5})", city_line)
        zip_code = "" if m[2] == "00000" else m[2]
        # HUD files single-unit approval projects under the status "Rejected".
        # https://entp.hud.gov/sfohlp/f17cndlfdhlpp.cfm?page=h
        single = bool(re.search(r"single[\s-]*unit|\bSUA\b|concentration\s+restricted", notes, re.I))
        code = {
            "Approved": "A", "Expired": "E", "Withdrawn": "W",
            "Rejected": "S" if single else "R",
        }[status]
        leasing = bool(re.search(r"leas|short.?term", notes, re.I) and re.search(r"ineligible|not eligible", notes, re.I))
        try:
            share = float(fha_share.strip("%"))
        except ValueError:
            share = None
        key = (match_key(name) or name, zip_code or m[1])
        groups[key].append(dict(
            name=name, street=title(street), city=city_name(m[1]), zip=zip_code,
            county=county_name(county), code=code, single=single, leasing=leasing,
            share=share, decided=iso_date(decided), expires=iso_date(expires),
        ))

    records, by_zip = [], collections.defaultdict(list)
    for (key, _), rows in groups.items():
        rows.sort(key=lambda r: r["decided"], reverse=True)
        best = next((r for r in rows if r["code"] == "A"), rows[0])
        record = dict(
            best, key=key, assoc="", sirs=0,
            single=any(r["single"] for r in rows),
            share=max((r["share"] for r in rows if r["share"] is not None), default=None),
            street="; ".join(dict.fromkeys(r["street"] for r in rows if r["street"])),
        )
        records.append(record)
        by_zip[record["zip"]].append(record)

    added = {}
    for project, association, city, zip_code, county in sirs:
        zip_code = zip_code[:5]
        unnamed = "MISSING" in project.upper() or not project
        name = association if unnamed else project
        name = re.sub(r"(?i)[\s,]*\b(assn|assoc|association)\b\.?", "", name) if unnamed else name
        name = re.sub(r"(?i)[\s,]*\binc\b\.?\s*$", "", name)
        key = match_key(name)
        hits = [
            r for r in by_zip.get(zip_code, [])
            if key and (r["key"] == key or (
                # HUD cuts names off at 30 characters
                len(r["name"]) >= 29 and len(r["key"]) > 14 and key.startswith(r["key"])
            ))
        ]
        if len(hits) == 1:
            hits[0]["sirs"] = 1
            if len(hits[0]["name"]) >= 29:
                hits[0]["name"] = name
            continue
        if (key, zip_code) in added:
            continue
        shows_assoc = not unnamed and match_key(association) != key
        added[(key, zip_code)] = dict(
            name=name, assoc=title(association) if shows_assoc else "", street="",
            city=city_name(city), zip=zip_code, county=county_name(county), code="N",
            single=False, leasing=False, share=None, decided="", expires="", sirs=1,
        )
    records += added.values()

    zip_county = collections.defaultdict(collections.Counter)
    for r in records:
        if r["zip"] and r["county"]:
            zip_county[r["zip"]][r["county"]] += 1
    for r in records:
        r["name"] = title(r["name"])
        if not r["county"] and zip_county[r["zip"]]:
            r["county"] = zip_county[r["zip"]].most_common(1)[0][0]
    records.sort(key=lambda r: (r["name"], r["zip"]))
    return records


def check_change(records, sirs):
    """Stop if a source looks broken instead of publishing a gutted list."""
    old = json.loads((ROOT / "src/data/condos/fha-approved.json").read_text())
    approved = sum(r["code"] == "A" for r in records)
    problems = []
    for label, before, after, low, high in (
        ("Buildings", old["total"], len(records), 0.9, 1.25),
        ("Reserve studies", old["reserveStudies"], len(sirs), 0.9, 1.4),
        ("FHA-approved condos", len(old["approved"]), approved, 0.7, 1.5),
    ):
        print(f"{label}: {before} -> {after}")
        if not before * low <= after <= before * high:
            problems.append(f"{label} went from {before} to {after}")
    for field in ("name", "zip"):
        missing = sum(not r[field] for r in records) / len(records)
        if missing > 0.1:
            problems.append(f"{missing:.0%} of buildings have no {field}")
    if problems:
        raise SystemExit("STOPPED, nothing written. " + "; ".join(problems))


def main():
    hud, sirs = fetch_hud(), read_sirs(sys.argv[1])
    records = build(hud, sirs)
    check_change(records, sirs)
    as_of = datetime.date.today().isoformat()
    rows = [
        [r["name"], r["assoc"], r["street"], r["city"], r["county"], r["zip"], r["code"],
         int(r["single"]), int(r["leasing"]), r["share"], r["decided"], r["expires"], r["sirs"]]
        for r in records
    ]
    (ROOT / "public/data/florida-condos.json").write_text(
        json.dumps({"asOf": as_of, "rows": rows}, separators=(",", ":"), ensure_ascii=False)
    )
    approved = [
        {k: r[k] for k in ("name", "street", "city", "county", "zip", "expires")}
        for r in records if r["code"] == "A"
    ]
    (ROOT / "src/data/condos/fha-approved.json").write_text(
        json.dumps({
            "asOf": as_of, "total": len(records),
            "reserveStudies": len(sirs), "approved": approved,
        }, indent=2, ensure_ascii=False) + "\n"
    )
    print(len(hud), "HUD records,", len(sirs), "SIRS filings,", len(records), "buildings")
    print(collections.Counter(r["code"] for r in records), "in both:",
          sum(r["code"] != "N" and r["sirs"] for r in records))


if __name__ == "__main__":
    main()
