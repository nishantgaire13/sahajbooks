import Image from "next/image";

import { Icon, type IconName } from "@/components/icons";

/* -------------------------------------------------------------------------- */
/*  Data                                                                      */
/* -------------------------------------------------------------------------- */

const NAV: { icon: IconName; label: string; active?: boolean }[] = [
  { icon: "grid", label: "Overview" },
  { icon: "users", label: "Payroll" },
  { icon: "book", label: "Bookkeeping" },
  { icon: "vat", label: "VAT", active: true },
  { icon: "calendar", label: "Year-end" },
  { icon: "chart", label: "Reports" },
];

const KPIS = [
  {
    icon: "wallet" as IconName,
    label: "Cash at bank",
    value: "£128,430",
    meta: "+4.2% vs October",
    tone: "up" as const,
  },
  {
    icon: "vat" as IconName,
    label: "VAT due · Q4",
    value: "£8,660",
    meta: "22 Jan · on track",
    tone: "plain" as const,
  },
  {
    icon: "users" as IconName,
    label: "Net payroll",
    value: "£18,420",
    meta: "8 staff · RTI ready",
    tone: "plain" as const,
  },
];

const TX = [
  {
    name: "Stripe payout",
    sub: "Card sales · 18 Nov",
    tag: "Sales",
    amount: "+£8,240.00",
    status: "Matched",
    ok: true,
  },
  {
    name: "HMRC",
    sub: "VAT quarter 4",
    tag: "Tax",
    amount: "−£8,660.00",
    status: "Filed",
    ok: true,
  },
  {
    name: "Adobe Creative Cloud",
    sub: "Software · 16 Nov",
    tag: "Tools",
    amount: "−£58.80",
    status: "Receipt",
    ok: false,
  },
  {
    name: "Trainline",
    sub: "Client travel · 15 Nov",
    tag: "Travel",
    amount: "−£96.40",
    status: "Receipt",
    ok: false,
  },
];

const FEED = [
  {
    icon: "check" as IconName,
    title: "VAT return submitted",
    meta: "HMRC · 2 min ago",
  },
  {
    icon: "users" as IconName,
    title: "8 payslips delivered",
    meta: "November run · 18 min ago",
  },
  {
    icon: "spark" as IconName,
    title: "12 bank lines matched",
    meta: "Open Banking · 1 hr ago",
  },
];

const DONUT = [
  { label: "Materials", pct: 40, amount: "£7,640", color: "#2f7d4f" },
  { label: "Payroll", pct: 26, amount: "£4,966", color: "#7cc25b" },
  { label: "Software", pct: 20, amount: "£3,820", color: "#c9f0a4" },
  { label: "Travel", pct: 14, amount: "£2,674", color: "#10231a" },
];

/* -------------------------------------------------------------------------- */
/*  Pieces                                                                    */
/* -------------------------------------------------------------------------- */

