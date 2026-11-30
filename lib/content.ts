export type VisualKind =
  | "payroll"
  | "vat"
  | "ct600"
  | "accounts"
  | "sa100"
  | "cis"
  | "management";

export type ServicePrice = {
  amount: string | null;
  unit: string | null;
  note: string;
};

export type Service = {
  slug: string;
  name: string;
  navLabel: string;
  category: string;
  number: string;
  tagline: string;
  summary: string;
  intro: string;
  price: ServicePrice;
  scope: string[];
  audience: string[];
  visual: VisualKind;
  dither: "dither" | "dither--sage" | "dither--deep";
};

export const services: Service[] = [
  {
    slug: "payroll-rti",
    name: "Payroll & RTI Filing",
    navLabel: "Payroll & RTI",
    category: "Payroll",
    number: "01",
    tagline: "Your team paid correctly, every pay period.",
    summary:
      "Wages, PAYE, National Insurance and pension deductions calculated, with RTI filed to HMRC each pay period.",
    intro:
      "We run your entire payroll from start to finish. Every period your employees receive accurate payslips and HMRC receives the right RTI submission on time. We track the deadlines, calculate every deduction and keep you compliant without you having to chase anything.",
    price: {
      amount: "£100",
      unit: "per month + VAT",
      note: "Covers up to 5 employees. Larger payrolls are quoted on enquiry.",
    },
    scope: [
      "Monthly and weekly payroll calculations",
      "PAYE tax and National Insurance for every employee",
      "RTI submissions to HMRC each pay period",
      "Statutory pay calculations: SSP, SMP and SPP",
      "P60 production for all employees at year end",
      "P45 issued when an employee leaves",
      "Pension auto-enrolment and contribution reporting",
    ],
    audience: [
      "UK limited companies with employees on payroll",
      "Sole traders who have taken on staff",
      "Businesses running weekly or monthly payroll cycles",
    ],
    visual: "payroll",
    dither: "dither",
  },
  {
    slug: "bookkeeping-vat",
    name: "Bookkeeping & VAT Returns",
    navLabel: "Bookkeeping & VAT",
    category: "Bookkeeping",
    number: "02",
    tagline: "Accurate records. VAT filed every quarter without the scramble.",
    summary:
      "Ledgers kept current all year, bank reconciled monthly, and MTD-compliant VAT returns filed quarterly.",
    intro:
      "Disorganised books create problems at year end and make it impossible to know how your business is really performing. We maintain your financial records on an ongoing basis and file your quarterly VAT returns in full compliance with HMRC's Making Tax Digital requirements.",
    price: {
      amount: "£100",
      unit: "per month + VAT",
      note: "VAT returns are £150 + VAT per quarter. Taken together, we run them as one workflow.",
    },
    scope: [
      "Recording all income and expenses throughout the year",
      "Monthly bank reconciliation",
      "MTD-compliant VAT return preparation every quarter",
      "Direct submission to HMRC via Making Tax Digital",
      "Input and output VAT reconciliation",
      "Flagging discrepancies before they become problems",
    ],
    audience: [
      "UK businesses that are VAT registered",
      "Companies turning over more than £90,000",
      "Owners who want clean, current records all year",
    ],
    visual: "vat",
    dither: "dither",
  },
  {
    slug: "corporation-tax",
    name: "Corporation Tax CT600",
    navLabel: "Corporation Tax",
    category: "Tax",
    number: "03",
    tagline: "Every allowance claimed. Every deadline beaten.",
    summary:
      "CT600 prepared with every allowable deduction and relief identified, then filed with HMRC well inside the nine-month window.",
    intro:
      "Filing a CT600 is more than entering numbers from your accounts. We review the figures carefully, identify every allowable deduction and relief you are entitled to, calculate your liability precisely, and submit to HMRC well before your deadline.",
    price: {
      amount: "£350",
      unit: "per year + VAT",
      note: "Filed alongside your year-end statutory accounts under one fixed annual fee.",
    },
    scope: [
      "Calculating taxable profit from your annual accounts",
      "Identifying all allowable deductions and business expenses",
      "Capital allowance claims including the Annual Investment Allowance",
      "Loss relief and carry-forward calculations",
      "R&D tax relief where applicable",
      "CT600 preparation and electronic submission to HMRC",
      "Corporation tax payment deadline reminders",
    ],
    audience: [
      "UK limited companies of any size",
      "Companies that made a profit and owe corporation tax",
      "Companies with losses to offset against future profits",
    ],
    visual: "ct600",
    dither: "dither--deep",
  },
  {
    slug: "year-end-accounts",
    name: "Year-End Statutory Accounts",
    navLabel: "Year-End Accounts",
    category: "Annual accounts",
    number: "04",
    tagline: "Prepared, signed and filed with Companies House.",
    summary:
      "Statutory financial statements prepared under FRS 105 or FRS 102, with director sign-off coordinated and filed on time.",
    intro:
      "Statutory accounts are a legal requirement for every UK limited company. We prepare them to the correct accounting standard for your company size, coordinate director sign-off, and file with Companies House and HMRC alongside your corporation tax return.",
    price: {
      amount: "£350",
      unit: "per year + VAT",
      note: "Includes both your year-end statutory accounts and the CT600 corporation tax return.",
    },
    scope: [
      "Profit and loss account for the full financial year",
      "Balance sheet as at your year-end date",
      "Director's report where required",
      "Notes to the accounts under FRS 105 or FRS 102",
      "Filing with Companies House before the deadline",
      "Submission to HMRC alongside your CT600",
      "Director approval coordination and sign-off",
    ],
    audience: [
      "UK limited companies registered at Companies House",
      "Small companies filing under FRS 105 or FRS 102",
      "Companies approaching their annual filing deadline",
    ],
    visual: "accounts",
    dither: "dither--sage",
  },
  {
    slug: "self-assessment",
    name: "Self Assessment SA100",
    navLabel: "Self Assessment",
    category: "Personal tax",
    number: "05",
    tagline: "Your personal tax return, filed well before January.",
    summary:
      "Full SA100 preparation for sole traders, directors and landlords, with every income source reconciled and filed early.",
    intro:
      "Self Assessment is stressful when you leave it late. Whether you are a sole trader, a director drawing dividends, a landlord, or someone with several income streams, we handle the full return from collecting your information to filing with HMRC.",
    price: {
      amount: "£200",
      unit: "per return + VAT",
      note: "Covers a standard SA100. Rental income and capital gains schedules are quoted on enquiry.",
    },
    scope: [
      "Reviewing all income sources including employment and self-employment",
      "Reconciling your P60 with employment income",
      "Self-employment profit and allowable expense calculations",
      "Rental income and allowable costs for landlords",
      "Dividend income from company shareholdings",
      "Capital gains on property or investments",
      "Filing the completed return to HMRC before 31 January",
    ],
    audience: [
      "Sole traders with self-employment income",
      "Company directors receiving salary and dividends",
      "Landlords with UK rental income",
      "Anyone with income that is not taxed at source",
    ],
    visual: "sa100",
    dither: "dither--sage",
  },
  {
    slug: "cis-scheme",
    name: "CIS Construction Scheme",
    navLabel: "CIS Scheme",
    category: "Construction",
    number: "06",
    tagline: "Monthly CIS returns, verified subcontractors, no penalties.",
    summary:
      "Registration, verification, deduction rates and monthly returns handled end to end for contractors and subcontractors.",
    intro:
      "CIS has strict monthly obligations and the penalties for getting it wrong are significant. We handle the full cycle, from verifying subcontractors and applying the right deduction rates to filing monthly returns and issuing the statements your subcontractors need.",
    price: {
      amount: null,
      unit: null,
      note: "Fixed monthly fee based on subcontractor volume. Agreed in advance.",
    },
    scope: [
      "Contractor and subcontractor registration with HMRC",
      "Subcontractor verification before the first payment is made",
      "Applying the correct deduction rate: 20%, 30% or gross status",
      "Monthly CIS return preparation and submission to HMRC",
      "Monthly deduction statements issued to subcontractors",
      "Reclaiming CIS deductions suffered, for subcontractors",
      "End-of-year CIS reconciliation and review",
    ],
    audience: [
      "Contractors paying subcontractors under the CIS scheme",
      "Subcontractors in construction, civil engineering or site preparation",
      "Businesses new to CIS who need to be set up correctly",
    ],
    visual: "cis",
    dither: "dither",
  },
  {
    slug: "management-accounts",
    name: "Quarterly Management Accounts",
    navLabel: "Management Accounts",
    category: "Reporting",
    number: "07",
    tagline: "A clear financial picture, every three months.",
    summary:
      "A quarterly pack covering profit and loss, cash position and the indicators that actually drive decisions.",
    intro:
      "Annual accounts tell you what happened a year ago. Management accounts tell you what is happening now. We produce a clean quarterly pack covering profit, cash position and key financial indicators so you can make decisions based on current numbers.",
    price: {
      amount: null,
      unit: null,
      note: "Fixed quarterly fee based on the reporting your business needs.",
    },
    scope: [
      "Profit and loss statement for the quarter",
      "Balance sheet snapshot at the quarter-end date",
      "Cash flow summary and working capital position",
      "Revenue versus prior quarter and prior year comparison",
      "Key financial ratios and performance indicators",
      "Plain-language commentary on what the numbers mean",
    ],
    audience: [
      "Owners who want clarity between annual accounts",
      "Companies seeking bank finance, loans or investment",
      "Directors making hiring, pricing or expansion decisions",
    ],
    visual: "management",
    dither: "dither",
  },
];

