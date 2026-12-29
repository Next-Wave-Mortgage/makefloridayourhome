import Link from "next/link";
import { DataTable } from "@/components/shared/DataTable";
import { FLORIDA_COUNTIES } from "@/data/dscr/florida-counties";
import { monthlyPayment } from "@/lib/dscr-math";

const PRICE = 350_000;
const DOWN = 0.25;
const RATE = 0.07;
const SAMPLE_RENT = 2_500;

const FEATURED = [
  "Miami-Dade",
  "Broward",
  "Palm Beach",
  "Hillsborough",
  "Pinellas",
  "Orange",
  "Osceola",
  "Duval",
  "Lee",
  "Polk",
];

const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
const roundTo = (n: number, step: number) => Math.round(n / step) * step;

const headers = [
  "County",
  "Rent for 1.0 DSCR",
  "Rent for 1.25 DSCR",
  "Top price at $2,500 rent",
];

const allRows = FLORIDA_COUNTIES.map((county) => {
  const payment = monthlyPayment(PRICE, PRICE * (1 - DOWN), RATE, county);
  return {
    name: county.name,
    cells: [
      county.name,
      usd(roundTo(payment, 10)),
      usd(roundTo(payment * 1.25, 10)),
      usd(roundTo((SAMPLE_RENT / payment) * PRICE, 1000)),
    ],
  };
});

const featuredRows = FEATURED.map((name) => {
  const row = allRows.find((r) => r.name === name);
  if (!row) throw new Error(`Unknown county: ${name}`);
  return row.cells;
});

/** Rent needed to qualify by county, from the calculator's tax and insurance data. */
export function CountyRentTable({ bg }: { bg: "white" | "green-tint" }) {
  return (
    <section
      id="rent-by-county"
      className={`${bg === "green-tint" ? "bg-green-tint" : "bg-white"} scroll-mt-24 py-16 sm:py-20 lg:py-24`}
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <h2 className="mx-auto max-w-2xl text-center text-[28px] font-bold leading-tight text-dark-green sm:text-[36px] lg:text-[42px]">
          How Much <span className="text-brand-green">Rent</span> You Need by
          County
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-[16px] leading-relaxed text-dark-green/60">
          The same $350,000 rental can qualify in one county and miss in the
          next, because taxes and insurance change the payment. This is the
          monthly rent it takes with 25% down at a 7% rate.
        </p>
        <div className="mx-auto mt-10 max-w-4xl">
          <DataTable
            compact
            headers={headers}
            rows={featuredRows}
            caption="Monthly rent needed for a 1.0 and 1.25 DSCR on a $350,000 Florida rental, by county"
          />
          <details className="group mt-4 rounded-xl border border-border-gray/60 bg-white">
            <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 text-[15px] font-bold text-dark-green [&::-webkit-details-marker]:hidden">
              See all 67 counties
              <span
                aria-hidden="true"
                className="text-brand-green transition-transform duration-200 group-open:rotate-180"
              >
                ▾
              </span>
            </summary>
            <div className="border-t border-border-gray/40 p-3 sm:p-4">
              <DataTable
                compact
                headers={headers}
                rows={allRows.map((r) => r.cells)}
                caption="Monthly rent needed for a 1.0 and 1.25 DSCR in all 67 Florida counties"
              />
            </div>
          </details>
          <p className="mt-5 text-center text-[14px] leading-relaxed text-dark-green/60">
            Uses 2025 average county tax rates and regional landlord insurance
            estimates. HOA dues and flood insurance raise the rent you need.{" "}
            <Link
              href="/florida-dscr-loan-calculator"
              className="font-semibold text-brand-green underline-offset-2 hover:underline"
            >
              Run your own price, rent and rate
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
