import type { Metadata } from "next";
import Link from "next/link";
import { CondoLookup } from "@/components/sections/CondoLookup";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageFAQ } from "@/components/shared/PageFAQ";
import { ToolHero } from "@/components/shared/ToolHero";
import condoData from "@/data/condos/fha-approved.json";
import { formatDate } from "@/lib/condo-lookup";
import { siteConfig } from "@/lib/site";

/** Approvals lapse daily, so rebuild the approved list once a day. */
export const revalidate = 86400;

const path = "/fha-approved-condos-florida";
const title = "FHA-Approved Condos in Florida: Building Lookup";
const description =
  "Search Florida condo buildings by name, street, or ZIP. See FHA approval status, reserve study filings, and which loans can work before you make an offer.";
const image = `${siteConfig.url}/images/og/florida-condo-loan.webp`;

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: `${siteConfig.url}${path}`,
    type: "website",
    images: [
      {
        url: image,
        width: 1200,
        height: 630,
        alt: "Oceanfront condominium building in Fort Lauderdale with royal palms",
      },
    ],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
  alternates: { canonical: path },
};

const linkClass = "font-semibold text-brand-green underline underline-offset-2";
const headingClass =
  "text-[28px] font-bold leading-tight text-dark-green sm:text-[36px]";

const loanPaths = [
  {
    title: "FHA-approved",
    body: "The whole building is cleared, so any qualified buyer can use an FHA loan. That means 3.5% down with a 580+ credit score. Check the expiration date against your closing timeline.",
  },
  {
    title: "FHA one unit at a time",
    body: "The building isn't approved, but FHA can clear a single unit. In buildings with ten or more units, FHA loans are capped at 10% of the units, so ask your lender about it early.",
  },
  {
    title: "Expired, withdrawn, or not listed",
    body: "FHA for the whole building is off the table for now. A conventional loan may still work after a lender review, and a non-warrantable condo loan can cover buildings that don't pass.",
  },
];

