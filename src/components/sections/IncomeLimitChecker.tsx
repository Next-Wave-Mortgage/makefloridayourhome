"use client";

import { useMemo, useState } from "react";
import {
  CalcField,
  DollarInput,
  calcInputClass,
  usd,
} from "@/components/shared/CalculatorFields";
import { HOMETOWN_HEROES_LIMITS } from "@/data/hometown-heroes-limits";

// Compares a buyer's income with both Hometown Heroes tests for a county, then
// shows what changes if a partner stays off the loan, which counties would
// still work, and the minimum down payment on loans with no income limit.
//
// TBA counts every borrower on the loan. Bond counts every occupant 18+, plus
// a spouse. Conventional 97% financing stops at the baseline conforming limit.

const CONFORMING_BASELINE_2027 = 855_400;

function Verdict({
  title,
  counted,
  limit,
}: {
  title: string;
  counted: number;
  limit: number;
}) {
  const over = counted - limit;
  const ok = over <= 0;
  return (
    <div className="rounded-2xl bg-white/[0.09] p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[13px] font-semibold text-white/85">{title}</p>
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-[12px] font-bold ${
            ok ? "bg-green-tint text-brand-green" : "bg-white text-dark-green"
          }`}
        >
          {ok ? "Under" : "Over"}
        </span>
      </div>
      <p className="mt-2 text-[22px] font-bold leading-tight">
        {usd(Math.abs(over))} {ok ? "under" : "over"}
      </p>
      <p className="mt-1 text-[13px] text-white/75">
        {usd(counted)} counted, {usd(limit)} limit
      </p>
    </div>
  );
}

export function IncomeLimitChecker() {
  const [countyName, setCountyName] = useState("Hillsborough");
  const [yourIncome, setYourIncome] = useState(110_000);
  const [partnerIncome, setPartnerIncome] = useState(75_000);
  const [partnerOnLoan, setPartnerOnLoan] = useState(true);
  const [otherIncome, setOtherIncome] = useState(0);
  const [bigHousehold, setBigHousehold] = useState(false);
  const [price, setPrice] = useState(450_000);

  const county =
    HOMETOWN_HEROES_LIMITS.find((c) => c.county === countyName) ??
    HOMETOWN_HEROES_LIMITS[0];

  const result = useMemo(() => {
    const loanIncome = yourIncome + (partnerOnLoan ? partnerIncome : 0);
    const householdIncome = yourIncome + partnerIncome + otherIncome;
    const bondLimit = bigHousehold ? county.bond3 : county.bond12;
    const underTba = loanIncome <= county.tba;
    const underBond = householdIncome <= bondLimit;

    const otherCounties = HOMETOWN_HEROES_LIMITS.filter(
      (c) => c.county !== county.county && c.tba >= loanIncome,
    ).sort((a, b) => b.tba - a.tba);

    return {
      loanIncome,
      householdIncome,
      bondLimit,
      qualifies: underTba || underBond,
      soloWorks:
        !underTba &&
        partnerOnLoan &&
        partnerIncome > 0 &&
        yourIncome <= county.tba,
      otherCounties,
      conventionalDown: Math.max(
        price * 0.03,
        price - CONFORMING_BASELINE_2027,
      ),
      fhaDown: Math.max(price * 0.035, price - county.fhaLimit),
    };
  }, [
    county,
    yourIncome,
    partnerIncome,
    partnerOnLoan,
    otherIncome,
    bigHousehold,
    price,
  ]);

  return (
    <div className="not-prose my-10 overflow-hidden rounded-3xl border border-border-gray/50 bg-white shadow-[0_20px_60px_rgba(0,40,28,0.14)]">
      <div className="grid lg:grid-cols-2">
        <div className="space-y-5 p-6 sm:p-8">
          <p className="text-[18px] font-bold leading-snug text-dark-green">
            Hometown Heroes Income Limit Checker
          </p>

          <CalcField label="County where you're buying" htmlFor="limit-county">
            <select
              id="limit-county"
              value={countyName}
              onChange={(e) => setCountyName(e.target.value)}
              className={calcInputClass}
            >
              {HOMETOWN_HEROES_LIMITS.map((c) => (
                <option key={c.county} value={c.county}>
                  {c.county}
                </option>
              ))}
            </select>
          </CalcField>

          <CalcField
            label="Your yearly income before taxes"
            htmlFor="limit-you"
            hint="Include overtime and bonuses you've earned for two years or more."
          >
            <DollarInput
              id="limit-you"
              value={yourIncome}
              onChange={setYourIncome}
            />
          </CalcField>

          <div>
            <CalcField
              label="Spouse or partner's yearly income"
              htmlFor="limit-partner"
            >
              <DollarInput
                id="limit-partner"
                value={partnerIncome}
                onChange={setPartnerIncome}
              />
            </CalcField>
            <label className="mt-2.5 flex items-center gap-2.5 text-[13px] font-semibold text-dark-green/80">
              <input
                type="checkbox"
                checked={partnerOnLoan}
                onChange={(e) => setPartnerOnLoan(e.target.checked)}
                className="h-4 w-4 accent-brand-green"
              />
              They&apos;ll be on the loan with me
            </label>
          </div>

          <div>
            <CalcField
              label="Income of other adults in the home"
              htmlFor="limit-others"
            >
              <DollarInput
                id="limit-others"
                value={otherIncome}
                onChange={setOtherIncome}
              />
            </CalcField>
            <label className="mt-2.5 flex items-center gap-2.5 text-[13px] font-semibold text-dark-green/80">
              <input
                type="checkbox"
                checked={bigHousehold}
                onChange={(e) => setBigHousehold(e.target.checked)}
                className="h-4 w-4 accent-brand-green"
              />
              Three or more people will live there
            </label>
          </div>

          <CalcField label="Home price" htmlFor="limit-price">
            <DollarInput id="limit-price" value={price} onChange={setPrice} />
          </CalcField>
        </div>

        <div
          className="flex flex-col gap-4 bg-brand-green p-6 text-white sm:p-8"
          aria-live="polite"
        >
          <p className="text-[20px] font-bold leading-snug">
            {result.qualifies
              ? `Your income fits Hometown Heroes in ${county.county} County`
              : `You're over both limits in ${county.county} County`}
          </p>

          <Verdict
            title="Borrower income limit (TBA)"
            counted={result.loanIncome}
            limit={county.tba}
          />
          <Verdict
            title="Household income limit (Bond)"
            counted={result.householdIncome}
            limit={result.bondLimit}
          />

          {result.qualifies ? (
            <p className="text-[14px] leading-relaxed text-white/85">
              Income is one test. You also need an eligible full-time job and a
              640 credit score.{" "}
              <a
                href="/check-hometown-heroes-eligibility"
                className="font-bold text-white underline underline-offset-4"
              >
                Check the rest of the Hometown Heroes rules
              </a>
            </p>
          ) : (
            <div className="space-y-3 text-[14px] leading-relaxed text-white/85">
              {result.soloWorks ? (
                <p>
                  <strong className="text-white">
                    You fit the borrower limit on your own.
                  </strong>{" "}
                  Your {usd(yourIncome)} is under {usd(county.tba)}. This works
                  if you can qualify for the mortgage without your
                  partner&apos;s income.
                </p>
              ) : null}
              {result.otherCounties.length > 0 ? (
                <p>
                  <strong className="text-white">
                    {usd(result.loanIncome)} is under the limit in{" "}
                    {result.otherCounties.length} other{" "}
                    {result.otherCounties.length === 1 ? "county" : "counties"}
                  </strong>
                  , including{" "}
                  {result.otherCounties
                    .slice(0, 4)
                    .map((c) => c.county)
                    .join(", ")}
                  .
                </p>
              ) : (
                <p>No Florida county has a limit above this income.</p>
              )}
            </div>
          )}

          <div className="mt-auto rounded-2xl bg-white p-4 text-dark-green">
            <p className="text-[13px] font-bold">
              Minimum down payment on {usd(price)}, no income limit
            </p>
            <dl className="mt-2 divide-y divide-border-gray/50 text-[14px]">
              {[
                ["Conventional, first-time buyer", result.conventionalDown],
                ["FHA", result.fhaDown],
                ["VA, eligible service", 0],
              ].map(([label, amount]) => (
                <div key={label} className="flex justify-between gap-4 py-2">
                  <dt>{label}</dt>
                  <dd className="font-bold text-brand-green">
                    {usd(amount as number)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <p className="text-[12px] leading-relaxed text-white/70">
            Estimate only. Uses Florida Housing&apos;s 2026 limits outside
            targeted areas and 2027 FHA and conforming loan limits. Your lender
            decides which income counts.
          </p>
        </div>
      </div>
    </div>
  );
}
