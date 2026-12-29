import {
  INSURANCE_TIER_RATES,
  type FloridaCounty,
} from "@/data/dscr/florida-counties";

/** Same assumptions as the DSCR calculator: dwelling coverage is ~70% of price. */
const DWELLING_SHARE = 0.7;

export function monthlyPrincipalAndInterest(loan: number, annualRate: number) {
  const r = annualRate / 12;
  const growth = Math.pow(1 + r, 360);
  return (loan * r * growth) / (growth - 1);
}

export function monthlyTaxes(price: number, county: FloridaCounty) {
  return ((price / 1000) * county.millage) / 12;
}

export function monthlyInsurance(price: number, county: FloridaCounty) {
  return (
    (((price * DWELLING_SHARE) / 1000) *
      INSURANCE_TIER_RATES[county.insuranceTier]) /
    12
  );
}

/** Full monthly payment (PITIA) before HOA dues or flood insurance. */
export function monthlyPayment(
  price: number,
  loan: number,
  annualRate: number,
  county: FloridaCounty,
) {
  return (
    monthlyPrincipalAndInterest(loan, annualRate) +
    monthlyTaxes(price, county) +
    monthlyInsurance(price, county)
  );
}
