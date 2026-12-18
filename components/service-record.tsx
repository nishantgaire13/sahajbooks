import type { VisualKind } from "@/lib/content";

/* -------------------------------------------------------------------------- */
/*  Filing record                                                             */
/*                                                                            */
/*  One illustrative "filing record" card, re-captioned per service. It sits  */
/*  in a fixed light palette in both themes because it is a document, not a   */
/*  themed surface. Laid out with container queries so the same card reads    */
/*  clearly in a 660px home feature and on a 320px phone.                     */
/* -------------------------------------------------------------------------- */

type Tone = "ok" | "wait";

type FilingRow = {
  label: string;
  value: string;
  tone?: Tone;
};

type Filing = {
  path: string;
  status: string;
  tone: Tone;
  kicker: string;
  value: string;
  note: string;
  side: {
    label: string;
    value: string;
    meta: string;
    metaTone: "up" | "warn" | "flat";
  };
  plot: {
    label: string;
    window: string;
    bars: Array<{ label: string; height: number }>;
  };
  rows: FilingRow[];
  foot: { label: string; value: string; urgent?: boolean };
  alt: string;
};

const RECORDS: Record<VisualKind, Filing> = {
  payroll: {
    path: "payroll / dec 2026",
    status: "RTI accepted",
    tone: "ok",
    kicker: "Net pay · December 2026",
    value: "£13,479.00",
    note: "Paid 18 Dec · 8 employees",
    side: {
      label: "PAYE & NI",
      value: "£4,402",
      meta: "+2.4% vs Nov",
      metaTone: "up",
    },
    plot: {
      label: "Net pay by month",
      window: "Jul – Dec",
      bars: [
        { label: "Jul", height: 72 },
        { label: "Aug", height: 76 },
        { label: "Sep", height: 73 },
        { label: "Oct", height: 82 },
        { label: "Nov", height: 90 },
        { label: "Dec", height: 100 },
      ],
    },
    rows: [
      { label: "Gross pay", value: "£18,400" },
      { label: "PAYE, NI & pension", value: "−£4,921" },
      { label: "Payslips sent", value: "8 sent" },
    ],
    foot: { label: "Next RTI deadline", value: "19 Dec · 1 day left", urgent: true },
    alt: "Illustrative filing record. Net pay for December 2026 is £13,479.00 for 8 employees, paid 18 December. RTI accepted. PAYE and National Insurance £4,402, up 2.4% on November. Net pay by month chart, July to December. Rows: gross pay £18,400, PAYE, National Insurance and pension −£4,921, 8 payslips sent. Next RTI deadline 19 December, 1 day left.",
  },
  vat: {
    path: "vat / q3 2026",
    status: "VAT filed",
    tone: "ok",
    kicker: "Net VAT payable · Q3 2026",
    value: "£8,660.00",
    note: "01 Jul – 30 Sep · filed 6 Nov 2026",
    side: {
      label: "Sales",
      value: "£61,000",
      meta: "+12.4% vs Q2",
      metaTone: "up",
    },
    plot: {
      label: "Sales by quarter",
      window: "Q4 25 – Q3 26",
      bars: [
        { label: "Q4 25", height: 77 },
        { label: "Q1 26", height: 84 },
        { label: "Q2 26", height: 89 },
        { label: "Q3 26", height: 100 },
      ],
    },
    rows: [
      { label: "Output VAT (Box 1)", value: "£12,480" },
      { label: "Input VAT (Box 4)", value: "−£3,820" },
      { label: "Bank transactions", value: "42 reconciled" },
    ],
    foot: { label: "Next VAT return", value: "Q4 · due 7 Feb 2027" },
    alt: "Illustrative filing record. Net VAT payable for Q3 2026 is £8,660.00, filed 6 November 2026. Sales £61,000, up 12.4% on Q2. Sales by quarter chart. Rows: output VAT £12,480, input VAT −£3,820, 42 bank transactions reconciled. Next VAT return Q4, due 7 February 2027.",
  },
  ct600: {
    path: "ct600 / fy 2025–26",
    status: "Filed",
    tone: "ok",
    kicker: "Corporation tax · FY 2025–26",
    value: "£12,680.00",
    note: "Taxable profit £62,000 · year ended 31 Mar 2026",
    side: {
      label: "Capital allowances",
      value: "£24,000",
      meta: "AIA claimed",
      metaTone: "flat",
    },
    plot: {
      label: "Profit by quarter",
      window: "Q1 – Q4",
      bars: [
        { label: "Q1", height: 72 },
        { label: "Q2", height: 84 },
        { label: "Q3", height: 92 },
        { label: "Q4", height: 100 },
      ],
    },
    rows: [
      { label: "Taxable profit", value: "£62,000" },
      { label: "Capital allowances", value: "£24,000" },
      { label: "CT600 & accounts", value: "Filed" },
    ],
    foot: { label: "Payment deadline", value: "1 Jan 2027 · 14 days left" },
    alt: "Illustrative filing record. Corporation tax for the year ended 31 March 2026 is £12,680.00 on taxable profit of £62,000, filed. Capital allowances £24,000 claimed. Profit by quarter chart. Rows: taxable profit £62,000, capital allowances £24,000, CT600 and accounts filed. Payment deadline 1 January 2027, 14 days left.",
  },
  accounts: {
    path: "accounts / fy 2025–26",
    status: "Filed",
    tone: "ok",
    kicker: "Turnover · FY 2025–26",
    value: "£284,000",
    note: "Year ended 31 Mar 2026",
    side: {
      label: "Net profit",
      value: "£48,200",
      meta: "17.0% margin",
      metaTone: "flat",
    },
    plot: {
      label: "Turnover by quarter",
      window: "Q1 – Q4",
      bars: [
        { label: "Q1", height: 80 },
        { label: "Q2", height: 86 },
        { label: "Q3", height: 94 },
        { label: "Q4", height: 100 },
      ],
    },
    rows: [
      { label: "Cost of sales", value: "−£172,000" },
      { label: "Gross profit", value: "£112,000" },
      { label: "Net profit", value: "£48,200" },
    ],
    foot: { label: "Next year end", value: "31 Mar 2027" },
    alt: "Illustrative filing record. Turnover for the year ended 31 March 2026 is £284,000, filed. Net profit £48,200 at a 17.0% margin. Turnover by quarter chart. Rows: cost of sales −£172,000, gross profit £112,000, net profit £48,200. Next year end 31 March 2027.",
  },
  sa100: {
    path: "sa100 / 2025–26",
    status: "In review",
    tone: "wait",
    kicker: "Tax due · 2025–26",
    value: "£9,240.00",
    note: "Due 31 Jan 2027 · SA100 in review",
    side: {
      label: "Total income",
      value: "£60,000",
      meta: "Salary, dividends, savings",
      metaTone: "flat",
    },
    plot: {
      label: "Income by source",
      window: "Share of total",
      bars: [
        { label: "Salary", height: 100 },
        { label: "Dividends", height: 52 },
        { label: "Savings", height: 18 },
        { label: "Other", height: 6 },
      ],
    },
    rows: [
      { label: "Salary", value: "£34,800" },
      { label: "Dividends", value: "£18,000" },
      { label: "Savings & other", value: "£7,200" },
    ],
    foot: { label: "Filing deadline", value: "31 Jan 2027 · 44 days left" },
    alt: "Illustrative filing record. Self Assessment tax due for 2025 to 2026 is £9,240.00, due 31 January 2027 and in review. Total income £60,000. Income by source chart. Rows: salary £34,800, dividends £18,000, savings and other £7,200. Filing deadline 31 January 2027, 44 days left.",
  },
  cis: {
    path: "cis / dec 2026",
    status: "In review",
    tone: "wait",
    kicker: "Deductions due · December 2026",
    value: "£4,840.00",
    note: "12 subcontractors · gross £24,200",
    side: {
      label: "Verified",
      value: "11 / 12",
      meta: "1 check open",
      metaTone: "warn",
    },
    plot: {
      label: "Gross paid by month",
      window: "Jul – Dec",
      bars: [
        { label: "Jul", height: 66 },
        { label: "Aug", height: 72 },
        { label: "Sep", height: 70 },
        { label: "Oct", height: 80 },
        { label: "Nov", height: 88 },
        { label: "Dec", height: 100 },
      ],
    },
    rows: [
      { label: "A. Khan Groundworks", value: "£7,520" },
      { label: "B. Ellis Electrical", value: "£5,760" },
      { label: "D. Moss Roofing", value: "On hold", tone: "wait" },
    ],
    foot: { label: "CIS return due", value: "19 Dec · 1 day left", urgent: true },
    alt: "Illustrative filing record. CIS deductions due for December 2026 are £4,840.00 on gross payments of £24,200 to 12 subcontractors, in review. 11 of 12 subcontractors verified, 1 check open. Gross paid by month chart, July to December. Rows: A. Khan Groundworks £7,520, B. Ellis Electrical £5,760, D. Moss Roofing on hold. CIS return due 19 December, 1 day left.",
  },
  management: {
    path: "reports / q3 2026",
    status: "Delivered",
    tone: "ok",
    kicker: "Net profit · Q3 2026",
    value: "£48,200.00",
    note: "Revenue £148,400 · 32.5% margin",
    side: {
      label: "Cash at bank",
      value: "£61,200",
      meta: "+£4,300 in quarter",
      metaTone: "up",
    },
    plot: {
      label: "Net profit by quarter",
      window: "Q3 25 – Q3 26",
      bars: [
        { label: "Q3 25", height: 78 },
        { label: "Q4 25", height: 82 },
        { label: "Q1 26", height: 88 },
        { label: "Q2 26", height: 96 },
        { label: "Q3 26", height: 100 },
      ],
    },
    rows: [
      { label: "Revenue", value: "£148,400" },
      { label: "Gross profit", value: "£72,600" },
      { label: "Operating costs", value: "−£24,400" },
    ],
    foot: { label: "Next pack", value: "January 2027" },
    alt: "Illustrative filing record. Net profit for Q3 2026 is £48,200.00 on revenue of £148,400 at a 32.5% margin, delivered. Cash at bank £61,200, up £4,300 in the quarter. Net profit by quarter chart. Rows: revenue £148,400, gross profit £72,600, operating costs −£24,400. Next pack January 2027.",
  },
};

