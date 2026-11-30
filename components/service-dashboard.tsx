import Image from "next/image";

import { Icon, type IconName } from "@/components/icons";

/* -------------------------------------------------------------------------- */
/*  Types                                                                     */
/* -------------------------------------------------------------------------- */

type NavKey =
  | "dashboard"
  | "bookkeeping"
  | "payroll"
  | "vat"
  | "yearend"
  | "reports"
  | "inbox";

type Kpi = {
  icon: IconName;
  label: string;
  value: string;
  delta: string;
  trend?: "up" | "down";
};

type Row = {
  name: string;
  sub: string;
  date: string;
  amount: string;
  status: string;
  tone?: "ok" | "warn" | "muted";
};

type Slice = { label: string; pct: number; amount: string; color: string };

type Month = { label: string; up: number; down: number };

type Dashboard = {
  alt: string;
  active: NavKey;
  page: string;
  meta: string;
  balance: { label: string; value: string; meta: [string, string][] };
  kpis: Kpi[];
  actions: { icon: IconName; label: string }[];
  chart: {
    title: string;
    total: string;
    meta: string;
    months: Month[];
    axis: string[];
    tip: { label: string; income: string; expense: string };
  };
  table: { title: string; meta: string; rows: Row[] };
  donut: { title: string; total: string; slices: Slice[] };
  activity: { initials: string; who: string; what: string; when: string }[];
};

const NAV: { key: NavKey; icon: IconName; label: string }[] = [
  { key: "dashboard", icon: "grid", label: "Dashboard" },
  { key: "bookkeeping", icon: "book", label: "Bookkeeping" },
  { key: "payroll", icon: "users", label: "Payroll" },
  { key: "vat", icon: "vat", label: "VAT" },
  { key: "yearend", icon: "calendar", label: "Year end" },
  { key: "reports", icon: "chart", label: "Reports" },
];

const SLICE_COLORS = ["#0f3d2a", "#c9f0a4", "#6fbf8e", "#dfe6dc"];

/* -------------------------------------------------------------------------- */
/*  Dashboard shell                                                           */
/* -------------------------------------------------------------------------- */