function Donut() {
  const R = 34;
  const C = 2 * Math.PI * R;
  let offset = 0;

  return (
    <div className="hc__donut">
      <div className="hc__donut-chart">
        <svg viewBox="0 0 88 88" aria-hidden="true">
          <circle cx="44" cy="44" r={R} fill="none" stroke="#eef4e8" strokeWidth="12" />
          {DONUT.map((slice) => {
            const length = (slice.pct / 100) * C;
            const circle = (
              <circle
                key={slice.label}
                className="hc__donut-seg"
                cx="44"
                cy="44"
                r={R}
                fill="none"
                stroke={slice.color}
                strokeWidth="12"
                strokeDasharray={`${Math.max(length - 3, 1)} ${C}`}
                strokeDashoffset={-offset}
                transform="rotate(-90 44 44)"
              />
            );
            offset += length;
            return circle;
          })}
        </svg>
        <div className="hc__donut-mid">
          <b>£19.1k</b>
          <span>spend</span>
        </div>
      </div>
      <ul className="hc__donut-legend">
        {DONUT.map((slice) => (
          <li key={slice.label}>
            <i style={{ background: slice.color }} />
            <span>{slice.label}</span>
            <b>{slice.pct}%</b>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Cashflow() {
  return (
    <div className="hc__chart">
      <div className="hc__card-head">
        <div>
          <p className="hc__card-label">Cashflow</p>
          <div className="hc__card-value">
            <b>£94,240</b>
            <span className="hc__chip hc__chip--up">
              <Icon name="up" size={8} strokeWidth={2} />
              12.8%
            </span>
          </div>
        </div>
        <div className="hc__legend">
          <span>
            <i className="hc__legend-dot hc__legend-dot--in" />
            In
          </span>
          <span>
            <i className="hc__legend-dot hc__legend-dot--out" />
            Out
          </span>
          <span className="hc__seg">This quarter</span>
        </div>
      </div>

      <div className="hc__plot">
        <div className="hc__yaxis">
          <span>20k</span>
          <span>10k</span>
          <span>0</span>
        </div>
        <div className="hc__plot-area">
          <svg viewBox="0 0 600 200" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="hcFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2f7d4f" stopOpacity="0.26" />
                <stop offset="70%" stopColor="#2f7d4f" stopOpacity="0.05" />
                <stop offset="100%" stopColor="#2f7d4f" stopOpacity="0" />
              </linearGradient>
            </defs>
            <g className="hc__grid">
              <line x1="0" y1="14" x2="600" y2="14" />
              <line x1="0" y1="78" x2="600" y2="78" />
              <line x1="0" y1="142" x2="600" y2="142" />
              <line x1="0" y1="199" x2="600" y2="199" />
            </g>
            <path
              d="M0 139 C 28 132 58 120 86 116 C 114 112 143 124 171 128 C 200 132 228 104 257 94 C 286 84 314 100 343 107 C 372 114 400 80 429 71 C 458 62 486 78 514 84 C 543 90 571 60 600 52 L 600 200 L 0 200 Z"
              fill="url(#hcFill)"
              className="hc__area"
            />
            <path
              d="M0 158 C 40 150 60 144 86 148 C 114 152 145 138 171 140 C 200 142 230 128 257 130 C 286 132 314 118 343 122 C 372 126 400 108 429 112 C 458 116 486 104 514 106 C 543 108 571 96 600 98"
              fill="none"
              stroke="#9bb9a4"
              strokeWidth="2"
              strokeDasharray="5 5"
              vectorEffect="non-scaling-stroke"
              className="hc__line-ghost"
            />
            <path
              d="M0 139 C 28 132 58 120 86 116 C 114 112 143 124 171 128 C 200 132 228 104 257 94 C 286 84 314 100 343 107 C 372 114 400 80 429 71 C 458 62 486 78 514 84 C 543 90 571 60 600 52"
              fill="none"
              stroke="#2f7d4f"
              strokeWidth="2.4"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className="hc__line"
            />
          </svg>
          <span className="hc__dot hc__dot--now" aria-hidden="true" />
          <div className="hc__tip" aria-hidden="true">
            <span>Nov</span>
            <b>£12,840</b>
            <em>+18% vs Oct</em>
          </div>
          <div className="hc__xaxis" aria-hidden="true">
            <span>Apr</span>
            <span>May</span>
            <span>Jun</span>
            <span>Jul</span>
            <span>Aug</span>
            <span>Sep</span>
            <span>Oct</span>
            <span>Nov</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Console                                                                   */
/* -------------------------------------------------------------------------- */

export function HeroConsole() {
  return (
    <div
      className="hc"
      role="img"
      aria-label="Illustrative SahajBooks dashboard: a client workspace showing £128,430 cash at bank, £8,660 VAT due for Q4, an £18,420 payroll run for eight staff, a quarterly cashflow chart, spend by category and recent matched transactions."
    >
      <div className="hc__window">
        <aside className="hc__rail">
          <div className="hc__brand">
            <Image src="/sahajbooks-logo.svg" alt="" width={22} height={22} />
            <span>SahajBooks</span>
          </div>

          <div className="hc__workspace">
            <span className="hc__workspace-avatar">AS</span>
            <span className="hc__workspace-name">
              <b>Acme Studios</b>
              <em>Ltd · VAT registered</em>
            </span>
            <Icon name="down" size={9} strokeWidth={2} />
          </div>

          <nav className="hc__nav" aria-hidden="true">
            {NAV.map((item) => (
              <span
                key={item.label}
                className={`hc__nav-item${
                  item.active ? " hc__nav-item--active" : ""
                }${item.label === "Payroll" ? " hc__nav-item--pay" : ""}`}
              >
                <Icon name={item.icon} size={13} />
                {item.label}
                {item.label === "VAT" && <i className="hc__nav-dot" />}
              </span>
            ))}
          </nav>

          <div className="hc__promo">
            <span className="hc__promo-label">MTD ready</span>
            <p>Quarterly updates filed for you, automatically.</p>
            <span className="hc__promo-link">
              See the schedule <Icon name="arrow" size={9} strokeWidth={2} />
            </span>
          </div>

          <div className="hc__user">
            <span className="hc__avatar">NG</span>
            <span className="hc__user-name">
              <b>Nishant Gaire</b>
              <em>Finance lead</em>
            </span>
            <span className="hc__user-dot" />
          </div>
        </aside>

        <div className="hc__main">
          <header className="hc__bar">
            <div className="hc__crumb">
              <span>Clients</span>
              <em>/</em>
              <b>Acme Studios</b>
            </div>

            <div className="hc__search">
              <Icon name="search" size={12} />
              <span className="hc__search-ph">Search invoices, filings, staff…</span>
              <span className="hc__typed">VAT return</span>
              <span className="hc__caret" />
              <kbd>/</kbd>
            </div>

            <div className="hc__bar-actions">
              <span className="hc__icon-btn">
                <Icon name="help" size={13} />
              </span>
              <span className="hc__icon-btn hc__icon-btn--bell">
                <Icon name="bell" size={13} />
                <i />
              </span>
            </div>
          </header>

          <div className="hc__body">
            <div className="hc__head">
              <div>
                <h3>
                  Good morning, Nishant
                </h3>
                <p>Tuesday 18 November · November payroll runs Friday</p>
              </div>
              <div className="hc__head-actions">
                <span className="hc__btn hc__btn--ghost">
                  <Icon name="folder" size={11} />
                  Export
                </span>
                <span className="hc__btn hc__btn--primary hc__approve">
                  <Icon name="check" size={11} strokeWidth={2} />
                  Approve run
                </span>
              </div>
            </div>

            <div className="hc__kpis">
              {KPIS.map((kpi) => (
                <div className="hc__kpi" key={kpi.label}>
                  <div className="hc__kpi-top">
                    <span className="hc__kpi-icon">
                      <Icon name={kpi.icon} size={11} />
                    </span>
                    <span className="hc__card-label">{kpi.label}</span>
                  </div>
                  <b className="hc__kpi-value">{kpi.value}</b>
                  <span
                    className={`hc__kpi-meta${
                      kpi.tone === "up" ? " hc__kpi-meta--up" : ""
                    }`}
                  >
                    {kpi.tone === "up" && <Icon name="up" size={8} strokeWidth={2} />}
                    {kpi.meta}
                  </span>
                </div>
              ))}
            </div>

            <div className="hc__grid">
              <Cashflow />

              <div className="hc__side">
                <div className="hc__card hc__card--donut">
                  <div className="hc__card-head">
                    <p className="hc__card-label">Spend by category</p>
                    <span className="hc__card-more">•••</span>
                  </div>
                  <Donut />
                </div>

                <div className="hc__card hc__card--feed">
                  <div className="hc__card-head">
                    <p className="hc__card-label">Activity</p>
                    <span className="hc__card-more">Today</span>
                  </div>
                  <ul className="hc__feed">
                    {FEED.map((row) => (
                      <li key={row.title}>
                        <span className="hc__feed-icon">
                          <Icon name={row.icon} size={10} strokeWidth={1.8} />
                        </span>
                        <span className="hc__feed-text">
                          <b>{row.title}</b>
                          <em>{row.meta}</em>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="hc__table">
              <div className="hc__table-head">
                <p className="hc__card-label">Recent transactions</p>
                <span className="hc__table-link">
                  View all <Icon name="arrow" size={9} strokeWidth={2} />
                </span>
              </div>
              <div className="hc__table-grid hc__table-grid--head">
                <span>Merchant</span>
                <span>Category</span>
                <span className="hc__num">Amount</span>
                <span className="hc__right">Status</span>
              </div>
              {TX.map((row) => (
                <div className="hc__table-grid" key={row.name}>
                  <span className="hc__tx">
                    <i className="hc__tx-logo">{row.name.charAt(0)}</i>
                    <span>
                      <b>{row.name}</b>
                      <em>{row.sub}</em>
                    </span>
                  </span>
                  <span className="hc__tx-tag">{row.tag}</span>
                  <span
                    className={`hc__num${
                      row.amount.startsWith("+") ? " hc__num--in" : ""
                    }`}
                  >
                    {row.amount}
                  </span>
                  <span className="hc__right">
                    <i
                      className={`hc__pill${
                        row.ok ? " hc__pill--ok" : " hc__pill--soft"
                      }`}
                    >
                      {row.status}
                    </i>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ---- choreography ---------------------------------------------- */}
      <span className="hc__trail" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>

      <span className="hc__cursor" aria-hidden="true">
        <svg viewBox="0 0 16 21" width="16" height="21">
          <path
            d="M1.2 1.2 14 9.6l-5.4 1.2 3.2 6.5-2.7 1.3-3.2-6.5-3.7 3.7z"
            fill="#101611"
            stroke="#ffffff"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      </span>

      {/* A pixel burst rather than a ring: three clicks, three brief squares
          of colour that scatter and fade. Pure CSS, same 26s clock. */}
      <span className="hc__burst hc__burst--nav" aria-hidden="true" />
      <span className="hc__burst hc__burst--search" aria-hidden="true" />
      <span className="hc__burst hc__burst--approve" aria-hidden="true" />

      <div className="hc__toast" aria-hidden="true">
        <span className="hc__toast-icon">
          <Icon name="check" size={12} strokeWidth={2.4} />
        </span>
        <span className="hc__toast-text">
          <b>Payroll approved</b>
          <em>RTI submitted · 8 payslips sent</em>
        </span>
      </div>
    </div>
  );
}