export function ServiceRecord({ kind }: { kind: VisualKind }) {
  const data = RECORDS[kind];
  const last = data.plot.bars.length - 1;

  return (
    <div className={`frec frec--${kind}`} role="img" aria-label={data.alt}>
      <div className="frec__bar">
        <span className="frec__brand" aria-hidden="true">
          S
        </span>
        <span className="frec__path" aria-hidden="true">
          {data.path}
        </span>
        <span className={`frec__status is-${data.tone}`} aria-hidden="true">
          <i />
          {data.status}
        </span>
      </div>

      <div className="frec__main">
        <div className="frec__lead">
          <p className="frec__kicker" aria-hidden="true">
            {data.kicker}
          </p>
          <p className="frec__value" aria-hidden="true">
            {data.value}
          </p>
          <p className="frec__note" aria-hidden="true">
            {data.note}
          </p>
        </div>

        <div className="frec__side" aria-hidden="true">
          <p className="frec__side-label">{data.side.label}</p>
          <p className="frec__side-value">{data.side.value}</p>
          <p className={`frec__side-meta is-${data.side.metaTone}`}>
            {data.side.metaTone === "up" ? (
              <svg
                width="9"
                height="9"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M8 13V3M3.5 7 8 2.5 12.5 7" />
              </svg>
            ) : null}
            {data.side.meta}
          </p>
        </div>
      </div>

      <div className="frec__plot-wrap" aria-hidden="true">
        <div className="frec__plot-head">
          <span>{data.plot.label}</span>
          <span>{data.plot.window}</span>
        </div>
        <div className="frec__plot">
          {data.plot.bars.map((bar, index) => (
            <div className="frec__col" key={bar.label}>
              <div className="frec__track">
                <i
                  className={index === last ? "is-now" : undefined}
                  style={{
                    height: `${bar.height}%`,
                    animationDelay: `${index * 60}ms`,
                  }}
                />
              </div>
              <span className="frec__x">{bar.label}</span>
            </div>
          ))}
        </div>
      </div>

      <dl className="frec__rows" aria-hidden="true">
        {data.rows.map((row) => (
          <div className="frec__row" key={row.label}>
            <dt>
              <i
                className={`frec__dot${row.tone === "wait" ? " is-wait" : ""}`}
              />
              {row.label}
            </dt>
            <dd>{row.value}</dd>
          </div>
        ))}
      </dl>

      <div className="frec__foot" aria-hidden="true">
        <span className="frec__foot-label">{data.foot.label}</span>
        <span
          className={`frec__foot-value${data.foot.urgent ? " is-urgent" : ""}`}
        >
          <i />
          {data.foot.value}
        </span>
      </div>
    </div>
  );
}