function DashboardFrame({ data }: { data: Dashboard }) {
  return (
    <div className="dash" role="img" aria-label={data.alt}>
      <div className="dash__frame">
        <aside className="dash__rail">
          <div className="dash__brand">
            <Image
              src="/sahajbooks-logo.svg"
              alt=""
              width={15}
              height={15}
            />
            <span className="dash__brand-name">SahajBooks</span>
          </div>

          <nav className="dash__nav">
            {NAV.map((item) => (
              <span
                key={item.key}
                className={`dash__nav-item ${item.key === data.active ? "is-active" : ""}`}
              >
                <Icon name={item.icon} size={13} />
                <span className="dash__nav-label">{item.label}</span>
              </span>
            ))}
          </nav>

          <span className="dash__nav-item dash__nav-item--inbox">
            <Icon name="mail" size={13} />
            <span className="dash__nav-label">Inbox</span>
            <span className="dash__badge">3</span>
          </span>

          <div className="dash__promo">
            <span className="dash__promo-dot" aria-hidden="true" />
            <p className="dash__promo-title">ACCA review</p>
            <p className="dash__promo-body">Every return is checked before it is filed.</p>
            <span className="dash__promo-cta">
              Meet the team <Icon name="arrow" size={9} />
            </span>
          </div>
        </aside>

        <div className="dash__app">
          <header className="dash__top">
            <div className="dash__top-title">
              <h4>{data.page}</h4>
              <p>{data.meta}</p>
            </div>

            <div className="dash__top-right">
              <span className="dash__search">
                <Icon name="search" size={11} />
                <span>Search</span>
              </span>
              <span className="dash__icon-btn">
                <Icon name="help" size={12} />
              </span>
              <span className="dash__icon-btn">
                <Icon name="bell" size={12} />
                <span className="dash__dot" aria-hidden="true" />
              </span>
              <span className="dash__user">
                <span className="dash__avatar">NG</span>
                <span className="dash__user-name">Nishant Gaire</span>
              </span>
            </div>
          </header>

          <div className="dash__grid">
            <section className="dash__main">
              <div className="dash__kpis">
                <div className="dash__balance">
                  <Icon name="wallet" size={13} className="dash__balance-icon" />
                  <p className="dash__balance-label">{data.balance.label}</p>
                  <p className="dash__balance-value">{data.balance.value}</p>
                  <div className="dash__balance-meta">
                    {data.balance.meta.map(([label, value]) => (
                      <span key={label}>
                        <em>{label}</em>
                        {value}
                      </span>
                    ))}
                  </div>
                </div>

                {data.kpis.slice(0, 3).map((kpi) => (
                  <div className="dash__kpi" key={kpi.label}>
                    <div className="dash__kpi-top">
                      <span className="dash__kpi-icon">
                        <Icon name={kpi.icon} size={11} />
                      </span>
                      <span className={`dash__delta ${kpi.trend === "down" ? "is-down" : ""}`}>
                        <Icon name={kpi.trend === "down" ? "down" : "up"} size={7} />
                        {kpi.delta}
                      </span>
                    </div>
                    <p className="dash__kpi-value">{kpi.value}</p>
                    <p className="dash__kpi-label">{kpi.label}</p>
                  </div>
                ))}
              </div>

              <div className="dash__actions">
                {data.actions.map((action, index) => (
                  <div className={`dash__action ${index === 0 ? "is-primary" : ""}`} key={action.label}>
                    <Icon name={action.icon} size={11} />
                    <span>{action.label}</span>
                  </div>
                ))}
              </div>

              <div className="dash__card dash__chart">
                <div className="dash__card-head">
                  <div>
                    <p className="dash__card-title">{data.chart.title}</p>
                    <p className="dash__card-total">
                      {data.chart.total}
                      <span>{data.chart.meta}</span>
                    </p>
                  </div>
                  <span className="dash__select">
                    This year <Icon name="down" size={7} />
                  </span>
                </div>

                <div className="dash__legend">
                  <span>
                    <i className="dash__key dash__key--in" /> Income
                  </span>
                  <span>
                    <i className="dash__key dash__key--out" /> Expense
                  </span>
                </div>

                <div className="dash__chart-body">
                  <div className="dash__yaxis" aria-hidden="true">
                    <span>8k</span>
                    <span>4k</span>
                    <span>0</span>
                    <span>−4k</span>
                    <span>−8k</span>
                  </div>

                  <div className="dash__plot">
                    <span className="dash__zero" aria-hidden="true" />

                    <div className="dash__tip">
                      <p className="dash__tip-month">{data.chart.tip.label}</p>
                      <p>
                        <i className="dash__key dash__key--in" /> Income
                        <b>{data.chart.tip.income}</b>
                      </p>
                      <p>
                        <i className="dash__key dash__key--out" /> Expense
                        <b>{data.chart.tip.expense}</b>
                      </p>
                    </div>

                    <div className="dash__bars">
                      {data.chart.months.map((month, index) => (
                        <span
                          className={`dash__col ${index === 5 ? "is-tipped" : ""}`}
                          key={month.label}
                        >
                          <span className="dash__half dash__half--up">
                            <i style={{ height: `${Math.min(month.up * 1.22, 100)}%` }} />
                          </span>
                          <span className="dash__half dash__half--down">
                            <i style={{ height: `${Math.min(month.down * 1.18, 100)}%` }} />
                          </span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="dash__xaxis" aria-hidden="true">
                  {data.chart.months.map((month) => (
                    <span key={month.label}>{month.label}</span>
                  ))}
                </div>
              </div>

              <div className="dash__card dash__table-card">
                <div className="dash__card-head">
                  <p className="dash__card-title">{data.table.title}</p>
                  <span className="dash__card-link">View all</span>
                </div>

                <table className="dash__table">
                  <thead>
                    <tr>
                      <th scope="col">Name</th>
                      <th scope="col" className="dash__col-date">
                        Date
                      </th>
                      <th scope="col">Amount</th>
                      <th scope="col">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.table.rows.map((row) => (
                      <tr key={`${row.name}-${row.date}`}>
                        <td>
                          <span className="dash__row-name">{row.name}</span>
                          <span className="dash__row-sub">{row.sub}</span>
                        </td>
                        <td className="dash__col-date dash__row-date">{row.date}</td>
                        <td className="dash__row-amount">{row.amount}</td>
                        <td>
                          <span className={`dash__pill dash__pill--${row.tone ?? "ok"}`}>
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <aside className="dash__aside">
              <div className="dash__card dash__stat">
                <div className="dash__card-head">
                  <p className="dash__card-title">{data.donut.title}</p>
                  <span className="dash__select dash__select--bare">
                    This year <Icon name="down" size={7} />
                  </span>
                </div>

                <Donut data={data.donut} />

                <ul className="dash__slices">
                  {data.donut.slices.map((slice) => (
                    <li key={slice.label}>
                      <i style={{ background: slice.color }} aria-hidden="true" />
                      <span className="dash__slice-label">
                        <b>{slice.pct}%</b> {slice.label}
                      </span>
                      <span className="dash__slice-amount">{slice.amount}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="dash__card dash__activity">
                <div className="dash__card-head">
                  <p className="dash__card-title">Recent activity</p>
                  <span className="dash__card-link">All</span>
                </div>

                <ul className="dash__feed">
                  {data.activity.map((item) => (
                    <li key={`${item.who}-${item.when}`}>
                      <span className="dash__feed-avatar">{item.initials}</span>
                      <span className="dash__feed-text">
                        <b>{item.who}</b> {item.what}
                        <em>{item.when}</em>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}

function Donut({ data }: { data: Dashboard["donut"] }) {
  const R = 31;
  const C = 2 * Math.PI * R;
  const totalPct = data.slices.reduce((sum, slice) => sum + slice.pct, 0) || 100;
  let offset = 0;

  return (
    <div className="dash__donut">
      <svg viewBox="0 0 90 90" aria-hidden="true">
        <circle cx="45" cy="45" r={R} fill="none" stroke="#f0f4ec" strokeWidth="11" />
        {data.slices.map((slice) => {
          const length = (slice.pct / totalPct) * C;
          const dash = Math.max(length - 2.5, 0.5);
          const circle = (
            <circle
              key={slice.label}
              cx="45"
              cy="45"
              r={R}
              fill="none"
              stroke={slice.color}
              strokeWidth="11"
              strokeDasharray={`${dash} ${C - dash}`}
              strokeDashoffset={-offset}
              transform="rotate(-90 45 45)"
            />
          );
          offset += length;
          return circle;
        })}
      </svg>
      <div className="dash__donut-center">
        <span>Total</span>
        <b>{data.total}</b>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Per-service content                                                       */
/* -------------------------------------------------------------------------- */

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function series(values: [number, number][]): Month[] {
  return months.map((label, index) => ({
    label,
    up: values[index][0],
    down: values[index][1],
  }));
}

const payroll: Dashboard = {
  alt: "Illustrative SahajBooks payroll dashboard: net pay of £13,479 for eight employees, RTI accepted, payroll split and recent payslips.",
  active: "payroll",
  page: "Payroll",
  meta: "November 2024 · 8 employees",
  balance: {
    label: "Net pay this month",
    value: "£13,479.00",
    meta: [
      ["Pay date", "28 Nov"],
      ["Gross", "£18,400"],
    ],
  },
  kpis: [
    { icon: "users", label: "Employees paid", value: "8", delta: "+1", trend: "up" },
    { icon: "check", label: "RTI status", value: "Accepted", delta: "09:12", trend: "up" },
    { icon: "folder", label: "Payslips sent", value: "8", delta: "100%", trend: "up" },
  ],
  actions: [
    { icon: "plus", label: "Run payroll" },
    { icon: "users", label: "Add employee" },
    { icon: "receipt", label: "File RTI" },
    { icon: "folder", label: "Payslips" },
  ],
  chart: {
    title: "Payroll cost",
    total: "£216,400",
    meta: " this year",
    months: series([
      [42, 18], [46, 20], [44, 19], [52, 21], [49, 20], [57, 23],
      [54, 21], [61, 24], [58, 23], [64, 25], [67, 26], [72, 28],
    ]),
    axis: ["0", "4k", "8k"],
    tip: { label: "June 2024", income: "£15,800", expense: "£6,400" },
  },
  table: {
    title: "Recent payslips",
    meta: "November",
    rows: [
      { name: "James Wilson", sub: "Director", date: "28 Nov", amount: "£3,105", status: "Paid", tone: "ok" },
      { name: "Sarah Mills", sub: "Manager", date: "28 Nov", amount: "£2,864", status: "Paid", tone: "ok" },
      { name: "Ryan Clarke", sub: "Developer", date: "28 Nov", amount: "£2,453", status: "Paid", tone: "ok" },
      { name: "Nisha Shah", sub: "Designer", date: "28 Nov", amount: "£2,054", status: "Paid", tone: "ok" },
    ],
  },
  donut: {
    title: "Payroll split",
    total: "£18.4k",
    slices: [
      { label: "Net pay", pct: 73, amount: "£13,479", color: SLICE_COLORS[0] },
      { label: "PAYE tax", pct: 15, amount: "£2,760", color: SLICE_COLORS[1] },
      { label: "Employee NI", pct: 5, amount: "£920", color: SLICE_COLORS[2] },
      { label: "Employer NI", pct: 7, amount: "£1,241", color: SLICE_COLORS[3] },
    ],
  },
  activity: [
    { initials: "RT", who: "RTI", what: "accepted by HMRC for November", when: "09:12" },
    { initials: "NS", who: "Nisha", what: "downloaded her payslip", when: "09:20" },
    { initials: "SW", who: "Sarah", what: "confirmed the pay run", when: "Yesterday" },
  ],
};

const vat: Dashboard = {
  alt: "Illustrative SahajBooks bookkeeping dashboard: net VAT payable of £8,660 for Q4, sales, purchases, spend by category and recent transactions.",
  active: "vat",
  page: "Bookkeeping",
  meta: "Q4 2025–26 · VAT filed",
  balance: {
    label: "Net VAT payable",
    value: "£8,660.00",
    meta: [
      ["Due", "7 Feb"],
      ["Period", "Q4"],
    ],
  },
  kpis: [
    { icon: "up", label: "Total sales", value: "£62,400", delta: "+12.4%", trend: "up" },
    { icon: "down", label: "Total purchases", value: "£19,100", delta: "−3.1%", trend: "down" },
    { icon: "receipt", label: "Output tax", value: "£12,480", delta: "Box 1", trend: "up" },
  ],
  actions: [
    { icon: "plus", label: "Add receipt" },
    { icon: "check", label: "Reconcile" },
    { icon: "receipt", label: "File VAT" },
    { icon: "chart", label: "Reports" },
  ],
  chart: {
    title: "Cashflow",
    total: "£562,231",
    meta: " this year",
    months: series([
      [38, 22], [44, 26], [41, 24], [56, 30], [52, 28], [61, 33],
      [58, 31], [67, 36], [63, 34], [72, 39], [69, 37], [78, 42],
    ]),
    axis: ["0", "4k", "8k"],
    tip: { label: "June 2025", income: "£61,000", expense: "£33,000" },
  },
  table: {
    title: "Recent transactions",
    meta: "January",
    rows: [
      { name: "Electricity Bill", sub: "Utilities", date: "12 Jan", amount: "£245.81", status: "Filed", tone: "ok" },
      { name: "Adobe Creative Cloud", sub: "Software", date: "10 Jan", amount: "£54.99", status: "Filed", tone: "ok" },
      { name: "Studio rent", sub: "Premises", date: "06 Jan", amount: "£1,450.00", status: "Review", tone: "warn" },
      { name: "Trainline", sub: "Travel", date: "04 Jan", amount: "£86.40", status: "Filed", tone: "ok" },
    ],
  },
  donut: {
    title: "Spend by category",
    total: "£19.1k",
    slices: [
      { label: "Materials", pct: 40, amount: "£7,640", color: SLICE_COLORS[0] },
      { label: "Software", pct: 24, amount: "£4,584", color: SLICE_COLORS[1] },
      { label: "Travel", pct: 20, amount: "£3,820", color: SLICE_COLORS[2] },
      { label: "Utilities", pct: 16, amount: "£3,056", color: SLICE_COLORS[3] },
    ],
  },
  activity: [
    { initials: "BF", who: "Bank feed", what: "reconciled 42 transactions", when: "2 min" },
    { initials: "AC", who: "ACCA team", what: "coded 148 invoices", when: "6 min" },
    { initials: "HM", who: "HMRC", what: "accepted the Q4 return", when: "09:41" },
  ],
};

const ct: Dashboard = {
  alt: "Illustrative SahajBooks corporation tax dashboard: £12,400 due for 2023–24, taxable profit of £62,000 and the filing schedule.",
  active: "yearend",
  page: "Corporation tax",
  meta: "FY 2023–24 · CT600 filed",
  balance: {
    label: "Corporation tax due",
    value: "£12,400.00",
    meta: [
      ["Due", "1 Jul"],
      ["Profit", "£62,000"],
    ],
  },
  kpis: [
    { icon: "chart", label: "Taxable profit", value: "£62,000", delta: "+8.2%", trend: "up" },
    { icon: "vat", label: "Rate applied", value: "19/25%", delta: "Marginal", trend: "up" },
    { icon: "folder", label: "AIA claimed", value: "£24,000", delta: "Max", trend: "up" },
  ],
  actions: [
    { icon: "plus", label: "Add asset" },
    { icon: "receipt", label: "File CT600" },
    { icon: "folder", label: "Accounts" },
    { icon: "chart", label: "Forecast" },
  ],
  chart: {
    title: "Profit by month",
    total: "£62,000",
    meta: " this year",
    months: series([
      [34, 18], [38, 20], [36, 19], [44, 23], [41, 22], [48, 25],
      [46, 24], [52, 27], [50, 26], [57, 29], [55, 28], [62, 31],
    ]),
    axis: ["0", "4k", "8k"],
    tip: { label: "Q3 2023", income: "£48,000", expense: "£25,000" },
  },
  table: {
    title: "Filing schedule",
    meta: "FY 2023–24",
    rows: [
      { name: "Statutory accounts", sub: "Companies House", date: "12 Jun", amount: "—", status: "Filed", tone: "ok" },
      { name: "CT600 return", sub: "HMRC", date: "12 Jun", amount: "—", status: "Filed", tone: "ok" },
      { name: "Corporation tax", sub: "Payment deadline", date: "01 Jul", amount: "£12,400", status: "Due", tone: "warn" },
      { name: "Confirmation statement", sub: "Companies House", date: "14 Sep", amount: "Scheduled", status: "Next", tone: "muted" },
    ],
  },
  donut: {
    title: "Profit split",
    total: "£62k",
    slices: [
      { label: "Taxable profit", pct: 52, amount: "£32,240", color: SLICE_COLORS[0] },
      { label: "Allowances", pct: 24, amount: "£14,880", color: SLICE_COLORS[1] },
      { label: "Disallowed", pct: 14, amount: "£8,680", color: SLICE_COLORS[2] },
      { label: "Loss carried", pct: 10, amount: "£6,200", color: SLICE_COLORS[3] },
    ],
  },
  activity: [
    { initials: "AC", who: "ACCA team", what: "prepared the CT600", when: "12 Jun" },
    { initials: "CH", who: "Companies House", what: "accepted the accounts", when: "12 Jun" },
    { initials: "HM", who: "HMRC", what: "issued the tax calculation", when: "13 Jun" },
  ],
};

const accounts: Dashboard = {
  alt: "Illustrative SahajBooks year-end dashboard: net profit of £48,200 on £284,000 turnover, with revenue and cost breakdowns.",
  active: "yearend",
  page: "Year end",
  meta: "Year ended 31 March 2024",
  balance: {
    label: "Net profit",
    value: "£48,200.00",
    meta: [
      ["Margin", "17.0%"],
      ["Turnover", "£284,000"],
    ],
  },
  kpis: [
    { icon: "up", label: "Turnover", value: "£284,000", delta: "+14.6%", trend: "up" },
    { icon: "chart", label: "Gross profit", value: "£112,000", delta: "39.4%", trend: "up" },
    { icon: "down", label: "Admin costs", value: "£63,800", delta: "−2.4%", trend: "down" },
  ],
  actions: [
    { icon: "folder", label: "Open pack" },
    { icon: "receipt", label: "View P&L" },
    { icon: "check", label: "Sign off" },
    { icon: "chart", label: "Compare" },
  ],
  chart: {
    title: "Revenue",
    total: "£284,000",
    meta: " year to date",
    months: series([
      [36, 20], [42, 23], [39, 22], [48, 26], [45, 25], [54, 29],
      [51, 28], [58, 31], [55, 30], [63, 34], [60, 33], [68, 37],
    ]),
    axis: ["0", "4k", "8k"],
    tip: { label: "October 2023", income: "£63,000", expense: "£34,000" },
  },
  table: {
    title: "Profit and loss",
    meta: "12 months",
    rows: [
      { name: "Turnover", sub: "Sales", date: "FY 24", amount: "£284,000", status: "Closed", tone: "ok" },
      { name: "Cost of sales", sub: "Direct costs", date: "FY 24", amount: "£172,000", status: "Closed", tone: "ok" },
      { name: "Gross profit", sub: "39.4% margin", date: "FY 24", amount: "£112,000", status: "Check", tone: "warn" },
      { name: "Net profit", sub: "17.0% margin", date: "FY 24", amount: "£48,200", status: "Filed", tone: "ok" },
    ],
  },
  donut: {
    title: "Cost of sales",
    total: "£172k",
    slices: [
      { label: "Materials", pct: 46, amount: "£79,120", color: SLICE_COLORS[0] },
      { label: "Subcontractors", pct: 28, amount: "£48,160", color: SLICE_COLORS[1] },
      { label: "Freight", pct: 16, amount: "£27,520", color: SLICE_COLORS[2] },
      { label: "Other", pct: 10, amount: "£17,200", color: SLICE_COLORS[3] },
    ],
  },
  activity: [
    { initials: "AC", who: "ACCA team", what: "prepared the statutory accounts", when: "6 weeks" },
    { initials: "CH", who: "Companies House", what: "accepted the filing", when: "12 Sep" },
    { initials: "JW", who: "James", what: "signed the director's report", when: "10 Sep" },
  ],
};

const sa: Dashboard = {
  alt: "Illustrative SahajBooks self assessment dashboard: £9,240 balancing payment for 2023–24, income sources and the payment schedule.",
  active: "dashboard",
  page: "Self assessment",
  meta: "2023–24 · SA100 submitted",
  balance: {
    label: "Balancing payment",
    value: "£9,240.00",
    meta: [
      ["Due", "31 Jan"],
      ["UTR", "4117 2290"],
    ],
  },
  kpis: [
    { icon: "up", label: "Salary", value: "£34,800", delta: "P60", trend: "up" },
    { icon: "chart", label: "Dividends", value: "£18,000", delta: "+6.1%", trend: "up" },
    { icon: "receipt", label: "Expenses", value: "£6,340", delta: "Claimed", trend: "up" },
  ],
  actions: [
    { icon: "plus", label: "Add income" },
    { icon: "receipt", label: "Review SA100" },
    { icon: "check", label: "Submit" },
    { icon: "chart", label: "Payments" },
  ],
  chart: {
    title: "Income by source",
    total: "£60,000",
    meta: " this year",
    months: series([
      [22, 8], [26, 9], [24, 9], [32, 11], [30, 10], [38, 13],
      [36, 12], [44, 15], [42, 14], [50, 17], [48, 16], [56, 19],
    ]),
    axis: ["0", "4k", "8k"],
    tip: { label: "September 2024", income: "£44,000", expense: "£15,000" },
  },
  table: {
    title: "Payment schedule",
    meta: "2024–25",
    rows: [
      { name: "Balancing payment", sub: "31 Jan 2025", date: "Jan", amount: "£4,640", status: "Due", tone: "warn" },
      { name: "First payment on account", sub: "31 Jan 2025", date: "Jan", amount: "£4,600", status: "Due", tone: "warn" },
      { name: "Second payment on account", sub: "31 Jul 2025", date: "Jul", amount: "£4,600", status: "Next", tone: "muted" },
      { name: "SA100 submission", sub: "12 Jan 2025", date: "Jan", amount: "—", status: "Filed", tone: "ok" },
    ],
  },
  donut: {
    title: "Income split",
    total: "£60k",
    slices: [
      { label: "Salary", pct: 58, amount: "£34,800", color: SLICE_COLORS[0] },
      { label: "Dividends", pct: 30, amount: "£18,000", color: SLICE_COLORS[1] },
      { label: "Savings", pct: 5, amount: "£3,000", color: SLICE_COLORS[2] },
      { label: "Other", pct: 7, amount: "£4,200", color: SLICE_COLORS[3] },
    ],
  },
  activity: [
    { initials: "AC", who: "ACCA team", what: "submitted the SA100", when: "12 Jan" },
    { initials: "HM", who: "HMRC", what: "accepted the return", when: "12 Jan" },
    { initials: "NG", who: "Nishant", what: "scheduled the payment", when: "14 Jan" },
  ],
};

const cis: Dashboard = {
  alt: "Illustrative SahajBooks CIS dashboard: £4,840 in deductions due, twelve verified subcontractors and the subcontractor ledger.",
  active: "payroll",
  page: "CIS",
  meta: "November 2024 · 12 subcontractors",
  balance: {
    label: "Deductions due to HMRC",
    value: "£4,840.00",
    meta: [
      ["Due", "19 Nov"],
      ["Gross", "£24,200"],
    ],
  },
  kpis: [
    { icon: "users", label: "Subcontractors", value: "12", delta: "Verified", trend: "up" },
    { icon: "up", label: "Gross paid", value: "£24,200", delta: "+4.2%", trend: "up" },
    { icon: "folder", label: "Materials", value: "£3,100", delta: "Excluded", trend: "up" },
  ],
  actions: [
    { icon: "plus", label: "Add payment" },
    { icon: "check", label: "Verify" },
    { icon: "receipt", label: "File CIS" },
    { icon: "folder", label: "Statements" },
  ],
  chart: {
    title: "Gross paid",
    total: "£284,200",
    meta: " this year",
    months: series([
      [30, 12], [34, 14], [32, 13], [40, 16], [38, 15], [46, 19],
      [44, 18], [52, 21], [49, 20], [57, 23], [54, 22], [62, 25],
    ]),
    axis: ["0", "4k", "8k"],
    tip: { label: "July 2024", income: "£44,000", expense: "£18,000" },
  },
  table: {
    title: "Subcontractor ledger",
    meta: "November",
    rows: [
      { name: "A. Khan Groundworks", sub: "CIS verified · 20%", date: "12 Nov", amount: "£7,520", status: "Paid", tone: "ok" },
      { name: "B. Ellis Electrical", sub: "CIS verified · 20%", date: "12 Nov", amount: "£5,760", status: "Paid", tone: "ok" },
      { name: "C. Ward Joinery", sub: "Net of materials", date: "14 Nov", amount: "£5,440", status: "Paid", tone: "ok" },
      { name: "D. Moss Roofing", sub: "Verification due", date: "16 Nov", amount: "£3,900", status: "Hold", tone: "warn" },
    ],
  },
  donut: {
    title: "Deductions",
    total: "£4.8k",
    slices: [
      { label: "Verified", pct: 62, amount: "£3,001", color: SLICE_COLORS[0] },
      { label: "Unverified", pct: 18, amount: "£871", color: SLICE_COLORS[1] },
      { label: "Materials", pct: 12, amount: "£581", color: SLICE_COLORS[2] },
      { label: "Other", pct: 8, amount: "£387", color: SLICE_COLORS[3] },
    ],
  },
  activity: [
    { initials: "AC", who: "ACCA team", what: "verified 12 subcontractors", when: "19 Nov" },
    { initials: "HM", who: "HMRC", what: "accepted the CIS return", when: "19 Nov" },
    { initials: "AK", who: "A. Khan", what: "received his statement", when: "20 Nov" },
  ],
};

const management: Dashboard = {
  alt: "Illustrative SahajBooks management accounts dashboard: net profit of £48,200 for Q3, revenue, gross profit and cash at bank.",
  active: "reports",
  page: "Reports",
  meta: "Q3 2024 · management pack",
  balance: {
    label: "Net profit this quarter",
    value: "£48,200.00",
    meta: [
      ["Margin", "32.5%"],
      ["Cash", "£61,200"],
    ],
  },
  kpis: [
    { icon: "up", label: "Revenue", value: "£148,400", delta: "+9.8%", trend: "up" },
    { icon: "chart", label: "Gross profit", value: "£72,600", delta: "48.9%", trend: "up" },
    { icon: "wallet", label: "Operating costs", value: "£24,400", delta: "−1.6%", trend: "down" },
  ],
  actions: [
    { icon: "folder", label: "Open pack" },
    { icon: "chart", label: "Budget" },
    { icon: "receipt", label: "Commentary" },
    { icon: "check", label: "Share" },
  ],
  chart: {
    title: "Revenue by month",
    total: "£148,400",
    meta: " last 12 months",
    months: series([
      [34, 16], [38, 18], [36, 17], [44, 21], [41, 20], [48, 23],
      [46, 22], [52, 25], [50, 24], [56, 27], [54, 26], [60, 29],
    ]),
    axis: ["0", "4k", "8k"],
    tip: { label: "September 2024", income: "£48,000", expense: "£23,000" },
  },
  table: {
    title: "Recent transactions",
    meta: "September",
    rows: [
      { name: "Whitfield Electrical", sub: "Invoice 4021", date: "24 Sep", amount: "£12,400", status: "Paid", tone: "ok" },
      { name: "Northline Builders", sub: "Invoice 4022", date: "21 Sep", amount: "£8,950", status: "Paid", tone: "ok" },
      { name: "Studio rent", sub: "Premises", date: "06 Sep", amount: "£1,450", status: "Paid", tone: "ok" },
      { name: "HMRC VAT", sub: "Q2 return", date: "07 Sep", amount: "£8,660", status: "Paid", tone: "ok" },
    ],
  },
  donut: {
    title: "Revenue by client",
    total: "£148k",
    slices: [
      { label: "Whitfield", pct: 38, amount: "£56,392", color: SLICE_COLORS[0] },
      { label: "Northline", pct: 27, amount: "£40,068", color: SLICE_COLORS[1] },
      { label: "Harbour & Co", pct: 20, amount: "£29,680", color: SLICE_COLORS[2] },
      { label: "Others", pct: 15, amount: "£22,260", color: SLICE_COLORS[3] },
    ],
  },
  activity: [
    { initials: "AC", who: "ACCA team", what: "delivered the Q3 pack", when: "14 Oct" },
    { initials: "JW", who: "James", what: "reviewed the forecast", when: "15 Oct" },
    { initials: "AC", who: "ACCA team", what: "scheduled the board call", when: "16 Oct" },
  ],
};

const dashboards: Record<string, Dashboard> = {
  payroll,
  vat,
  ct600: ct,
  accounts,
  sa100: sa,
  cis,
  management,
};

export function ServiceDashboard({ kind }: { kind: string }) {
  const data = dashboards[kind] ?? vat;
  return <DashboardFrame data={data} />;
}
