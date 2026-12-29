"use client";

import Link from "next/link";
import { useDeferredValue, useMemo, useRef, useState } from "react";
import {
  currentFhaCode,
  decodeCondos,
  getVerdict,
  requestEmail,
  searchCondos,
  type CondoBuilding,
  type CondoRow,
} from "@/lib/condo-lookup";

const PAGE_SIZE = 6;

const toneClass = {
  good: "bg-brand-green text-white",
  maybe: "bg-review-gold/25 text-dark-green",
  review: "bg-dark-green/10 text-dark-green",
} as const;

const linkClass = "font-semibold text-brand-green underline underline-offset-2";

let cached: Promise<CondoBuilding[]> | null = null;

function loadCondos() {
  cached ??= fetch("/data/florida-condos.json")
    .then((response) => {
      if (!response.ok) throw new Error(`Condo data ${response.status}`);
      return response.json() as Promise<{ rows: CondoRow[] }>;
    })
    .then((data) => decodeCondos(data.rows))
    .catch((error) => {
      cached = null;
      throw error;
    });
  return cached;
}

function place(building: CondoBuilding) {
  return [
    building.street.split("; ")[0],
    [building.city, building.zip].filter(Boolean).join(" "),
  ]
    .filter(Boolean)
    .join(", ");
}