export const serviceBySlug = (slug: string) =>
  services.find((service) => service.slug === slug);

/* -------------------------------------------------------------------------- */
/*  Pricing — taken from the existing SahajBooks pricing page                 */
/* -------------------------------------------------------------------------- */

export const individualPricing = [
  {
    cadence: "Quarterly",
    name: "VAT Returns",
    amount: "£150",
    unit: "+ VAT per quarter",
    equivalent: "£50/mo equivalent",
    description:
      "Full MTD-compliant VAT return prepared and filed with HMRC every quarter.",
    slug: "bookkeeping-vat",
  },
  {
    cadence: "Monthly",
    name: "Bookkeeping",
    amount: "£100",
    unit: "+ VAT per month",
    equivalent: "£100/mo",
    description:
      "Accurate financial records maintained and reconciled throughout the year.",
    slug: "bookkeeping-vat",
  },
  {
    cadence: "Monthly",
    name: "Payroll & RTI",
    amount: "£100",
    unit: "+ VAT per month",
    equivalent: "£100/mo",
    description:
      "Full payroll with RTI submissions to HMRC every pay period.",
    slug: "payroll-rti",
  },
  {
    cadence: "Annual",
    name: "Company Accounts",
    amount: "£350",
    unit: "+ VAT per year",
    equivalent: "£29/mo equivalent",
    description:
      "Statutory accounts and CT600 filed with HMRC and Companies House.",
    slug: "year-end-accounts",
  },
  {
    cadence: "Annual",
    name: "Self Assessment SA100",
    amount: "£200",
    unit: "+ VAT per return",
    equivalent: "£17/mo equivalent",
    description:
      "Complete tax return for sole traders, directors and landlords.",
    slug: "self-assessment",
  },
  {
    cadence: "Quarterly",
    name: "MTD Personal Tax",
    amount: "£100",
    unit: "+ VAT per quarter",
    equivalent: "£33/mo equivalent",
    description:
      "Quarterly MTD submissions for individuals required under the new rules.",
    slug: "self-assessment",
  },
] as const;

