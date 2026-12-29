/** Search and result copy for the Florida condo lookup.
 *  Data comes from scripts/build-condo-lookup.py. */

/** A approved, S single-unit approval file, E expired, W withdrawn,
 *  R not approved, N not on HUD's list. */
export type FhaCode = "A" | "S" | "E" | "W" | "R" | "N";

export type CondoRow = [
  name: string,
  association: string,
  street: string,
  city: string,
  county: string,
  zip: string,
  fha: FhaCode,
  singleUnit: 0 | 1,
  leasing: 0 | 1,
  fhaShare: number | null,
  decided: string,
  expires: string,
  reserveStudy: 0 | 1,
];

export interface CondoBuilding {
  id: number;
  name: string;
  association: string;
  street: string;
  city: string;
  county: string;
  zip: string;
  fha: FhaCode;
  singleUnit: boolean;
  leasing: boolean;
  fhaShare: number | null;
  decided: string;
  expires: string;
  reserveStudy: boolean;
  /** Normalized words used for matching. */
  words: string[];
  nameKey: string;
}

const ALIASES: Record<string, string> = {
  saint: "st",
  street: "st",
  avenue: "ave",
  boulevard: "blvd",
  drive: "dr",
  road: "rd",
  lane: "ln",
  court: "ct",
  place: "pl",
  terrace: "ter",
  circle: "cir",
  parkway: "pkwy",
  highway: "hwy",
  north: "n",
  south: "s",
  east: "e",
  west: "w",
  bch: "beach",
  fort: "ft",
  apartments: "apts",
};

/** Words that appear in most names, so they never narrow a search. */
const FILLER = new Set(
  "a an the of at and in condo condos condominium condominiums association assn assoc inc fl florida".split(
    " ",
  ),
);

export function toWords(text: string): string[] {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f'’.]/g, "")
    .replace(/&/g, " and ")
    .split(/[^a-z0-9]+/)
    .filter((word) => word && !FILLER.has(word))
    .map((word) => ALIASES[word] ?? word);
}

export function decodeCondos(rows: CondoRow[]): CondoBuilding[] {
  return rows.map((row, id) => ({
    id,
    name: row[0],
    association: row[1],
    street: row[2],
    city: row[3],
    county: row[4],
    zip: row[5],
    fha: row[6],
    singleUnit: row[7] === 1,
    leasing: row[8] === 1,
    fhaShare: row[9],
    decided: row[10],
    expires: row[11],
    reserveStudy: row[12] === 1,
    words: toWords(
      `${row[0]} ${row[1]} ${row[2]} ${row[3]} ${row[4]} ${row[5]}`,
    ),
    nameKey: toWords(row[0]).join(" "),
  }));
}

/** Every typed word has to start a word in the building's details. */
export function searchCondos(
  buildings: CondoBuilding[],
  query: string,
): CondoBuilding[] {
  const terms = toWords(query);
  if (terms.join("").length < 2) return [];
  const phrase = terms.join(" ");
  const scored: { building: CondoBuilding; score: number }[] = [];

  for (const building of buildings) {
    if (!terms.every((t) => building.words.some((w) => w.startsWith(t)))) {
      continue;
    }
    const nameWords = building.nameKey.split(" ");
    let score = terms.filter((t) =>
      nameWords.some((w) => w.startsWith(t)),
    ).length;
    if (building.nameKey === phrase) score += 20;
    else if (building.nameKey.startsWith(phrase)) score += 10;
    else if (` ${building.nameKey}`.includes(` ${phrase}`)) score += 5;
    scored.push({ building, score });
  }

  return scored
    .sort(
      (a, b) =>
        b.score - a.score ||
        a.building.nameKey.length - b.building.nameKey.length ||
        a.building.name.localeCompare(b.building.name),
    )
    .map((entry) => entry.building);
}

export function formatDate(iso: string) {
  if (!iso) return "";
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Approvals lapse between data refreshes, so check the date as well. */
export function currentFhaCode(
  building: Pick<CondoBuilding, "fha" | "expires">,
  today = new Date().toISOString().slice(0, 10),
): FhaCode {
  return building.fha === "A" && building.expires < today ? "E" : building.fha;
}

export interface CondoVerdict {
  tone: "good" | "maybe" | "review";
  badge: string;
  headline: string;
  fha: string;
}

export function getVerdict(building: CondoBuilding): CondoVerdict {
  const code = currentFhaCode(building);
  const share = building.fhaShare;
  const capped = share !== null && share >= 10;

  if (code === "A") {
    return {
      tone: "good",
      badge: "FHA-approved",
      headline: "You can use an FHA loan in this building.",
      fha: `HUD's approval runs through ${formatDate(building.expires)}. FHA buyers can put 3.5% down with a 580+ credit score, as long as the approval is still active when your lender orders the FHA case number.`,
    };
  }
  if (code === "S") {
    return {
      tone: "maybe",
      badge: "FHA one unit at a time",
      headline: "FHA may still work here through Single-Unit Approval.",
      fha: capped
        ? `The building isn't FHA-approved, but HUD has a single-unit approval file for it. HUD shows ${share}% of units with FHA loans, and the usual cap is 10%, so a new approval may have to wait.`
        : "The building isn't FHA-approved, but HUD has a single-unit approval file for it. Your lender can ask FHA to approve just your unit, up to a cap of 10% of the units in most buildings.",
    };
  }

  const singleUnit =
    " Your lender can still ask about Single-Unit Approval, which clears one unit without approving the whole building.";
  if (code === "E") {
    return {
      tone: "maybe",
      badge: "FHA approval expired",
      headline: "This building was FHA-approved, but the approval ran out.",
      fha: `The approval ended ${formatDate(building.expires)}.${singleUnit}`,
    };
  }
  if (code === "W") {
    return {
      tone: "review",
      badge: "FHA approval withdrawn",
      headline: "Plan on a conventional or non-warrantable loan here.",
      fha: `HUD lists this building's approval as withdrawn.${singleUnit}`,
    };
  }
  if (code === "R") {
    return {
      tone: "review",
      badge: "Not FHA-approved",
      headline: "Plan on a conventional or non-warrantable loan here.",
      fha: building.leasing
        ? "HUD's file lists the building as ineligible because of its leasing rules. That can change if the association amends them, so ask for the current documents."
        : `HUD has a file for this building but no active approval.${singleUnit}`,
    };
  }
  return {
    tone: "review",
    badge: "Not on HUD's list",
    headline: "Your lender will need to review this building.",
    fha: `The building isn't on HUD's FHA list.${singleUnit}`,
  };
}

export function requestEmail(name: string) {
  return `Hello,

I'm buying a unit at ${name} and my lender needs to review the building. Could you please send:

1. The current annual budget, showing how much goes to reserves
2. The latest reserve study (SIRS) and milestone inspection report, if required
3. Any current or planned special assessments, with the amount per unit
4. The master insurance policy, including wind and flood coverage
5. The completed condo questionnaire, including owner-occupancy, late dues, and any lawsuits

Thank you!`;
}