export function CondoLookup() {
  const [query, setQuery] = useState("");
  const [buildings, setBuildings] = useState<CondoBuilding[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [selected, setSelected] = useState<CondoBuilding | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);

  const deferredQuery = useDeferredValue(query);
  const matches = useMemo(
    () => (buildings ? searchCondos(buildings, deferredQuery) : []),
    [buildings, deferredQuery],
  );
  const searching = query.trim().length >= 2;

  const load = () => {
    if (buildings) return;
    setFailed(false);
    loadCondos().then(setBuildings, () => setFailed(true));
  };

  const choose = (building: CondoBuilding) => {
    setSelected(building);
    requestAnimationFrame(() => resultRef.current?.focus());
  };

  const reset = () => {
    setSelected(null);
    setQuery("");
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  return (
    <div className="rounded-2xl bg-white p-5 shadow-[0_18px_50px_rgba(0,0,0,0.18)] sm:p-8">
      {selected ? (
        <CondoResult
          building={selected}
          headingRef={resultRef}
          onReset={reset}
        />
      ) : (
        <>
          <label
            htmlFor="condo-search"
            className="block text-[18px] font-bold text-dark-green"
          >
            Which building are you looking at?
          </label>
          <input
            ref={inputRef}
            id="condo-search"
            type="search"
            autoComplete="off"
            value={query}
            placeholder="Building name, street, city, or ZIP"
            onFocus={load}
            onChange={(event) => {
              load();
              setQuery(event.target.value);
              setLimit(PAGE_SIZE);
            }}
            className="mt-3 w-full rounded-xl border border-border-gray bg-white px-4 py-3.5 text-[17px] font-semibold text-dark-green placeholder:font-normal placeholder:text-dark-green/50 focus:border-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green/20"
          />

          <p aria-live="polite" className="mt-3 text-[14px] text-dark-green/70">
            {failed
              ? "The building list didn't load. Check your connection and type again."
              : !searching
                ? "Try “Brickell” or “33139”."
                : !buildings
                  ? "Loading buildings…"
                  : matches.length === 0
                    ? "No match yet. Try fewer words, or just the street name."
                    : `${matches.length.toLocaleString("en-US")} ${matches.length === 1 ? "building" : "buildings"} found`}
          </p>

          {searching && matches.length > 0 && (
            <ul className="mt-3 divide-y divide-border-gray/70 border-t border-border-gray/70">
              {matches.slice(0, limit).map((building) => (
                <li key={building.id}>
                  <button
                    type="button"
                    onClick={() => choose(building)}
                    className="flex w-full flex-col gap-2 py-3.5 text-left hover:bg-green-tint sm:flex-row sm:items-center sm:justify-between sm:px-2"
                  >
                    <span>
                      <span className="block text-[16px] font-bold text-dark-green">
                        {building.name}
                      </span>
                      <span className="block text-[14px] text-dark-green/70">
                        {place(building)}
                      </span>
                    </span>
                    <StatusBadge building={building} />
                  </button>
                </li>
              ))}
            </ul>
          )}

          {searching && matches.length > limit && (
            <button
              type="button"
              onClick={() => setLimit(limit + 12)}
              className="mt-3 text-[15px] font-bold text-brand-green underline-offset-2 hover:underline"
            >
              Show more buildings
            </button>
          )}

          {searching && buildings && matches.length === 0 && (
            <div className="mt-4 rounded-xl bg-green-tint p-5 text-[15px] leading-relaxed text-dark-green/80">
              <p>
                <strong className="text-dark-green">
                  Can&apos;t find your building?
                </strong>{" "}
                It may be newer, shorter than three stories, or listed under
                another name. You can still get a loan there. Your lender will
                review the building directly.
              </p>
              <CtaLink
                href="/check-non-qm-loan-eligibility"
                text="Check Your Condo Loan Options"
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}

function StatusBadge({ building }: { building: CondoBuilding }) {
  const verdict = getVerdict(building);
  return (
    <span
      className={`w-fit shrink-0 rounded-full px-3 py-1 text-[13px] font-bold ${toneClass[verdict.tone]}`}
    >
      {verdict.badge}
    </span>
  );
}

function CtaLink({ href, text }: { href: string; text: string }) {
  return (
    <Link
      href={href}
      data-lead-cta-location="condo-lookup"
      className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-brand-green px-7 py-3.5 text-center text-[16px] font-bold text-white transition-shadow hover:shadow-[0_4px_20px_rgba(0,105,72,0.4)] sm:w-auto"
    >
      {text}
    </Link>
  );
}

function CondoResult({
  building,
  headingRef,
  onReset,
}: {
  building: CondoBuilding;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onReset: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const verdict = getVerdict(building);
  const code = currentFhaCode(building);
  const fhaPath = code === "A" || code === "S";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(requestEmail(building.name));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const facts = [
    { label: "FHA loan", text: verdict.fha },
    {
      label: "Conventional loan",
      text: "Your lender has to review the building's budget, reserves, insurance, and repairs. Fannie Mae and Freddie Mac don't publish which buildings pass, so ask for this review before your inspection period ends.",
    },
    {
      label: "Reserve study",
      text: building.reserveStudy
        ? "The association has reported a structural integrity reserve study (SIRS) to the state. Ask for a copy, and check that the budget actually funds what it recommends."
        : "No state filing appears under this name. Buildings three stories or taller need a structural integrity reserve study (SIRS), so ask whether it's done. Some associations file under a slightly different name.",
    },
    {
      label: "If the building doesn't pass",
      text: "A non-warrantable condo loan can still get you to closing, often with 15% to 25% down.",
    },
  ];

  return (
    <div>
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="text-[24px] font-bold leading-tight text-dark-green outline-none sm:text-[28px]"
          >
            {building.name}
          </h2>
          <p className="mt-1 text-[15px] text-dark-green/70">
            {place(building)}
            {building.county ? ` · ${building.county} County` : ""}
          </p>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="w-fit shrink-0 text-[15px] font-bold text-brand-green underline-offset-2 hover:underline"
        >
          Search again
        </button>
      </div>

      <div className="mt-5">
        <StatusBadge building={building} />
        <p className="mt-3 text-[19px] font-bold leading-snug text-dark-green">
          {verdict.headline}
        </p>
      </div>

      <dl className="mt-5 divide-y divide-border-gray/70 border-y border-border-gray/70">
        {facts.map((fact) => (
          <div
            key={fact.label}
            className="grid gap-1 py-4 sm:grid-cols-[190px_1fr] sm:gap-6"
          >
            <dt className="text-[15px] font-bold text-dark-green">
              {fact.label}
            </dt>
            <dd className="text-[15px] leading-relaxed text-dark-green/80">
              {fact.text}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <div className="rounded-xl bg-green-tint p-5">
          <h3 className="text-[17px] font-bold text-dark-green">
            Get the building&apos;s papers
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-dark-green/80">
            Send this to the listing agent or the association. It asks for the
            five things your lender will want.
          </p>
          <button
            type="button"
            onClick={copy}
            className="mt-4 w-full rounded-full border-2 border-brand-green bg-white px-6 py-3 text-[15px] font-bold text-brand-green hover:bg-green-tint sm:w-auto"
          >
            {copied ? "Email copied" : "Copy the Email"}
          </button>
          <details className="mt-3 text-[14px] text-dark-green/80">
            <summary className="cursor-pointer font-semibold text-brand-green">
              Read it first
            </summary>
            <p className="mt-2 whitespace-pre-line leading-relaxed">
              {requestEmail(building.name)}
            </p>
          </details>
        </div>
        <div className="rounded-xl bg-green-tint p-5">
          <h3 className="text-[17px] font-bold text-dark-green">
            See what you qualify for
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-dark-green/80">
            {fhaPath
              ? "Find out if FHA fits your income and credit before you make an offer here."
              : "We'll match you with a loan that fits this kind of building before you make an offer."}{" "}
            Read more about{" "}
            <Link href="/home-loan/condo-loan" className={linkClass}>
              Florida condo loans
            </Link>
            .
          </p>
          <CtaLink
            href={
              fhaPath
                ? "/check-fha-loan-eligibility"
                : "/check-non-qm-loan-eligibility"
            }
            text={
              fhaPath
                ? "Check Your FHA Eligibility"
                : "Check Your Condo Loan Options"
            }
          />
        </div>
      </div>
    </div>
  );
}
