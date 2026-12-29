import type {
  DpaAvailabilityStatus,
  DpaForgivenessYears,
  DpaProgramStatus,
  DpaRepaymentType,
} from "./types";

// Current amounts, terms, and statuses from the Florida grants guide
// (content/learn/first-time-homebuyer/grants-and-programs.mdx). These win over
// the seeds and overrides in programs.ts. Update both together.

export const GUIDE_VERIFIED_DATE = "2026-12-29";

export interface DpaGuideUpdate {
  name: string;
  description: string;
  amount: string;
  maxAmount?: number;
  type: string;
  repaymentType?: DpaRepaymentType;
  forgivenessYears?: DpaForgivenessYears;
  minimumCreditScore?: number;
  availability: DpaAvailabilityStatus;
  maintenance: DpaProgramStatus;
  statusNote: string;
  sourceUrl?: string;
}

export const GUIDE_UPDATES: Record<string, DpaGuideUpdate> = {
  "florida-hometown-heroes": {
    name: "Florida Hometown Heroes Loan Program",
    description:
      "5% of your loan amount (minimum $10,000, maximum $35,000) as a 0% interest, non-amortizing, 30-year deferred second mortgage. It is not forgivable and becomes due if you sell, refinance, transfer the deed, or stop using the home as your primary residence.",
    amount: "Up to $35,000",
    type: "Deferred (0%, 30 yr)",
    availability: "available",
    maintenance: "active",
    statusNote:
      "Open. Florida Housing listed over $10 million still available on December 29, 2026. The balance falls as buyers reserve funds.",
    maxAmount: 35000,
    sourceUrl:
      "https://www.ehousingplus.com/homeownership/florida-housing-finance-corporation/program-highlights/",
    minimumCreditScore: 640,
  },
  "florida-assist": {
    name: "Florida Assist Down Payment Loan (FL Assist)",
    description:
      "$10,000 at 0% interest with no monthly payments; repaid when you sell, refinance, or pay off your mortgage.",
    amount: "$10,000",
    type: "Deferred (0%)",
    availability: "available",
    maintenance: "active",
    statusNote: "Open. Listed with current reservation rates.",
    maxAmount: 10000,
    sourceUrl:
      "https://www.ehousingplus.com/homeownership/florida-housing-finance-corporation/program-highlights/",
    minimumCreditScore: 640,
  },
  "florida-hlp": {
    name: "Florida HLP Down Payment Loan (FL HLP)",
    description:
      "$12,500 second mortgage at 3% interest repaid over 30 years at $52.70 a month.",
    amount: "$12,500",
    type: "Second mortgage (3%)",
    availability: "available",
    maintenance: "active",
    statusNote: "Open. Listed with current reservation rates.",
    maxAmount: 12500,
    sourceUrl:
      "https://www.ehousingplus.com/homeownership/florida-housing-finance-corporation/program-highlights/",
    minimumCreditScore: 640,
  },
  "miami-dade-county-dpa": {
    name: "Miami-Dade County Homebuyer Down Payment Assistance Program",
    description:
      "Interest-free, deferred-payment assistance (often up to around $35,000) to cover part of your down payment and closing costs.",
    amount: "Up to $35,000",
    type: "Deferred (0%)",
    availability: "unknown",
    maintenance: "unknown",
    statusNote:
      "Confirm first. Ask the county about current funding before you apply.",
    maxAmount: 35000,
    sourceUrl:
      "https://www.miamidade.gov/housing/library/guidelines/affordable-housing-and-homeownership-program-guidelines.pdf",
  },
  "miami-dade-advocacy-trust": {
    name: "Miami-Dade Advocacy Trust Grant ($28,500)",
    description:
      "Up to $28,500 for households at or below 80% of area median income, or up to $14,500 above 80% and up to 140%, as a 0% interest, no-payment second mortgage that is fully forgiven after 20 years if you stay in the home and follow program rules.",
    amount: "Up to $28,500",
    type: "Forgivable (20 yr)",
    availability: "limited",
    maintenance: "limited",
    statusNote:
      "Confirm first. Ask the county about current funding before you apply.",
    maxAmount: 28500,
    sourceUrl:
      "https://www.miamidade.gov/economicadvocacytrust/library/hap-program-highlights-eng.pdf",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 20,
      display: "Forgiven after 20 years",
    },
  },
  "miami-dade-hfa": {
    name: "Miami-Dade HFA First-Time Homebuyer Program",
    description:
      "$15,000 in 0% deferred second-mortgage assistance paired with a Miami-Dade Housing Finance Authority first mortgage.",
    amount: "$15,000",
    type: "Deferred (0%)",
    availability: "available",
    maintenance: "active",
    statusNote: "Open. Listed with current rates and assistance.",
    maxAmount: 15000,
    sourceUrl:
      "https://www.ehousingplus.com/homeownership/hfa-of-miami-dade-county/program-highlights/",
  },
  "broward-county-hpa": {
    name: "Broward County Homebuyer Purchase Assistance (HPA) Program",
    description:
      "0% interest, deferred-payment second mortgage for down payment and closing costs. The maximum is $80,000 in most communities and $120,000 in Weston only.",
    amount: "$80,000 in most areas",
    type: "Deferred (0%)",
    availability: "paused",
    maintenance: "paused",
    statusNote:
      "Paused. The county's August 2026 flyer showed no funds in 24 of 26 communities. New funding was expected in November 2026, so call the county for an update.",
    maxAmount: 80000,
    sourceUrl:
      "https://www.browardcdn.org/api/public/content/9acc83ccc0dd4bdfbca676cb3a5e54ed?v=f80dea7a",
  },
  "fort-lauderdale-pa": {
    name: "City of Fort Lauderdale Purchase Assistance Program",
    description:
      "Up to $90,000 as a 0% interest, 15-year deferred loan for down payment, closing costs, or principal reduction on a home in Fort Lauderdale.",
    amount: "Up to $90,000",
    type: "Deferred (0%)",
    availability: "limited",
    maintenance: "limited",
    statusNote:
      "Confirm first. Ask the city about current funding before you apply.",
    maxAmount: 90000,
    sourceUrl:
      "https://www.fortlauderdale.gov/files/assets/public/v/1/community-services/documents/housing-and-community-development/notices/programs/2026/purchase-assistance/10141-hcd-purchase-assistance_3-panelbrochure_8-5x11_06222026_print-1.pdf",
  },
  "hallandale-beach-fthb": {
    name: "City of Hallandale Beach First-Time Homebuyer Program",
    description:
      "0% interest, forgivable loan from the Hallandale Beach CRA. Buyers at 50% to 120% of area median income can get up to $100,000, and buyers above 120% and up to 140% can get up to $10,000. First responders, teachers, and nurses may get $5,000 more.",
    amount: "Up to $100,000",
    type: "Forgivable (0%, 5-10 yr)",
    availability: "available",
    maintenance: "active",
    statusNote: "Open. Open through June 30, 2027, if funding lasts.",
    maxAmount: 100000,
    sourceUrl: "https://cohbcra.org/programs/residential-programs/",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 10,
      display: "Forgiven after 5-10 years",
      min: 5,
    },
    minimumCreditScore: 640,
  },
  "lauderhill-pa": {
    name: "City of Lauderhill Purchase Assistance Program",
    description:
      "Up to $75,000 (very low income), $65,000 (low), or $40,000 (moderate, SHIP only) as a 0% deferred second mortgage for down payment and closing costs in Lauderhill.",
    amount: "Up to $75,000",
    type: "Deferred (0%)",
    availability: "available",
    maintenance: "active",
    statusNote:
      "Open. The city lists the program as open, first qualified, first closed, first served.",
    maxAmount: 75000,
    sourceUrl:
      "https://www.lauderhill-fl.gov/departments/city-manager-administration/housing-grants/purchase-assistance-program",
  },
  "pembroke-pines-ship": {
    name: "City of Pembroke Pines SHIP & HOME Purchase Assistance Programs",
    description:
      "Up to $75,000 as a deferred-payment loan for down payment and closing costs when you buy in Pembroke Pines. The award varies by income, need, and funding.",
    amount: "Up to $75,000",
    type: "Deferred (0%)",
    availability: "limited",
    maintenance: "limited",
    statusNote:
      "Confirm first. Broward's August 2026 flyer showed limited funds. Confirm the current balance.",
    maxAmount: 75000,
    sourceUrl:
      "https://www.browardcdn.org/api/public/content/9acc83ccc0dd4bdfbca676cb3a5e54ed?v=f80dea7a",
  },
  "sunrise-fthb": {
    name: "City of Sunrise First-Time Homebuyer Program",
    description:
      "Up to $40,000 as a 0% interest, deferred loan for down payment and closing costs when you purchase a home in Sunrise.",
    amount: "Up to $40,000",
    type: "Deferred (0%)",
    availability: "paused",
    maintenance: "paused",
    statusNote:
      "Paused. Broward's August 2026 flyer showed no funds, with new funding expected in November 2026.",
    maxAmount: 40000,
    sourceUrl:
      "https://www.browardcdn.org/api/public/content/9acc83ccc0dd4bdfbca676cb3a5e54ed?v=f80dea7a",
  },
  "miramar-fthb": {
    name: "City of Miramar First-Time Homebuyer Program",
    description:
      "0% interest, deferred assistance for down payment and closing costs on a Miramar home. Ask the city for the current maximum.",
    amount: "Amount varies; ask the program",
    type: "Deferred (0%)",
    availability: "limited",
    maintenance: "limited",
    statusNote:
      "Confirm first. Ask the city about current funding before you apply.",
  },
  "palm-beach-ship": {
    name: "Palm Beach County SHIP Purchase Assistance Program",
    description:
      "Up to about $100,000 as a 0% interest, long-term deferred loan for down payment, closing costs, and sometimes repair/rehab on your first home in Palm Beach County.",
    amount: "Up to $100,000",
    type: "Deferred (0%)",
    availability: "paused",
    maintenance: "paused",
    statusNote: "Closed. The last round reached its application limit in 2025.",
    maxAmount: 100000,
  },
  "palm-beach-home": {
    name: "Palm Beach County HOME First-Time Homebuyer Program",
    description:
      "Up to about $100,000 in 0% interest, deferred assistance for down payment, closing costs, and acquisition—using federal HOME funds aimed at lower-income buyers.",
    amount: "Up to $100,000",
    type: "Deferred (0%)",
    availability: "paused",
    maintenance: "paused",
    statusNote:
      "Closed. The application portal is closed. The last window ran July 23 to August 20, 2025.",
    maxAmount: 100000,
    sourceUrl:
      "https://discover.pbc.gov/HED/Pages/HOME-First-Time-Homebuyer-Program.aspx",
  },
  "marathon-fthb": {
    name: "City of Marathon First Time Homebuyer Assistance Program",
    description:
      "Up to about $20,000 in down payment assistance as a 0% interest loan with no monthly payments and prorated forgiveness after a long-term residency period (often 30 years).",
    amount: "Up to $20,000",
    type: "Forgivable (30 yr)",
    availability: "limited",
    maintenance: "limited",
    statusNote:
      "Confirm first. Ask the city about current funding before you apply.",
    maxAmount: 20000,
    sourceUrl:
      "https://www.ci.marathon.fl.us/departments/planning/affordable_workforce_housing/first_time_home_buyers.php",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 30,
      display: "Forgiven after 30 years",
    },
  },
  "monroe-county-ship": {
    name: "Monroe County SHIP Homebuyer Assistance (Florida Keys)",
    description:
      "Up to $65,000 as a 0% interest, 30-year deferred loan for down payment and closing costs. The loan is not forgiven.",
    amount: "Up to $65,000",
    type: "Deferred (0%, 30 yr)",
    availability: "available",
    maintenance: "active",
    statusNote:
      "Open. New applications have been accepted since November 1, 2026, first qualified, first served.",
    maxAmount: 65000,
    sourceUrl:
      "https://www.monroecounty-fl.gov/780/State-Housing-Initiatives-Partnership-SH",
  },
  "orlando-dpa": {
    name: "City of Orlando Down Payment Assistance Program",
    description:
      "Up to $45,000 in 0% interest, forgivable help for down payment and closing costs on homes inside Orlando city limits.",
    amount: "Up to $45,000",
    type: "Forgivable (10 yr)",
    availability: "paused",
    maintenance: "paused",
    statusNote:
      "Closed. The city is not accepting new applications at this time.",
    maxAmount: 45000,
    sourceUrl:
      "https://www.orlando.gov/Building-Development/Housing-and-Development-Grants-Incentives-and-Assistance/Housing-Assistance-Programs/Request-Down-Payment-Assistance/About-the-Down-Payment-Assistance-Program",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 10,
      display: "Forgiven after 10 years",
    },
  },
  "orange-county-dpa": {
    name: "Orange County FL Down Payment Assistance Program",
    description:
      "0% interest, 10-year deferred loan up to $70,000 (very low income), $40,000 (low), or $10,000 (moderate) for down payment and closing costs.",
    amount: "Up to $70,000",
    type: "Forgivable (10 yr)",
    availability: "paused",
    maintenance: "paused",
    statusNote:
      "Paused. Closed to new applications. The county expects to reopen March 1, 2027.",
    maxAmount: 70000,
    sourceUrl:
      "https://www.ocfl.net/NeighborsHousing/HomebuyerDownPaymentAssistance.aspx",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 10,
      display: "Forgiven after 10 years",
    },
    minimumCreditScore: 620,
  },
  "osceola-county-ship": {
    name: "Osceola County SHIP Purchase Assistance",
    description:
      "Interest-free second mortgage up to $100,000 (very low income), $80,000 (low), or $50,000 (moderate) under the county's 2025-2028 plan.",
    amount: "Up to $100,000",
    type: "Deferred (0%)",
    availability: "paused",
    maintenance: "paused",
    statusNote:
      "Paused. A November 12, 2026 county notice says new pre-applications are not being accepted.",
    maxAmount: 100000,
    sourceUrl: "https://www.osceola.org/Services/Housing-Programs",
  },
  "hands-of-central-florida": {
    name: "HANDS of Central Florida Down Payment Assistance Program",
    description:
      "HUD-approved homebuyer education classes and one-on-one counseling that satisfy the education requirement for many Central Florida down payment assistance programs.",
    amount: "Education only",
    type: "Counseling/cert",
    availability: "available",
    maintenance: "active",
    statusNote:
      "Education only. HANDS provides classes and counseling, not funding.",
    sourceUrl: "https://www.cflhands.org/",
  },
  "winter-haven-ship": {
    name: "City of Winter Haven SHIP Purchase Assistance",
    description:
      "Up to $60,000 in SHIP-funded, 0% interest down payment and closing cost help for homes within Winter Haven city limits.",
    amount: "Up to $60,000",
    type: "Forgivable (0%)",
    availability: "limited",
    maintenance: "limited",
    statusNote:
      "Confirm first. Ask the city about current funding before you apply.",
    maxAmount: 60000,
    sourceUrl: "https://mywinterhaven.com/488",
    repaymentType: "forgivable",
  },
  "sumter-county-dpa": {
    name: "Sumter County Down Payment Assistance Program",
    description:
      "Up to $20,000 as a 0% interest, deferred second mortgage for down payment and closing costs on a home in Sumter County.",
    amount: "Up to $20,000",
    type: "Deferred (0%)",
    availability: "paused",
    maintenance: "paused",
    statusNote: "Closed. The county marks the application cycle closed.",
    maxAmount: 20000,
    sourceUrl: "https://www.sumtercountyfl.gov/251/Down-Payment-Assistance",
  },
  "volusia-county-ha": {
    name: "Volusia County Homebuyer Assistance Program",
    description:
      "Up to $75,000 as a 0% interest, 15-year deferred/forgivable loan for down payment and closing costs.",
    amount: "Up to $75,000",
    type: "Forgivable (15 yr)",
    availability: "paused",
    maintenance: "paused",
    statusNote:
      "Paused. New applications are paused through at least December 31, 2026.",
    maxAmount: 75000,
    sourceUrl:
      "https://www.volusia.org/services/community-services/community-assistance/housing/affordable-housing-programs/",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 15,
      display: "Forgiven after 15 years",
    },
  },
  "brevard-county-ship": {
    name: "Brevard County SHIP Purchase Assistance Program",
    description:
      "SHIP-funded 0% interest second mortgage for down payment and closing costs. Ask Community Housing Initiative for the current maximum.",
    amount: "Amount varies; ask the program",
    type: "Deferred (0%)",
    availability: "unknown",
    maintenance: "unknown",
    statusNote:
      "Confirm first. Ask Community Housing Initiative about current funding before you apply.",
    sourceUrl: "https://www.chibrevard.org/down-payment-assistance.html",
  },
  "melbourne-pa": {
    name: "City of Melbourne Purchase Assistance Program",
    description:
      "City of Melbourne SHIP funds, administered by Community Housing Initiative, provide 0% interest assistance for down payment and closing costs. Ask Community Housing Initiative for the current maximum.",
    amount: "Amount varies; ask the program",
    type: "Deferred (0%)",
    availability: "available",
    maintenance: "active",
    statusNote:
      "Open. The program administrator says limited funding is available.",
    sourceUrl: "https://www.chibrevard.org/down-payment-assistance.html",
  },
  "palm-bay-dpa": {
    name: "City of Palm Bay Down Payment Assistance Program",
    description:
      "Palm Bay's SHIP-funded program (often via CHI) offers a 0% interest, deferred second mortgage that can cover most or all of your minimum down payment and some closing costs on a home in Palm Bay.",
    amount: "Amount varies; ask the program",
    type: "Deferred (0%)",
    availability: "unknown",
    maintenance: "unknown",
    statusNote:
      "Confirm first. Ask Community Housing Initiative about current funding before you apply.",
    sourceUrl:
      "https://www.palmbayfl.gov/government/city-departments-f-to-z/housing-programs/programs",
  },
  "titusville-fthb": {
    name: "City of Titusville First-Time Homebuyer Program",
    description:
      "Up to $70,000 (very low income) or $50,000 (low income) as a 0% interest, deferred loan for down payment, closing costs, or an interest rate buy-down within Titusville city limits.",
    amount: "Up to $70,000",
    type: "Forgivable (5–15 yr)",
    availability: "available",
    maintenance: "active",
    statusNote: "Open. The city is accepting applications.",
    maxAmount: 70000,
    sourceUrl: "https://titusville.com/358/First-Time-Homebuyer-Program",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 15,
      display: "Forgiven after 5–15 years",
      min: 5,
    },
  },
  "cocoa-pa": {
    name: "City of Cocoa Purchase Assistance Program",
    description:
      "Up to $37,400 (very low income) or $32,400 (low income) as a 10-year loan, forgiven at 10% a year.",
    amount: "Up to $37,400",
    type: "Forgivable (0%, 10 yr)",
    availability: "available",
    maintenance: "active",
    statusNote:
      "Open. The program administrator says limited funding is available.",
    maxAmount: 37400,
    sourceUrl: "https://www.chibrevard.org/down-payment-assistance.html",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 10,
      display: "Forgiven after 10 years",
    },
  },
  "tampa-dare-to-own": {
    name: 'City of Tampa "Dare to Own the Dream" Program',
    description:
      "Up to $50,000 (50% to 80% of area median income), $40,000 (80% to 120%), or $30,000 (120% to 140%) as a 0% second loan, forgiven after 20 years of owner-occupancy.",
    amount: "Up to $50,000",
    type: "Forgivable (20 yr)",
    availability: "limited",
    maintenance: "limited",
    statusNote:
      "Confirm first. Ask the city about current funding before you apply.",
    maxAmount: 50000,
    sourceUrl:
      "https://www.tampa.gov/housing-and-community-development/programs/mortgage-assistance",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 20,
      display: "Forgiven after 20 years",
    },
    minimumCreditScore: 600,
  },
  "hillsborough-home-sweet-home": {
    name: "Hillsborough Home Sweet Home Program",
    description:
      "$15,000 in Hillsborough County outside Tampa, or $5,000 inside the City of Tampa, as a 0% interest, 30-year deferred second mortgage. It is not forgiven.",
    amount: "Up to $15,000",
    type: "Deferred (0%, 30 yr)",
    availability: "limited",
    maintenance: "limited",
    statusNote:
      "Confirm first. Ask a participating lender about current funding before you apply.",
    maxAmount: 15000,
    sourceUrl:
      "https://www.ehousingplus.com/wp-content/uploads/Hills-Final-Guide-Rev-07-07-26c.pdf",
    minimumCreditScore: 640,
  },
  "st-petersburg-dpa": {
    name: "City of St. Petersburg Housing Down Payment Assistance Program",
    description:
      "20% of the sales price plus $5,000 for closing costs, up to $75,000.",
    amount: "Up to $75,000",
    type: "Deferred/forgivable",
    availability: "available",
    maintenance: "active",
    statusNote:
      "Open. Only assistance for homes in the South St. Petersburg Community Redevelopment Area is open. The citywide SHIP funds are closed to new applications.",
    maxAmount: 75000,
    sourceUrl: "https://www.stpete.org/housing/purchase_assistance_program.php",
    repaymentType: "forgivable",
  },
  "pinellas-county-hfa": {
    name: "Pinellas County Housing Finance Authority First-Time Homebuyer Program",
    description:
      "$10,000 in 0% interest, non-amortizing down payment and closing cost assistance through the Home Key Plus second mortgage.",
    amount: "$10,000",
    type: "Deferred (0%)",
    availability: "available",
    maintenance: "active",
    statusNote: "Open. Offered through approved lenders.",
    maxAmount: 10000,
    sourceUrl: "https://pinellas.gov/programs/first-time-homebuyer-program/",
  },
  "pasco-county-dpa": {
    name: "Pasco County Down Payment Assistance Program",
    description:
      "Up to $65,000 in 0% interest assistance as a long-term second mortgage, with the maximum amount based on your income tier (very low, low, or moderate).",
    amount: "Up to $65,000",
    type: "Deferred (0%)",
    availability: "limited",
    maintenance: "limited",
    statusNote:
      "Confirm first. Ask the county about current funding before you apply.",
    maxAmount: 65000,
    sourceUrl:
      "https://cms1files.revize.com/pasco/Documents/Services/Community%20Development/Lender/Current%20Lenders%20Manual%20%28PDF%29.pdf",
  },
  "hernando-county-ship": {
    name: "Hernando County SHIP Down Payment Assistance Program",
    description:
      "Up to $50,000 (very low income), $30,000 (low), or $10,000 (moderate). With rehab, the county plan allows up to $70,000 for very low income buyers.",
    amount: "Up to $50,000",
    type: "Deferred (0%)",
    availability: "paused",
    maintenance: "paused",
    statusNote:
      "Paused. The county stops taking new applications December 31, 2026 and resumes March 1, 2027.",
    maxAmount: 50000,
    sourceUrl:
      "https://www.hernandocounty.us/living-here/housing-supportive-services/affordable-housing/state-housing-initiative-program/",
  },
  "manatee-county-hfa": {
    name: "Manatee County HFA Homeownership Program",
    description:
      "Down payment and closing cost assistance (commonly up to around $15,000) paired with a 30-year fixed-rate first mortgage, usually as a 0% deferred second mortgage.",
    amount: "Up to $15,000",
    type: "Deferred (0%)",
    availability: "limited",
    maintenance: "limited",
    statusNote:
      "Confirm first. Ask a participating lender about current funding before you apply.",
    maxAmount: 15000,
    sourceUrl:
      "https://www.ehousingplus.com/wp-content/uploads/Manatee-Final-2nd-Mtg-Guide-05-20-26v2.pdf",
  },
  "sarasota-own-a-home": {
    name: 'Sarasota County "Own a Home Opportunity" Program',
    description:
      "Up to $75,000 in 0% interest assistance, forgiven 5% per year over 20 years.",
    amount: "Up to $75,000",
    type: "Forgivable (20 yr)",
    availability: "unknown",
    maintenance: "unknown",
    statusNote:
      "Confirm first. Local news reported that applications would open September 1, 2026. Confirm with the county that funds remain.",
    maxAmount: 75000,
    sourceUrl:
      "https://www.mysuncoast.com/2026/08/31/housing-loans-now-available-low-income-residents-sarasota-county/",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 20,
      display: "Forgiven after 20 years",
    },
  },
  "lee-county-firstplus": {
    name: "Lee County Own a Home Opportunity Program",
    description:
      "Up to $10,500 in down payment and closing cost assistance as a 0% interest, deferred second mortgage (due when you sell, refinance, transfer, or rent out the home).",
    amount: "Up to $10,500",
    type: "Deferred (0%)",
    availability: "limited",
    maintenance: "limited",
    statusNote:
      "Confirm first. Ask a participating lender about current funding before you apply.",
    maxAmount: 10500,
    sourceUrl:
      "https://www.ehousingplus.com/wp-content/uploads/Lee-First-FINAL-Guide-05-26-26.pdf",
    minimumCreditScore: 640,
  },
  "lee-county-cdbg": {
    name: "Lee County CDBG Homeownership Assistance Program",
    description:
      "Up to 50% of the lender-required down payment, plus extra subsidy if needed, capped at $75,000, as a 0% interest second mortgage forgiven over 5 years if you stay.",
    amount: "Up to $75,000",
    type: "Forgivable (5 yr)",
    availability: "limited",
    maintenance: "limited",
    statusNote:
      "Confirm first. Ask the county about current funding before you apply.",
    maxAmount: 75000,
    sourceUrl:
      "https://leegov.com/dhs/Documents/Housing/CDBG%20Info%20Sheet%2005.01.2024.pdf",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 5,
      display: "Forgiven after 5 years",
    },
  },
  "lee-county-home": {
    name: "Lee County HOME Down Payment Assistance Program",
    description:
      "Up to 10% of the purchase price (capped at about $34,000) as a 0% interest second mortgage that forgives 10% per year over 10 years if you stay in the home.",
    amount: "Up to $34,000",
    type: "Forgivable (10 yr)",
    availability: "limited",
    maintenance: "limited",
    statusNote:
      "Confirm first. Ask the county about current funding before you apply.",
    maxAmount: 34000,
    sourceUrl:
      "https://www.leefl.gov/dhs/Documents/Housing/HOME%20Info%20Sheet%2010.1.24.pdf",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 10,
      display: "Forgiven after 10 years",
    },
  },
  "collier-county-ship": {
    name: "Collier County SHIP Purchase Assistance Program",
    description:
      "Interest-free, deferred loan up to $100,000, based on household income and size, for down payment and closing costs.",
    amount: "Up to $100,000",
    type: "Deferred (0%)",
    availability: "limited",
    maintenance: "limited",
    statusNote:
      "Confirm first. Ask the county about current funding before you apply.",
    maxAmount: 100000,
    sourceUrl:
      "https://www.collier.gov/Resident-Resources/Community-and-Human-Services-Division/Housing-Programs/Homebuyers",
  },
  "charlotte-county-ship": {
    name: "Charlotte County SHIP Homebuyer Assistance Program",
    description:
      "Up to $75,000 over a lifetime, and no more than 50% of the first mortgage, as a 0% interest, deferred second mortgage.",
    amount: "Up to $75,000",
    type: "Deferred (0%)",
    availability: "available",
    maintenance: "active",
    statusNote: "Open. Apply through a participating lender.",
    maxAmount: 75000,
    sourceUrl: "https://www.charlottecountyfl.gov/ship",
  },
  "marion-county-ship": {
    name: "Marion County SHIP Purchase Assistance Program",
    description:
      "Zero-interest, deferred loan for down payment and closing costs. Ask the county for the current maximum.",
    amount: "Amount varies; ask the program",
    type: "Deferred (0%)",
    availability: "unknown",
    maintenance: "unknown",
    statusNote:
      "Confirm first. The county posts a pre-screening application, but funding is not guaranteed.",
    sourceUrl:
      "https://www.marionfl.org/agencies-departments/departments-facilities-offices/community-services/homebuyer-purchase-assistance",
  },
  "gainesville-dpa": {
    name: "City of Gainesville Down Payment Assistance Program",
    description:
      "Up to $30,000 toward down payment and closing costs on a home inside Gainesville city limits.",
    amount: "Up to $30,000",
    type: "Forgivable (10 yr)",
    availability: "limited",
    maintenance: "limited",
    statusNote:
      "Confirm first. Ask the city about current funding before you apply.",
    maxAmount: 30000,
    sourceUrl:
      "https://www.gainesvillefl.gov/Government-Pages/Government/Departments/Housing-Community-Development/Down-Payment-Assistance",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 10,
      display: "Forgiven after 10 years",
    },
  },
  "alachua-county-ship": {
    name: "Alachua County SHIP Program",
    description:
      "SHIP funds help first-time buyers with part of the down payment and closing costs on a new or existing home in Alachua County, including some newer manufactured homes.",
    amount: "Amount varies; ask the program",
    type: "Deferred (0%)",
    availability: "unknown",
    maintenance: "unknown",
    statusNote:
      "Confirm first. Ask the county about current funding before you apply.",
    sourceUrl:
      "https://alachuacounty.us/Depts/CSS/House/Pages/HousingPrograms.aspx",
    repaymentType: "deferred",
  },
  "levy-county-ship": {
    name: "Levy County SHIP Purchase Assistance",
    description:
      "Up to $30,000 for down payment, closing costs, and possible repairs as a 0% loan that can be forgiven after 10 years of owner occupancy.",
    amount: "Up to $30,000",
    type: "Forgivable (10 yr)",
    availability: "limited",
    maintenance: "limited",
    statusNote:
      "Confirm first. Ask the county about current funding before you apply.",
    maxAmount: 30000,
    sourceUrl:
      "https://mccmeetingspublic.blob.core.usgovcloudapi.net/levyfl-meet-8f715d4dddcb4ccabfc2f58a1ee431de/ITEM-Attachment-001-cb3727eed555405faaae82e1fac11ad9.pdf",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 10,
      display: "Forgiven after 10 years",
    },
  },
  "columbia-county-ship": {
    name: "Columbia County SHIP Purchase Assistance (SREC)",
    description:
      "SHIP loans through Suwannee River Economic Council help with down payment and closing costs for qualified buyers in Columbia County.",
    amount: "Amount varies; ask the program",
    type: "Deferred (0%)",
    availability: "unknown",
    maintenance: "unknown",
    statusNote:
      "Confirm first. Ask the county about current funding before you apply.",
    repaymentType: "deferred",
  },
  "jacksonville-dpa": {
    name: "City of Jacksonville Down-Payment Assistance Home Ownership Program",
    description:
      "Up to $25,000 for down payment and closing costs through the city's Head Start to Home Ownership (H2H) program.",
    amount: "Up to $25,000",
    type: "Forgivable (3 yr)",
    availability: "limited",
    maintenance: "limited",
    statusNote:
      "Confirm first. Ask the city about current funding before you apply.",
    maxAmount: 25000,
    sourceUrl:
      "https://www.jacksonville.gov/departments/neighborhoods/housing-and-community-development/housing-services",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 3,
      display: "Forgiven after 3 years",
    },
  },
  "st-johns-county-ship": {
    name: "St. Johns County SHIP Down Payment Assistance",
    description:
      "Up to $100,000 in 0% interest assistance for down payment, closing costs, principal reduction, and minor repairs via a 15-year deferred second mortgage.",
    amount: "Up to $100,000",
    type: "Forgivable (15 yr)",
    availability: "limited",
    maintenance: "limited",
    statusNote:
      "Confirm first. The county uses a waitlist when demand exceeds funding.",
    maxAmount: 100000,
    sourceUrl: "https://www.sjcfl.us/ship-down-payment-assistance/",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 15,
      display: "Forgiven after 15 years",
    },
    minimumCreditScore: 640,
  },
  "clay-county-ship": {
    name: "Clay County SHIP Purchase Assistance",
    description:
      "Up to $20,000 in down payment and closing cost assistance as a 0% interest, 30-year deferred second mortgage. It is not forgiven.",
    amount: "Up to $20,000",
    type: "Deferred (0%)",
    availability: "unknown",
    maintenance: "unknown",
    statusNote:
      "Confirm first. Ask the county about current funding before you apply.",
    maxAmount: 20000,
    sourceUrl:
      "https://www.claycountygov.com/community/state-housing-initiative-program-ship/first-time-homebuyer-down-payment-assistance",
  },
  "pensacola-arpa": {
    name: "City of Pensacola CDBG Down Payment Assistance Program",
    description:
      "Up to $50,000 at 0% interest, forgiven after 10 years, when the program is funded.",
    amount: "Up to $50,000",
    type: "Forgivable (0%, 10 yr)",
    availability: "unknown",
    maintenance: "unknown",
    statusNote:
      "Confirm first. Ask the city about current funding before you apply.",
    maxAmount: 50000,
    sourceUrl: "https://www.cityofpensacola.com/183/Home-Buyers-Programs",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 10,
      display: "Forgiven after 10 years",
    },
  },
  "pensacola-escambia-ship": {
    name: "SHIP First Time Homebuyers Program - Pensacola & Escambia County",
    description:
      "Up to $45,000 in combined down payment and closing cost assistance as a 0% interest, deferred-payment second mortgage.",
    amount: "Up to $45,000",
    type: "Deferred (0%)",
    availability: "unknown",
    maintenance: "unknown",
    statusNote:
      "Confirm first. The city says its SHIP homebuyer funding has not been determined. The county takes applications while funds last.",
    maxAmount: 45000,
    sourceUrl: "https://www.cityofpensacola.com/183/Home-Buyers-Programs",
  },
  "escambia-county-hfa": {
    name: "Escambia County HFA Homeownership Program",
    description:
      "Up to $10,000 in down payment and closing cost assistance as a 0% interest, non-amortizing 30-year deferred second mortgage paired with a fixed-rate first mortgage.",
    amount: "Up to $10,000",
    type: "Deferred (0%, 30 yr)",
    availability: "limited",
    maintenance: "limited",
    statusNote:
      "Confirm first. Ask a participating lender about current funding before you apply.",
    maxAmount: 10000,
    sourceUrl:
      "https://www.ehousingplus.com/wp-content/uploads/Escambia-Final-Big-Splash-Guide-06-02-26.pdf",
    minimumCreditScore: 640,
  },
  "okaloosa-county-ship": {
    name: "Okaloosa County SHIP Purchase Assistance",
    description:
      "Up to $65,000 at 0% interest. Half is forgiven after year 5, then 10% a year through year 10.",
    amount: "Up to $65,000",
    type: "Forgivable (0%, 10 yr)",
    availability: "paused",
    maintenance: "paused",
    statusNote:
      "Paused. Temporarily closed. The county says it will announce the reopening.",
    maxAmount: 65000,
    sourceUrl: "https://myokaloosa.gov/node/181",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 10,
      display: "Forgiven after 10 years",
    },
  },
  "santa-rosa-county-ship": {
    name: "Santa Rosa County SHIP First-Time Homebuyer Program",
    description:
      "Up to $50,000 for low-income and below households, and $25,000 for moderate-income households, as a 10-year deferred/forgivable SHIP loan. Current county materials say funds are depleted.",
    amount: "Up to $50,000",
    type: "Forgivable (10 yr)",
    availability: "paused",
    maintenance: "paused",
    statusNote:
      "Closed. Funds are depleted, and the county is not accepting applications.",
    maxAmount: 50000,
    sourceUrl: "https://www.santarosa.fl.gov/341/Housing-Programs",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 10,
      display: "Forgiven after 10 years",
    },
  },
  "panama-city-fthb": {
    name: "City of Panama City First-Time Homebuyers Program",
    description:
      "Up to $50,000 for the down payment plus up to $10,000 for closing costs as a 0% interest, deferred second mortgage.",
    amount: "Up to $60,000",
    type: "Deferred (0%)",
    availability: "unknown",
    maintenance: "unknown",
    statusNote:
      "Confirm first. Ask the city about current funding before you apply.",
    maxAmount: 60000,
    sourceUrl: "https://panamacity.gov/857/Housing-Assistance-Programs",
  },
  "bay-county-ship": {
    name: "Bay County SHIP First-Time Homebuyer Program",
    description:
      "Up to $50,000 (at or below 80% of area median income) or $25,000 (81% to 120%) as a 0%, 15-year loan, forgiven at 10% a year starting in year 6.",
    amount: "Up to $50,000",
    type: "Forgivable (0%, 15 yr)",
    availability: "unknown",
    maintenance: "unknown",
    statusNote:
      "Confirm first. Ask the county about current funding before you apply.",
    maxAmount: 50000,
    sourceUrl:
      "https://www.floridahousing.org/docs/default-source/programs/special-programs/lhap/county-lhaps/bay-24-27.pdf",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 15,
      display: "Forgiven after 15 years",
    },
  },
  "tallahassee-tlc": {
    name: "Tallahassee Lenders' Consortium (TLC) Down Payment Assistance",
    description:
      "Down payment and closing cost assistance up to 20% of the home's purchase price, typically as a deferred, no-interest subordinate loan.",
    amount: "Up to 20% of price",
    type: "Deferred (0%)",
    availability: "limited",
    maintenance: "limited",
    statusNote:
      "Confirm first. Ask a participating lender about current funding before you apply.",
    sourceUrl: "https://www.tallahasseelenders.org/down-payment-assistance/",
  },
  "gadsden-county-hfa": {
    name: "Gadsden County HFA Down Payment Assistance",
    description:
      "Up to $10,000 as a 0% interest, 30-year deferred second mortgage. The program is run by the Escambia County Housing Finance Authority and covers Gadsden County.",
    amount: "Up to $10,000",
    type: "Deferred (0%, 30 yr)",
    availability: "limited",
    maintenance: "limited",
    statusNote:
      "Confirm first. Ask a participating lender about current funding before you apply.",
    maxAmount: 10000,
    sourceUrl:
      "https://www.ehousingplus.com/wp-content/uploads/Escambia-Final-Big-Splash-Guide-06-02-26.pdf",
    minimumCreditScore: 640,
  },
  "st-lucie-county-grant": {
    name: "St. Lucie County Attainable Housing Grant Program",
    description:
      "Up to $2,500 in grant funds toward closing costs from the RWorld Community Foundation, a Realtor charity. It also covers Broward and Palm Beach counties.",
    amount: "$2,500 grant",
    type: "Grant (no repay)",
    availability: "available",
    maintenance: "active",
    statusNote: "Open. The foundation is taking online applications.",
    maxAmount: 2500,
    sourceUrl: "https://rworldcares.com/closing-costs-grant",
  },
  "martin-county-ship": {
    name: "Martin County SHIP & HOME Housing Assistance Programs",
    description:
      "Up to $75,000 for very-low and low-income buyers, or up to $55,000 for moderate-income buyers, as a 0% deferred loan with one-third forgiven every 5 years over a 15-year term.",
    amount: "Up to $75,000",
    type: "Deferred/forgivable",
    availability: "paused",
    maintenance: "paused",
    statusNote:
      "Closed. Purchase assistance is not on the county's list of SHIP help now accepting applications.",
    maxAmount: 75000,
    sourceUrl: "https://www.martin.fl.us/SHIP",
    repaymentType: "forgivable",
  },
  "port-st-lucie-ha": {
    name: "City of Port St. Lucie Homebuyer Assistance Program",
    description:
      "Up to $100,000 in assistance through a Community Land Trust partnership to make homes permanently affordable.",
    amount: "Up to $100,000",
    type: "Land trust subsidy",
    availability: "unknown",
    maintenance: "unknown",
    statusNote:
      "Confirm first. Ask the city about current funding before you apply.",
    maxAmount: 100000,
    sourceUrl:
      "https://cltofpbc.org/clt-of-pbctc-and-the-city-of-port-st-lucie-launch-revamped-homeownership-program/",
  },
  "fort-pierce-hpa": {
    name: "City of Fort Pierce Home Purchase Assistance Program",
    description:
      "Up to $15,000 (very low and low income) or $10,000 (moderate) under the city's posted 2024-2027 plan.",
    amount: "Up to $15,000",
    type: "Deferred/forgivable",
    availability: "paused",
    maintenance: "paused",
    statusNote: "Closed. 2026-2027 funds are fully committed.",
    maxAmount: 15000,
    sourceUrl: "https://www.cityoffortpierce.com/503/Open-Grant-Opportunities",
    repaymentType: "forgivable",
  },
  "indian-river-county-hfa": {
    name: "Indian River County HFA Down Payment Assistance",
    description:
      "Up to $10,000 as a 0% interest, 30-year deferred second mortgage. The program is run by the Escambia County Housing Finance Authority and covers Indian River County.",
    amount: "Up to $10,000",
    type: "Deferred (0%, 30 yr)",
    availability: "limited",
    maintenance: "limited",
    statusNote:
      "Confirm first. Ask a participating lender about current funding before you apply.",
    maxAmount: 10000,
    sourceUrl:
      "https://www.ehousingplus.com/wp-content/uploads/Escambia-Final-Big-Splash-Guide-06-02-26.pdf",
    minimumCreditScore: 640,
  },
  "st-lucie-martin-home-consortium": {
    name: "St. Lucie & Martin County HOME Consortium Purchase Assistance",
    description: "Need-based HOME purchase assistance.",
    amount: "Amount varies; ask the program",
    type: "Gap financing",
    availability: "paused",
    maintenance: "paused",
    statusNote:
      "Closed. St. Lucie County is not accepting applications at this time.",
    sourceUrl:
      "https://www.stlucieco.gov/departments-and-services/community-services/housing/home-purchase-assistance",
  },
  "indian-river-habitat": {
    name: "Indian River Habitat for Humanity Homeownership Program",
    description:
      "Deeply subsidized home price plus a 0% interest mortgage, often worth tens of thousands of dollars in savings compared to market-rate financing.",
    amount: "Full home subsidy",
    type: "0% mortgage",
    availability: "paused",
    maintenance: "paused",
    statusNote: "Paused. Not accepting new registrations.",
    sourceUrl: "https://www.irchabitat.org/buy-a-home/",
  },
  "florida-hfa-advantage-plus": {
    name: "Florida HFA Advantage Plus Program",
    description:
      "3%, 4%, or 5% of the loan amount as a 0% second mortgage, forgiven at 20% a year over 5 years. It is paired with a Freddie Mac HFA Advantage first mortgage.",
    amount: "3–5% of loan",
    type: "Forgivable (0%, 5 yr)",
    availability: "available",
    maintenance: "active",
    statusNote:
      "Open. The 3% and 4% options are available now. The 5% option is not.",
    sourceUrl:
      "https://www.ehousingplus.com/homeownership/florida-housing-finance-corporation/program-highlights/",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 5,
      display: "Forgiven after 5 years",
    },
    minimumCreditScore: 640,
  },
  "north-miami-fthb": {
    name: "City of North Miami First-Time Homebuyer Program",
    description:
      "Up to $40,000 in SHIP funds. The city also offers HOME funds.",
    amount: "Up to $40,000 (SHIP)",
    type: "Forgivable (0%, 7-15 yr)",
    availability: "paused",
    maintenance: "paused",
    statusNote:
      "Closed. The city is not accepting applications until further notice.",
    maxAmount: 40000,
    sourceUrl: "https://www.northmiamifl.gov/243/First-Time-Homebuyer",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 15,
      display: "Forgiven after 7-15 years",
      min: 7,
    },
  },
  "miami-beach-fthb": {
    name: "City of Miami Beach First-Time Homebuyer Program",
    description:
      "Between $40,000 and $150,000 in down payment and closing cost assistance, depending on household income. The loan is forgivable after 15 years of owner occupancy.",
    amount: "$40,000–$150,000",
    type: "Forgivable (15 yr)",
    availability: "waitlist",
    maintenance: "limited",
    statusNote: "Waitlist. The city says there is a waitlist at this time.",
    maxAmount: 150000,
    sourceUrl:
      "https://www.miamibeachfl.gov/city-hall/housing-and-community-development/housing-and-community/housing-services/firsttimehomebuyer/",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 15,
      display: "Forgiven after 15 years",
    },
  },
  "miami-gardens-pa": {
    name: "City of Miami Gardens Purchase Assistance Program",
    description:
      "Up to $20,000 in SHIP-funded down payment and closing cost assistance, forgivable at the end of 5 years. Awards are distributed first-qualified, first-served until funding is exhausted.",
    amount: "Up to $20,000",
    type: "Forgivable (0%, 5 yr)",
    availability: "available",
    maintenance: "active",
    statusNote:
      "Open. The city is accepting pre-applications while limited funds last.",
    maxAmount: 20000,
    sourceUrl: "https://miamigardens-fl.gov/919/Purchase-Assistance-Program",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 5,
      display: "Forgiven after 5 years",
    },
  },
  "hollywood-fthb": {
    name: "City of Hollywood First-Time Homebuyer Purchase Assistance",
    description:
      "Up to $50,000 at 0% interest, deferred for 15 years. Targets buyers purchasing in Hollywood Neighborhood Pride areas to revitalize key neighborhoods.",
    amount: "Up to $50,000",
    type: "Deferred (0%, 15 yr)",
    availability: "limited",
    maintenance: "limited",
    statusNote:
      "Confirm first. Broward's August 2026 flyer showed funds. Confirm the current balance.",
    maxAmount: 50000,
    sourceUrl:
      "https://www.browardcdn.org/api/public/content/9acc83ccc0dd4bdfbca676cb3a5e54ed?v=f80dea7a",
  },
  "pompano-beach-fthb": {
    name: "City of Pompano Beach First-Time Home Buyer Program",
    description:
      "Up to $80,000 with HOME funds or up to $50,000 with SHIP funds, at 0% interest. The loan is forgiven at 20% a year in years 16 through 20.",
    amount: "Up to $80,000",
    type: "Forgivable (0%, 20 yr)",
    availability: "available",
    maintenance: "active",
    statusNote:
      "Open. The city lists the program as open as of November 16, 2026.",
    maxAmount: 80000,
    sourceUrl:
      "https://www.pompanobeachfl.gov/residents/housing-and-urban-improvement/ohui-programs/first-time-home-buyer",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 20,
      display: "Forgiven after 20 years",
    },
    minimumCreditScore: 640,
  },
  "coral-springs-pa": {
    name: "City of Coral Springs Purchase Assistance Program",
    description:
      "Up to $80,000 as a 0% deferred second mortgage with a 15-year term.",
    amount: "Up to $80,000",
    type: "Forgivable (0%, 15 yr)",
    availability: "paused",
    maintenance: "paused",
    statusNote:
      "Paused. Broward's August 2026 flyer showed no funds, with new funding expected in November 2026.",
    maxAmount: 80000,
    sourceUrl:
      "https://www.browardcdn.org/api/public/content/9acc83ccc0dd4bdfbca676cb3a5e54ed?v=f80dea7a",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 15,
      display: "Forgiven after 15 years",
    },
  },
  "davie-ship-fthb": {
    name: "Town of Davie SHIP First-Time Homebuyer Program",
    description:
      "Up to $90,000 at 0% interest, deferred for 10 years. Priority is given to very-low and low-income applicants when funding cycles open.",
    amount: "Up to $90,000",
    type: "Deferred (0%, 10 yr)",
    availability: "unknown",
    maintenance: "unknown",
    statusNote:
      "Confirm first. Ask the city about current funding before you apply.",
    maxAmount: 90000,
    sourceUrl: "https://www.davie-fl.gov/CivicAlerts.aspx?AID=1529",
  },
  "deerfield-beach-pa": {
    name: "City of Deerfield Beach Purchase Assistance Program",
    description:
      "Up to $85,000 at 0% interest, deferred with no monthly payments. You owe nothing if you stay in the home through the compliance period.",
    amount: "Up to $85,000",
    type: "Forgivable (0%)",
    availability: "available",
    maintenance: "active",
    statusNote:
      "Open. Accepting applications from households at or below 80% of area median income.",
    maxAmount: 85000,
    sourceUrl: "https://www.deerfield-beach.com/1509/Housing-Grants",
    repaymentType: "forgivable",
  },
  "margate-hpa-home": {
    name: "City of Margate Homebuyer Purchase Assistance (HPA + HOME)",
    description:
      "Up to $50,000 at 0% interest through Broward County's purchase assistance program, forgiven after 30 years.",
    amount: "Up to $50,000",
    type: "Forgivable (0%, 30 yr)",
    availability: "paused",
    maintenance: "paused",
    statusNote:
      "Paused. Broward's August 2026 flyer showed no funds, with new funding expected in November 2026.",
    maxAmount: 50000,
    sourceUrl:
      "https://www.browardcdn.org/api/public/content/9acc83ccc0dd4bdfbca676cb3a5e54ed?v=f80dea7a",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 30,
      display: "Forgiven after 30 years",
    },
  },
  "boynton-beach-ship": {
    name: "City of Boynton Beach SHIP Purchase Assistance",
    description:
      "0% interest loan forgiven at the end of a 15-year term. The award varies by buyer.",
    amount: "Amount varies; ask the program",
    type: "Forgivable (0%, 15 yr)",
    availability: "unknown",
    maintenance: "unknown",
    statusNote:
      "Confirm first. Ask the city about current funding before you apply.",
    sourceUrl:
      "https://boynton-beach.org/DocumentCenter/View/3596/2025-SHIP-FLYER",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 15,
      display: "Forgiven after 15 years",
    },
  },
  "delray-beach-ship": {
    name: "City of Delray Beach SHIP Purchase Assistance",
    description:
      "Up to $75,000 at 0% interest, forgivable after 10–15 years of owner occupancy. Buyer must contribute at least 2% of the purchase price from personal funds.",
    amount: "Up to $75,000",
    type: "Forgivable (0%, 10-15 yr)",
    availability: "paused",
    maintenance: "paused",
    statusNote:
      "Closed. Purchase assistance intake is closed at capacity. The city has announced new 2026-2027 funding beginning January 12, 2027.",
    maxAmount: 75000,
    sourceUrl:
      "https://www.delraybeachfl.gov/government/city-departments/neighborhood-community-services/neighborhood-services-division/first-time-homeownership-program",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 15,
      display: "Forgiven after 10-15 years",
      min: 10,
    },
  },
  "boca-raton-ship": {
    name: "City of Boca Raton SHIP Purchase Assistance",
    description:
      "Up to $190,000 (very low income), $175,000 (low), $75,000 (moderate), or $65,000 (121% to 140% AMI) at 0% interest, deferred for 20 years.",
    amount: "Up to $190,000",
    type: "Deferred (0%, 20 yr)",
    availability: "available",
    maintenance: "active",
    statusNote:
      "Open. The city accepts applications by mail. Funding is very limited, and new applicants may be waitlisted.",
    maxAmount: 190000,
    sourceUrl: "https://www.myboca.us/396/SHIP-Purchase-Assistance-Programs",
  },
  "palm-beach-match-pilot": {
    name: "Palm Beach County Homebuyer Match Pilot Program",
    description:
      "Up to $50,000 as a dollar-for-dollar match of the buyer's own savings. This pilot program rewards buyers who have saved at least $10,000 by doubling their investment.",
    amount: "Up to $50,000",
    type: "Match program",
    availability: "paused",
    maintenance: "paused",
    statusNote: "Closed. The 2026 pre-application window ended April 20, 2026.",
    maxAmount: 50000,
    sourceUrl:
      "https://discover.pbc.gov/HED/Pages/Homebuyer-Match-Pilot-Program-.aspx",
  },
  "riviera-beach-renaissance": {
    name: "City of Riviera Beach Renaissance Homeownership Program",
    description:
      "Up to $100,000 as a 0% loan forgiven over 25 years, through the Riviera Beach Community Redevelopment Agency (CRA).",
    amount: "Up to $100,000",
    type: "Forgivable (0%, 25 yr)",
    availability: "unknown",
    maintenance: "unknown",
    statusNote:
      "Confirm first. A November 2, 2026 reopening was listed as tentative.",
    maxAmount: 100000,
    sourceUrl:
      "https://rbcra.com/wp-content/uploads/2026/11/Renaissance_Program_Overview_FY2027_.pdf",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 25,
      display: "Forgiven after 25 years",
    },
  },
  "clearwater-hpa": {
    name: "City of Clearwater Home Purchase Assistance",
    description:
      "25% of the purchase price, up to $75,000. Half is repaid over 20 years after a five-year deferral, and half is deferred and forgiven.",
    amount: "Up to $75,000",
    type: "Half forgivable, half repaid",
    availability: "limited",
    maintenance: "limited",
    statusNote:
      "Confirm first. Ask the city about current funding before you apply.",
    maxAmount: 75000,
    sourceUrl:
      "https://www.myclearwater.com/My-Neighborhood/Affordable-Housing-Programs-for-Residents/Request-Down-Payment-Assistance",
  },
  "largo-sold-on-largo": {
    name: 'City of Largo "Sold on Largo" Downpayment Assistance',
    description:
      "Up to $75,000, based on income. The loan is either deferred for 25 years and forgiven, or deferred for 5 years with half repaid over the next 20.",
    amount: "Up to $75,000",
    type: "Deferred, terms vary",
    availability: "paused",
    maintenance: "paused",
    statusNote:
      "Paused. On hold and not accepting applications as of December 3, 2026.",
    maxAmount: 75000,
    sourceUrl:
      "https://www.largo.com/services/residents/housing_assistance/resources.php",
  },
  "seminole-county-ship": {
    name: "Seminole County SHIP Purchase Assistance",
    description:
      "For existing homes, up to $145,000 (very low income), $130,000 (low), or $120,000 (moderate). For new construction, up to $90,000, $80,000, or $70,000.",
    amount: "Up to $145,000",
    type: "Deferred",
    availability: "paused",
    maintenance: "paused",
    statusNote: "Closed. The waiting list is closed.",
    maxAmount: 145000,
    sourceUrl:
      "https://www.seminolecountyfl.gov/departments-services/community-services/community-development/community-development-programs",
  },
  "nassau-county-ship": {
    name: "Nassau County SHIP Purchase Assistance",
    description:
      "Up to $102,747 (very low income), $85,622 (low), or $68,498 (moderate) at 0% interest, forgiven at 10% a year over 10 years.",
    amount: "Up to $102,747",
    type: "Forgivable (0%, 10 yr)",
    availability: "unknown",
    maintenance: "unknown",
    statusNote:
      "Confirm first. Ask the county about current funding before you apply.",
    maxAmount: 102747,
    sourceUrl:
      "https://www.nassaucountyfl.com/186/Down-Payment-Closing-Cost-Assistance",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 10,
      display: "Forgiven after 10 years",
    },
  },
  "flagler-county-ship": {
    name: "Flagler County / City of Palm Coast Joint SHIP",
    description:
      "Up to $49,950 (very low income), $39,950 (low), or $29,950 (moderate), plus separate repair funds. The county's 2025-2028 plan lists higher amounts, so confirm which apply.",
    amount: "Up to $49,950",
    type: "Deferred (SHIP)",
    availability: "limited",
    maintenance: "limited",
    statusNote:
      "Confirm first. The county reviews applications as funding allows, and applicants may be queued.",
    maxAmount: 49950,
    sourceUrl:
      "https://www.flaglercounty.gov/County-Services/Housing/Home-Buying-Assistance",
  },
  "palatka-dpa-grant": {
    name: "City of Palatka Down Payment Assistance",
    description:
      "A $20,000 grant, based on city materials from July 2025. Confirm current terms and remaining funds with the city.",
    amount: "$20,000 grant",
    type: "Grant (no repay)",
    availability: "unknown",
    maintenance: "unknown",
    statusNote:
      "Confirm first. Ask the city about current funding before you apply.",
    maxAmount: 20000,
    sourceUrl: "https://www.palatka-fl.gov/CivicAlerts.aspx?AID=959&ARC=1498",
  },
  "lake-county-ship": {
    name: "Lake County SHIP Home Purchase Program",
    description:
      "A 0% interest forgivable loan with a 15-year compliance period. The amount varies by income.",
    amount: "Amount varies; ask the program",
    type: "Forgivable (0%, 15 yr)",
    availability: "unknown",
    maintenance: "unknown",
    statusNote:
      "Confirm first. Ask the county about current funding before you apply.",
    sourceUrl: "https://www.lakecountyfl.gov/215/SHIP-Home-Purchase-Assistance",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 15,
      display: "Forgiven after 15 years",
    },
    minimumCreditScore: 640,
  },
  "gulf-county-ship": {
    name: "Gulf County SHIP Purchase Assistance",
    description:
      "Up to $50,000, capped at 50% of the purchase price. Administered through the Apalachee Regional Planning Council (ARPC) on behalf of Gulf County.",
    amount: "Up to $50,000",
    type: "Deferred (0%)",
    availability: "limited",
    maintenance: "limited",
    statusNote:
      "Confirm first. Ask the county about current funding before you apply.",
    maxAmount: 50000,
    sourceUrl: "https://www.gulfcounty-fl.gov/county_government/s_h_i_p",
  },
  "jackson-county-ship": {
    name: "Jackson County SHIP Purchase Assistance",
    description:
      "Up to $35,000 (very low income), $30,000 (low), or $25,000 (moderate) at 0% interest, forgiven at 10% a year over 10 years.",
    amount: "Up to $35,000",
    type: "Forgivable (0%, 10 yr)",
    availability: "unknown",
    maintenance: "unknown",
    statusNote:
      "Confirm first. Ask the county about current funding before you apply.",
    maxAmount: 35000,
    sourceUrl:
      "https://www.floridahousing.org/docs/default-source/programs/special-programs/lhap/county-lhaps/jackson-24-27.pdf",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 10,
      display: "Forgiven after 10 years",
    },
  },
  "madison-county-ship": {
    name: "Madison County SHIP Purchase Assistance",
    description:
      "Up to $35,000 (very low income), $30,000 (low), or $25,000 (moderate) at 0% interest, forgiven at 10% a year over 10 years.",
    amount: "Up to $35,000",
    type: "Forgivable (0%, 10 yr)",
    availability: "unknown",
    maintenance: "unknown",
    statusNote:
      "Confirm first. Ask the county about current funding before you apply.",
    maxAmount: 35000,
    sourceUrl:
      "https://www.floridahousing.org/docs/default-source/programs/special-programs/lhap/county-lhaps/madison-26-29.pdf",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 10,
      display: "Forgiven after 10 years",
    },
  },
  "wakulla-county-ship": {
    name: "Wakulla County SHIP Homebuyer Purchase Assistance",
    description: "$10,000 at 0% interest, forgiven at 20% a year over 5 years.",
    amount: "$10,000",
    type: "Forgivable (0%, 5 yr)",
    availability: "unknown",
    maintenance: "unknown",
    statusNote:
      "Confirm first. Ask the county about current funding before you apply.",
    maxAmount: 10000,
    sourceUrl:
      "https://www.floridahousing.org/docs/default-source/programs/special-programs/lhap/county-lhaps/wakulla-24-27.pdf",
    repaymentType: "forgivable",
    forgivenessYears: {
      max: 5,
      display: "Forgiven after 5 years",
    },
  },
  "walton-county-ship": {
    name: "Walton County SHIP First Time Homebuyer Assistance",
    description:
      "Up to $50,000 for buyers purchasing through Habitat for Humanity. Other buyers should ask the administrator, the Emerald Coast Regional Council, about funds.",
    amount: "Up to $50,000",
    type: "Deferred/forgivable",
    availability: "paused",
    maintenance: "paused",
    statusNote: "Closed. The program administrator says waitlists are closed.",
    maxAmount: 50000,
    sourceUrl:
      "https://www.ecrc.org/programs/community_and_economic_development/housing_strategy/state_housing_initiatives_partnership_%28ship%29/walton_county.php",
    repaymentType: "forgivable",
  },
  "desoto-county-ship": {
    name: "DeSoto County SHIP Purchase Assistance",
    description:
      "Up to 30% of the purchase price, capped at $70,000, for down payment and closing costs.",
    amount: "Up to $70,000",
    type: "Deferred (0%)",
    availability: "unknown",
    maintenance: "unknown",
    statusNote:
      "Confirm first. Ask the county about current funding before you apply.",
    maxAmount: 70000,
    sourceUrl:
      "https://www.desotobocc.com/DocumentCenter/View/1149/Approved-2025-Local-Housing-Assistance-Plan---LHAP-PDF",
  },
  "glades-county-ship": {
    name: "Glades County SHIP Purchase Assistance",
    description:
      "Up to $100,000 at 0% interest, forgivable. A remarkably large award for a small rural county, though funding is extremely limited — only about 3–4 households are assisted per year.",
    amount: "Up to $100,000",
    type: "Forgivable (0%)",
    availability: "available",
    maintenance: "active",
    statusNote:
      "Open. The county's 2025-2026 funding notice says applications are accepted on an ongoing basis.",
    maxAmount: 100000,
    sourceUrl:
      "https://cms2.revize.com/revize/gladescounty/ADV%2025-26%20SHIP%20FUNDING_V1.pdf?t=20260421142407435",
    repaymentType: "forgivable",
  },
  "highlands-county-ship": {
    name: "Highlands County SHIP Purchase Assistance",
    description:
      "SHIP assistance for down payment and closing costs, based on income. Ask the county for the current amounts.",
    amount: "Amount varies; ask the program",
    type: "Deferred (0%)",
    availability: "paused",
    maintenance: "paused",
    statusNote:
      "Paused. The county is not accepting purchase assistance applications at this time.",
    sourceUrl:
      "https://www.highlandsfl.gov/departments/community_programs/housing/index.php",
  },
};