export const bundles = [
  {
    name: "Starter",
    amount: "£150",
    unit: "/mo + VAT",
    audience: "Sole traders and small businesses needing core compliance.",
    features: ["Bookkeeping", "VAT Returns (MTD)"],
    popular: false,
    cta: "Start with Starter",
  },
  {
    name: "Growth",
    amount: "£279",
    unit: "/mo + VAT",
    audience: "Limited companies needing full compliance under one roof.",
    features: [
      "Bookkeeping",
      "VAT Returns (MTD)",
      "Payroll and RTI",
      "Company Accounts",
    ],
    popular: true,
    cta: "Start with Growth",
  },
  {
    name: "Scale",
    amount: "£429",
    unit: "/mo + VAT",
    audience: "Growing businesses needing every service covered.",
    features: [
      "Bookkeeping",
      "VAT Returns (MTD)",
      "Payroll and RTI",
      "Company Accounts",
      "Self Assessment SA100",
      "MTD Personal Tax",
    ],
    popular: false,
    cta: "Start with Scale",
  },
] as const;

export const includedWithEveryPlan = [
  "Free 15-minute consultation with a qualified ACCA accountant",
  "A named accountant who knows your business",
  "A tracked deadline calendar for every filing",
  "A reply within one working day",
  "Fixed fees, agreed before any work begins",
  "Month-to-month terms with no lock-in",
];

