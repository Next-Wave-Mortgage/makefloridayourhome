"use client";

import { useMemo, useState } from "react";
import {
  CalcField,
  DollarInput,
  NumberInput,
  ResultRow,
  loanFromPayment,
  monthlyPayment,
  usd,
} from "@/components/shared/CalculatorFields";

// Shows what a community development district (CDD) assessment does to a
// payment, what the same money would buy in a home without one, and what
// changes when the bond is paid off. Lenders count the full assessment in DTI.

const MAX_DTI = 0.45;

export function CddFeeCalculator() {
  const [price, setPrice] = useState(425_000);
  const [downPct, setDownPct] = useState(5);
  const [rate, setRate] = useState(7.09);
  const [debt, setDebt] = useState(1_600);
  const [maintenance, setMaintenance] = useState(1_250);
  const [years, setYears] = useState(25);
  const [payoff, setPayoff] = useState(20_000);

  const r = useMemo(() => {
    const annual = debt + maintenance;
    const monthly = annual / 12;
    const loan = price * (1 - downPct / 100);
    const extraLoan = loanFromPayment(monthly, rate / 100);
    return {
      annual,
      monthly,
      principalInterest: monthlyPayment(loan, rate / 100),
      extraLoan,
      matchPrice: price + extraLoan / (1 - downPct / 100),
      income: (monthly / MAX_DTI) * 12,
      debtLeft: debt * years,
      breakEven: debt > 0 ? payoff / debt : 0,
    };
  }, [price, downPct, rate, debt, maintenance, years, payoff]);

  return (
    <div className="not-prose my-10 overflow-hidden rounded-3xl border border-border-gray/50 bg-white shadow-[0_20px_60px_rgba(0,40,28,0.14)]">
      <div className="grid lg:grid-cols-2">
        <div className="space-y-5 p-6 sm:p-8">
          <p className="text-[18px] font-bold leading-snug text-dark-green">
            Florida CDD Fee Calculator
          </p>
          <CalcField label="Home price" htmlFor="cdd-price">
            <DollarInput id="cdd-price" value={price} onChange={setPrice} />
          </CalcField>
          <div className="grid grid-cols-2 items-end gap-4">
            <CalcField label="Down payment" htmlFor="cdd-down">
              <NumberInput
                id="cdd-down"
                value={downPct}
                onChange={setDownPct}
                max={90}
                step={0.5}
                suffix="%"
              />
            </CalcField>
            <CalcField label="Interest rate" htmlFor="cdd-rate">
              <NumberInput
                id="cdd-rate"
                value={rate}
                onChange={setRate}
                min={0.1}
                max={20}
                step={0.01}
                suffix="%"
              />
            </CalcField>
          </div>
          <CalcField
            label="Yearly CDD bond payment"
            htmlFor="cdd-debt"
            hint="Listed as debt service on the district's assessment schedule."
          >
            <DollarInput id="cdd-debt" value={debt} onChange={setDebt} />
          </CalcField>
          <CalcField
            label="Yearly CDD maintenance"
            htmlFor="cdd-om"
            hint="Listed as O&M, short for operations and maintenance."
          >
            <DollarInput
              id="cdd-om"
              value={maintenance}
              onChange={setMaintenance}
            />
          </CalcField>
          <div className="grid grid-cols-2 items-end gap-4">
            <CalcField label="Years left on the bond" htmlFor="cdd-years">
              <NumberInput
                id="cdd-years"
                value={years}
                onChange={setYears}
                max={30}
                suffix="years"
              />
            </CalcField>
            <CalcField label="Bond payoff amount" htmlFor="cdd-payoff">
              <DollarInput
                id="cdd-payoff"
                value={payoff}
                onChange={setPayoff}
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
              The CDD adds to your payment
            </p>
            <p className="mt-1 text-[38px] font-bold leading-none">
              {usd(r.monthly)}
              <span className="text-[18px] font-semibold text-white/85">
                {" "}
                a month
              </span>
            </p>
            <p className="mt-2 text-[13px] text-white/80">
              {usd(r.annual)} a year, on top of {usd(r.principalInterest)} in
              principal and interest
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5 text-dark-green">
            <p className="text-[13px] font-semibold text-dark-green/75">
              Same payment, no CDD
            </p>
            <p className="mt-1 text-[26px] font-bold leading-tight text-brand-green">
              {usd(r.matchPrice)} home
            </p>
            <p className="mt-1.5 text-[13px] leading-snug text-dark-green/75">
              This fee costs the same each month as borrowing {usd(r.extraLoan)}{" "}
              more.
            </p>
          </div>

          <dl className="divide-y divide-white/15 text-[14px]">
            <ResultRow
              label="Extra yearly income to qualify for it"
              value={usd(r.income)}
            />
            <ResultRow
              label={`Bond payments over ${years} ${years === 1 ? "year" : "years"}`}
              value={usd(r.debtLeft)}
            />
            <ResultRow
              label="Yearly fee after the bond is gone"
              value={usd(maintenance)}
            />
            {r.breakEven > 0 && years > 0 ? (
              <ResultRow
                label="Years for an early payoff to pay for itself"
                value={r.breakEven < years ? r.breakEven.toFixed(1) : "Never"}
              />
            ) : null}
          </dl>

          <p className="mt-auto text-[12px] leading-relaxed text-white/75">
            Estimate only, on a 30-year fixed loan. Income assumes a 45%
            debt-to-income limit. Property taxes, homeowners insurance, mortgage
            insurance, and HOA dues are separate. Maintenance can change every
            year.
          </p>
        </div>
      </div>
    </div>
  );
}
