"use client";

import { useState } from "react";

// Small form pieces shared by the in-article calculators.

export const calcInputClass =
  "w-full rounded-xl border border-border-gray/70 bg-white px-3.5 py-2.5 text-[15px] font-semibold text-dark-green focus:border-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green/20";

export function usd(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

/** Monthly principal and interest on a fixed-rate loan. */
export function monthlyPayment(loan: number, annualRate: number, years = 30) {
  const r = annualRate / 12;
  return (loan * r) / (1 - Math.pow(1 + r, -years * 12));
}

/** Loan amount a monthly principal-and-interest payment supports. */
export function loanFromPayment(
  payment: number,
  annualRate: number,
  years = 30,
) {
  const r = annualRate / 12;
  return (payment * (1 - Math.pow(1 + r, -years * 12))) / r;
}

export function CalcField({
  label,
  htmlFor,
  hint,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="block text-[13px] font-semibold text-dark-green/80"
      >
        {label}
      </label>
      <div className="mt-1.5">{children}</div>
      {hint ? (
        <p className="mt-1.5 text-[12px] leading-snug text-dark-green/60">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function DollarInput({
  id,
  value,
  onChange,
  max = 9_999_999,
}: {
  id: string;
  value: number;
  onChange: (value: number) => void;
  max?: number;
}) {
  return (
    <div className="relative">
      <span
        aria-hidden
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[15px] font-semibold text-dark-green/50"
      >
        $
      </span>
      <input
        id={id}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        value={value.toLocaleString("en-US")}
        onChange={(e) => {
          const digits = e.target.value.replace(/\D/g, "");
          onChange(Math.min(max, digits ? Number(digits) : 0));
        }}
        className={`${calcInputClass} pl-7`}
      />
    </div>
  );
}

/** Number box for values typed with decimals, such as rates and years. */
export function NumberInput({
  id,
  value,
  onChange,
  min = 0,
  max,
  step = 1,
  suffix,
}: {
  id: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max: number;
  step?: number;
  suffix?: string;
}) {
  const [text, setText] = useState(String(value));
  return (
    <div className="relative">
      <input
        id={id}
        type="number"
        inputMode="decimal"
        min={min}
        max={max}
        step={step}
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          const n = Number(e.target.value);
          if (e.target.value !== "" && n >= min && n <= max) onChange(n);
        }}
        onBlur={() => setText(String(value))}
        className={`${calcInputClass} ${suffix ? "pr-14" : ""}`}
      />
      {suffix ? (
        <span
          aria-hidden
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[13px] font-semibold text-dark-green/50"
        >
          {suffix}
        </span>
      ) : null}
    </div>
  );
}

/** Label and amount line on the green results panel. */
export function ResultRow({
  label,
  value,
  strong = false,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div className="flex justify-between gap-4 py-2">
      <dt className={strong ? "font-bold text-white" : "text-white/85"}>
        {label}
      </dt>
      <dd className="shrink-0 font-bold text-white">{value}</dd>
    </div>
  );
}