const faqs = [
  {
    question: "How do I know if a Florida condo is FHA-approved?",
    answer:
      "Search the building's name, street, or ZIP code in the lookup above. An approved building shows an “FHA-approved” label and the date the approval ends. Ask your lender to confirm the status before you sign, since approvals can lapse.",
  },
  {
    question: "Can I use an FHA loan if the condo isn't approved?",
    answer:
      "Sometimes. FHA's Single-Unit Approval can clear one unit in a building that isn't approved. The building needs at least five units, and FHA loans can't pass 10% of the units in buildings with ten or more. Your lender submits the request with a questionnaire the association fills out.",
  },
  {
    question: "Does the lookup show if a condo is warrantable?",
    answer:
      "No public list shows that. Fannie Mae and Freddie Mac share building status with lenders only, so a lender has to review the building's budget, reserves, insurance, and repairs. The lookup gives you the FHA status, the reserve study filing, and the papers to request so that review goes faster.",
  },
  {
    question: "What is a SIRS, and why does my lender care?",
    answer:
      "A structural integrity reserve study looks at a building's roof, structure, plumbing, electrical, waterproofing, windows, and fire protection, then estimates what repairs will cost. Florida requires one for condo buildings three stories or taller. Lenders use it to judge whether the association is saving enough.",
  },
  {
    question: "What changes for Florida condo loans in January 2027?",
    answer:
      "For loan applications dated January 4, 2027 or later, Fannie Mae and Freddie Mac raise the standard reserve contribution from 10% to 15% of the association's yearly budgeted dues. A building that falls short may still qualify through a reserve study that meets their rules.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Florida Condo Lookup",
  url: `${siteConfig.url}${path}`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Web",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  description,
};

export default function FhaApprovedCondosPage() {
  const today = new Date().toISOString().slice(0, 10);
  const approved = condoData.approved.filter((c) => c.expires >= today);
  const counties = [...new Set(approved.map((c) => c.county))]
    .map((county) => ({
      county,
      condos: approved.filter((c) => c.county === county),
    }))
    .sort(
      (a, b) =>
        b.condos.length - a.condos.length || a.county.localeCompare(b.county),
    );
  const buildingCount = (
    Math.floor(condoData.total / 100) * 100
  ).toLocaleString("en-US");

  return (
    <>
      <JsonLd id="faq-schema" data={faqSchema} />
      <JsonLd id="webapp-schema" data={webAppSchema} />

      <ToolHero
        title="FHA-Approved Condos in Florida: Check Your Building"
        description={`Found a condo you like? The building has to qualify for the loan too. Search more than ${buildingCount} Florida condo records and see which loans can work before you make an offer.`}
      />

      <section className="bg-green-tint pb-14 sm:pb-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-8">
          <div className="relative -mt-6 sm:-mt-8">
            <CondoLookup />
          </div>
          <p className="mt-4 text-[13px] leading-relaxed text-dark-green/70">
            Sources: HUD&apos;s{" "}
            <a
              href="https://entp.hud.gov/idapp/html/condlook.cfm"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
            >
              FHA condo list
            </a>{" "}
            and Florida DBPR&apos;s{" "}
            <a
              href="https://www2.myfloridalicense.com/condos-timeshares-mobile-homes/condominiums-and-cooperatives-sirs-reporting/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
            >
              reserve study database
            </a>
            , updated {formatDate(condoData.asOf)}.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <h2 className={headingClass}>
            What Your Building&apos;s Status Means
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {loanPaths.map((item) => (
              <div key={item.title} className="rounded-xl bg-green-tint p-6">
                <h3 className="text-[18px] font-bold text-dark-green">
                  {item.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-dark-green/80">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[16px] leading-relaxed text-dark-green/80">
            Compare{" "}
            <Link href="/home-loan/fha-loan" className={linkClass}>
              FHA loans in Florida
            </Link>{" "}
            with{" "}
            <Link href="/home-loan/condo-loan" className={linkClass}>
              condo loans for non-warrantable buildings
            </Link>
            . If the building runs like a hotel, you&apos;ll need a{" "}
            <Link href="/home-loan/condotel-loan" className={linkClass}>
              condotel loan
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="bg-green-tint py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <h2 className={headingClass}>FHA-Approved Condos by County</h2>
          <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-dark-green/80">
            {approved.length} Florida condo projects have full FHA approval
            right now. Open a county to see them.
          </p>
          <div className="mt-8 grid grid-cols-2 items-start gap-2.5 md:grid-cols-3 lg:grid-cols-4">
            {counties.map(({ county, condos }) => (
              <details
                key={county}
                className="group rounded-xl border border-border-gray/70 bg-white open:col-span-full"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-3.5 text-[15px] font-bold text-dark-green [&::-webkit-details-marker]:hidden">
                  {county}
                  <span className="flex items-center gap-2 text-[14px] font-semibold text-brand-green">
                    {condos.length}
                    <span
                      aria-hidden="true"
                      className="transition-transform group-open:rotate-180"
                    >
                      ▾
                    </span>
                  </span>
                </summary>
                <ul className="border-t border-border-gray/60 px-4 md:columns-2">
                  {condos.map((condo) => (
                    <li
                      key={`${condo.name}-${condo.zip}-${condo.street}`}
                      className="break-inside-avoid py-3 text-[14px] leading-relaxed text-dark-green/80"
                    >
                      <strong className="block text-[15px] text-dark-green">
                        {condo.name}
                      </strong>
                      {[condo.street, `${condo.city} ${condo.zip}`]
                        .filter(Boolean)
                        .join(", ")}
                      <span className="block">
                        Approved through {formatDate(condo.expires)}
                      </span>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 className={headingClass}>
            Buying in 2027? Ask About the Building&apos;s Reserves
          </h2>
          <div className="mt-5 space-y-4 text-[16px] leading-relaxed text-dark-green/80">
            <p>
              For loan applications dated January 4, 2027 or later,{" "}
              <a
                href="https://singlefamily.fanniemae.com/partnering-streamline-condo-mortgage-process"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                Fannie Mae&apos;s standard
              </a>{" "}
              for condo reserves goes from 10% to 15% of the association&apos;s
              yearly budgeted dues. Freddie Mac is making the same change.
            </p>
            <p>
              Say an association budgets $1,000,000 a year in dues. At 10%, it
              had to set aside $100,000 for future repairs. At 15%, it&apos;s
              $150,000. A building that passed for last year&apos;s buyer can
              fall short for you.
            </p>
            <p>
              So ask for the current budget before you make an offer, and find
              the line for reserves. If it&apos;s under 15%, ask whether the
              association has a recent reserve study your lender can use
              instead.
            </p>
          </div>
        </div>
      </section>

      <PageFAQ
        heading={
          <>
            Florida Condo <span className="text-brand-green">Questions</span>
          </>
        }
        description="What buyers ask us before they make an offer on a condo."
        faqs={faqs}
        bg="green-tint"
      />
    </>
  );
}