/* -------------------------------------------------------------------------- */
/*  Trust content                                                             */
/* -------------------------------------------------------------------------- */

export const stats = [
  {
    value: "50+",
    label: "UK businesses supported",
    detail: "Across payroll, VAT and tax",
  },
  {
    value: "99%",
    label: "On-time filing rate",
    detail: "Across all HMRC submissions",
  },
  {
    value: "40–60%",
    label: "Below UK market rates",
    detail: "Average saving versus local firms",
  },
  {
    value: "7",
    label: "Core services",
    detail: "Under one monthly engagement",
  },
] as const;

export const comparison = [
  { feature: "Pricing", us: "40–60% below UK market", them: "£200–500+/month" },
  { feature: "Turnaround time", us: "48–72 hours", them: "1–3 weeks" },
  { feature: "Dedicated contact", us: "Always the same person", them: "Rotates" },
  { feature: "MTD compliance", us: "Full MTD support", them: "Yes" },
  { feature: "ACCA qualified team", us: "Yes", them: "Varies" },
  { feature: "All seven services", us: "Under one roof", them: "Often split" },
  { feature: "Response time", us: "Same working day", them: "2–5 days" },
] as const;

export const testimonials = [
  {
    quote:
      "Switching to SahajBooks was the best business decision I made this year. My VAT returns are always on time and I never have to chase anyone.",
    initials: "JW",
    name: "James Whitfield",
    role: "Director, Whitfield Electrical Ltd",
  },
  {
    quote:
      "As a landlord with multiple properties, my SA100 was always a nightmare. SahajBooks sorted everything in 48 hours. The price is unbelievably fair.",
    initials: "SP",
    name: "Sarah Pemberton",
    role: "Property Landlord, Manchester",
  },
  {
    quote:
      "Our CIS returns used to stress me out every month. Now I send over the figures and SahajBooks handles the rest. Exactly what a busy contractor needs.",
    initials: "RC",
    name: "Ryan Clarke",
    role: "Owner, Clarke Construction Services",
  },
  {
    quote:
      "I was paying my local accountant three times the price for slower work. SahajBooks does everything and they actually respond when I email.",
    initials: "MH",
    name: "Mark Hussain",
    role: "CEO, Hussain Retail Group",
  },
  {
    quote:
      "The payroll service is flawless. Every month our RTI is submitted on time without me lifting a finger. Genuinely impressive service.",
    initials: "TB",
    name: "Tom Bradley",
    role: "Managing Director, Bradley Logistics",
  },
  {
    quote:
      "We saved over £2,000 in the first year alone compared to our previous accountant. The quality of work is exactly the same if not better.",
    initials: "PS",
    name: "Priya Sharma",
    role: "Founder, Sharma Consulting",
  },
  {
    quote:
      "Filing deadlines used to keep me up at night. Now I just send documents over and SahajBooks takes care of everything. Total peace of mind.",
    initials: "DF",
    name: "Daniel Foster",
    role: "Sole Trader, Foster Photography",
  },
  {
    quote:
      "The management accounts they produce every quarter have genuinely helped me make better decisions. Clear, well structured and always on time.",
    initials: "ER",
    name: "Emma Richardson",
    role: "Director, Richardson Interiors",
  },
  {
    quote:
      "Absolutely worth every penny. The team is responsive, knowledgeable and proactive. I wish I had found SahajBooks sooner.",
    initials: "KM",
    name: "Khalid Mahmood",
    role: "Owner, Mahmood Trading Ltd",
  },
] as const;

