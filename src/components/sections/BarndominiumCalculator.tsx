"use client";

import { useMemo, useState } from "react";
import {
  CalcField,
  DollarInput,
  NumberInput,
  ResultRow,
  monthlyPayment,
  usd,
} from "@/components/shared/CalculatorFields";

// Turns a barndominium plan into a loan amount, cash to bring, and payment.
// Land the buyer already owns counts toward the down payment, which is how
// construction-to-permanent loans treat it. Income uses a 45% debt-to-income cap.

const CUSHION = 0.1;
const MAX_DTI = 0.45;

export function BarndominiumCalculator() {
  const [livingSqft, setLivingSqft] = useState(1_800);
  const [livingCost, setLivingCost] = useState(150);
  const [shopSqft, setShopSqft] = useState(1_000);
  const [shopCost, setShopCost] = useState(60);
  const [siteWork, setSiteWork] = useState(50_000);
  const [land, setLand] = useState(90_000);
  const [ownsLand, setOwnsLand] = useState(true);
  const [downPct, setDownPct] = useState(10);
  const [rate, setRate] = useState(7.25);
  const [taxesInsurance, setTaxesInsurance] = useState(650);
  const [debts, setDebts] = useState(600);

  const r = useMemo(() => {
    const building = livingSqft * livingCost + shopSqft * shopCost;
    const cushion = (building + siteWork) * CUSHION;
    const total = building + siteWork + cushion + land;
    const down = total * (downPct / 100);
    const landEquity = ownsLand ? land : 0;
    const cash = Math.max(0, down - landEquity);
    const loan = total - Math.max(down, landEquity);
    const principalInterest =
      rate > 0 ? monthlyPayment(loan, rate / 100) : loan / 360;
    const housing = principalInterest + taxesInsurance;
    return {
      building,
      cushion,
      total,
      cash,
      loan,
      principalInterest,
      housing,
      income: ((housing + debts) / MAX_DTI) * 12,
    };
  }, [
    livingSqft,
    livingCost,
    shopSqft,
    shopCost,
    siteWork,
    land,
    ownsLand,
    downPct,
    rate,
    taxesInsurance,
    debts,
  ]);

  return (
    <div className="not-prose my-10 overflow-hidden rounded-3xl border border-border-gray/50 bg-white shadow-[0_20px_60px_rgba(0,40,28,0.14)]">
      <div className="grid lg:grid-cols-2">
        <div className="space-y-5 p-6 sm:p-8">
          <p className="text-[18px] font-bold leading-snug text-dark-green">
            Florida Barndominium Build Calculator
          </p>
          <div className="grid grid-cols-2 items-end gap-4">
            <CalcField label="Living area" htmlFor="barndo-living">
              <NumberInput
                id="barndo-living"
                value={livingSqft}
                onChange={setLivingSqft}
                max={10_000}
                step={50}
                suffix="sq ft"
              />
            </CalcField>
            <CalcField label="Cost per sq ft" htmlFor="barndo-living-cost">
              <DollarInput
                id="barndo-living-cost"
                value={livingCost}
                onChange={setLivingCost}
                max={1_000}
              />
            </CalcField>
            <CalcField label="Shop or garage" htmlFor="barndo-shop">
              <NumberInput
                id="barndo-shop"
                value={shopSqft}
                onChange={setShopSqft}
                max={10_000}
                step={50}
                suffix="sq ft"
              />
            </CalcField>
            <CalcField label="Cost per sq ft" htmlFor="barndo-shop-cost">
              <DollarInput
                id="barndo-shop-cost"
                value={shopCost}
                onChange={setShopCost}
                max={1_000}
              />
            </CalcField>
          </div>
          <CalcField
            label="Site work"
            htmlFor="barndo-site"
            hint="Well, septic, power, driveway, clearing, fill, and permits."
          >
            <DollarInput
              id="barndo-site"
              value={siteWork}
              onChange={setSiteWork}
            />
          </CalcField>
          <div>
            <CalcField label="Land value" htmlFor="barndo-land">
              <DollarInput id="barndo-land" value={land} onChange={setLand} />
            </CalcField>
            <label className="mt-2.5 flex items-center gap-2.5 text-[13px] font-semibold text-dark-green/80">
              <input
                type="checkbox"
                checked={ownsLand}
                onChange={(e) => setOwnsLand(e.target.checked)}
                className="h-4 w-4 accent-brand-green"
              />
              I already own it free and clear
            </label>
          </div>
          <div className="grid grid-cols-2 items-end gap-4">
            <CalcField label="Down payment" htmlFor="barndo-down">
              <NumberInput
                id="barndo-down"
                value={downPct}
                onChange={setDownPct}
                max={90}
                step={0.5}
                suffix="%"
              />
            </CalcField>
            <CalcField label="Interest rate" htmlFor="barndo-rate">
              <NumberInput
                id="barndo-rate"
                value={rate}
                onChange={setRate}
                max={20}
                step={0.125}
                suffix="%"
              />
            </CalcField>
            <CalcField label="Monthly taxes and insurance" htmlFor="barndo-ti">
              <DollarInput
                id="barndo-ti"
                value={taxesInsurance}
                onChange={setTaxesInsurance}
              />
            </CalcField>
            <CalcField label="Other monthly debts" htmlFor="barndo-debts">
              <DollarInput
                id="barndo-debts"
                value={debts}
                onChange={setDebts}
              />
            </CalcField>
          </div>
        </div>

        <div
          className="flex flex-col gap-5 bg-brand-green p-6 text-white sm:p-8"
          aria-live="polite"
        >
          <div>
            <p className="text-[13px] font-semibold text-white/85">
              Estimated monthly payment
            </p>
            <p className="mt-1 text-[38px] font-bold leading-none">
              {usd(r.housing)}
            </p>
            <p className="mt-2 text-[13px] text-white/80">
              {usd(r.principalInterest)} principal and interest, plus{" "}
              {usd(taxesInsurance)} for taxes and insurance
            </p>
          </div>

          <dl className="divide-y divide-white/15 text-[14px]">
            <ResultRow label="Home and shop" value={usd(r.building)} />
            <ResultRow label="Site work" value={usd(siteWork)} />
            <ResultRow
              label="10% cushion for overruns"
              value={usd(r.cushion)}
            />
            <ResultRow label="Land" value={usd(land)} />
            <ResultRow label="Total project" value={usd(r.total)} strong />
          </dl>

          <div className="rounded-2xl bg-white p-5 text-dark-green">
            <dl className="divide-y divide-border-gray/50 text-[14px]">
              {[
                ["Loan amount", usd(r.loan)],
                ["Cash for the down payment", usd(r.cash)],
                ["Yearly income to aim for", usd(r.income)],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 py-2">
                  <dt>{label}</dt>
                  <dd className="shrink-0 font-bold text-brand-green">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
            {ownsLand && land > 0 ? (
              <p className="mt-2 text-[13px] leading-snug text-dark-green/70">
                {r.cash === 0
                  ? "Your land covers the whole down payment."
                  : `Your land covers ${usd(land)} of the down payment.`}
              </p>
            ) : null}
          </div>

          <p className="mt-auto text-[12px] leading-relaxed text-white/75">
            Estimate only, on a 30-year fixed loan. Closing costs, mortgage
            insurance, and interest during construction are extra. Income
            assumes total debts up to 45% of gross pay. The final loan also
            depends on the appraisal.
          </p>
        </div>
      </div>
    </div>
  );
}