export const process = [
  {
    step: "01",
    title: "We get to know your books",
    body: "A short onboarding call to understand your business, your software and the deadlines on your horizon.",
  },
  {
    step: "02",
    title: "We organise everything",
    body: "Bank feeds reconciled, receipts captured and ledgers tidied so the numbers always reflect reality.",
  },
  {
    step: "03",
    title: "We file with HMRC",
    body: "VAT, payroll, corporation tax and year-end accounts submitted accurately, well ahead of every deadline.",
  },
  {
    step: "04",
    title: "We report back clearly",
    body: "Plain English summaries each period so you always know where your business stands financially.",
  },
] as const;

export const promises = [
  {
    title: "Always on time",
    body: "Every filing deadline is tracked from the day we take you on. 99% on-time across all HMRC submissions.",
  },
  {
    title: "Replies within 24 hours",
    body: "A real person answers every email within one working day. No ticket queues, no chasing, no being left in the dark.",
  },
  {
    title: "Fully confidential",
    body: "Records encrypted in transit and at rest, accessed only by the accountant assigned to your business.",
  },
  {
    title: "Honestly priced",
    body: "We charge 40–60% below the typical UK firm because remote delivery costs us less, not because we cut corners.",
  },
] as const;

export const faqs = [
  {
    q: "Are you ACCA qualified?",
    a: "Yes. SahajBooks is run by ACCA qualified accountants, and every client is assigned a named accountant who stays with the engagement. The team works exclusively on UK compliance from Kathmandu.",
  },
  {
    q: "Do I have to be based in the UK?",
    a: "We work with UK-registered businesses and UK taxpayers. Delivery is remote, which is what keeps our fees 40–60% below a typical UK firm, but the standards, HMRC submissions and deadlines are identical.",
  },
  {
    q: "How are your fees structured?",
    a: "Fees are fixed and quoted before work starts. All prices shown exclude VAT, and UK standard rate VAT of 20% is added to every invoice. Bundled plans are billed monthly in advance, and there are no contracts or setup fees.",
  },
  {
    q: "What is MTD for Income Tax, and does it apply to me?",
    a: "Making Tax Digital for Income Tax applies to individuals with qualifying income over £60,000 from April 2026. Our five-question eligibility check on the pricing page will tell you whether you need to act.",
  },
  {
    q: "How quickly will work be turned around?",
    a: "Most work is completed within 48–72 hours of receiving complete information. Statutory accounts and CT600 submissions are scheduled ahead of the filing deadline rather than at the last minute.",
  },
  {
    q: "Can you take over from my current accountant?",
    a: "Yes. We handle the handover, request professional clearance where needed, tidy the existing ledgers and set up a deadline calendar so nothing falls between the two firms.",
  },
  {
    q: "How is my data handled?",
    a: "Client records are encrypted in transit and at rest and are accessed only by the accountant assigned to your business. We handle personal data in line with UK GDPR and never sell it to third parties.",
  },
] as const;

export const integrations = [
  "Xero",
  "QuickBooks",
  "Sage",
  "FreeAgent",
  "HMRC MTD",
  "Companies House",
] as const;

export const mtdQuestions = [
  "Are you a UK resident?",
  "Do you receive UK property rental income?",
  "Do you receive overseas property rental income?",
  "Do you receive rental income from a trust?",
  "Does your total annual income exceed £60,000?",
] as const;
