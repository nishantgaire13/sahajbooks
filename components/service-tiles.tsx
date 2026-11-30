import Link from "next/link";

import { Icon } from "@/components/icons";
import { services, type Service, type VisualKind } from "@/lib/content";

/* -------------------------------------------------------------------------- */
/*  Per-service preview data                                                  */
/* -------------------------------------------------------------------------- */

type Tone = "ok" | "wait" | "idle";

type Tile = {
  window: string;
  status: string;
  tone: Tone;
  cadence: string;
  primary: { label: string; value: string; meta: string };
  secondary: { label: string; value: string; delta: string };
  bars: number[];
  rows: Array<{ name: string; amount: string; tone: Tone }>;
};

/* Keyed by visual kind so TypeScript catches a missing service preview. */
const TILES: Record<VisualKind, Tile> = {
  payroll: {
    window: "payroll / jul",
    cadence: "per month",
    status: "Filed",
    tone: "ok",
    primary: { label: "Net pay", value: "£13,479", meta: "12 employees · 28 Jul" },
    secondary: { label: "PAYE & NI", value: "£4,402", delta: "+2.4%" },
    bars: [42, 54, 47, 62, 56, 70, 64, 78, 72, 91],
    rows: [
      { name: "RTI to HMRC", amount: "On time", tone: "ok" },
      { name: "Pension", amount: "£642", tone: "ok" },
    ],
  },
  vat: {
    window: "vat / q3",
    cadence: "per month",
    status: "Filed",
    tone: "ok",
    primary: { label: "VAT due", value: "£8,660", meta: "MTD · quarter ended 30 Jun" },
    secondary: { label: "Output VAT", value: "£14,220", delta: "+6.1%" },
    bars: [38, 52, 61, 49, 66, 58, 72, 69, 84, 88],
    rows: [
      { name: "Input VAT", amount: "£5,560", tone: "ok" },
      { name: "Payment", amount: "7 Aug", tone: "wait" },
    ],
  },
  ct600: {
    window: "ct600 / fy25",
    cadence: "per year",
    status: "Draft",
    tone: "idle",
    primary: { label: "CT liability", value: "£12,400", meta: "FY2025 · 19% rate" },
    secondary: { label: "Taxable profit", value: "£62,000", delta: "+11.2%" },
    bars: [34, 41, 39, 50, 57, 54, 63, 60, 71, 78],
    rows: [
      { name: "Capital allowances", amount: "£8,000", tone: "ok" },
      { name: "Payment due", amount: "1 Apr", tone: "wait" },
    ],
  },
  accounts: {
    window: "accounts / fy25",
    cadence: "per year",
    status: "Signed",
    tone: "ok",
    primary: { label: "Turnover", value: "£284,000", meta: "FRS 105 · year ended 31 Mar" },
    secondary: { label: "Net assets", value: "£96,400", delta: "+8.6%" },
    bars: [46, 49, 58, 55, 67, 63, 71, 76, 82, 86],
    rows: [
      { name: "Gross profit", amount: "£148,200", tone: "ok" },
      { name: "Companies House", amount: "12 Sep", tone: "ok" },
    ],
  },
  sa100: {
    window: "sa100 / 2025",
    cadence: "per return",
    status: "Filed",
    tone: "ok",
    primary: { label: "Tax due", value: "£9,240", meta: "Personal return · 2024/25" },
    secondary: { label: "Total income", value: "£60,600", delta: "+4.8%" },
    bars: [44, 47, 52, 50, 59, 56, 64, 61, 70, 74],
    rows: [
      { name: "Employment", amount: "£48,000", tone: "ok" },
      { name: "Rental income", amount: "£12,600", tone: "ok" },
    ],
  },
  cis: {
    window: "cis / aug",
    cadence: "per month",
    status: "Due",
    tone: "wait",
    primary: { label: "Deductions", value: "£4,840", meta: "August · 18 subcontractors" },
    secondary: { label: "Verified", value: "18 / 18", delta: "100%" },
    bars: [36, 44, 40, 53, 48, 61, 57, 66, 62, 69],
    rows: [
      { name: "Gross status", amount: "4 subs", tone: "ok" },
      { name: "Return due", amount: "19 Aug", tone: "wait" },
    ],
  },
  management: {
    window: "reports / q2",
    cadence: "per quarter",
    status: "Ready",
    tone: "ok",
    primary: { label: "Revenue", value: "£48,200", meta: "Q2 2026 · management pack" },
    secondary: { label: "Gross margin", value: "62.4%", delta: "+3.1%" },
    bars: [40, 46, 44, 55, 51, 60, 58, 67, 64, 73],
    rows: [
      { name: "Cash at bank", amount: "£31,800", tone: "ok" },
      { name: "Prior quarter", amount: "+7.8%", tone: "ok" },
    ],
  },
};

const price = (service: Service) => service.price.amount ?? "Fixed fee";

/* -------------------------------------------------------------------------- */
/*  Tiles                                                                     */
/* -------------------------------------------------------------------------- */

function ServiceTile({ service }: { service: Service }) {
  const tile = TILES[service.visual];

  return (
    <Link
      href={`/services/${service.slug}`}
      className="svc-tile"
      aria-label={`${service.name}. ${price(service)} ${tile.cadence} plus VAT.`}
    >
      <div className="svc-tile__screen" aria-hidden="true">
        <div className="svc-tile__bar">
          <span className="svc-tile__dots">
            <i />
            <i />
            <i />
          </span>
          <span className="svc-tile__path">{tile.window}</span>
          <span className={`svc-tile__status is-${tile.tone}`}>
            {tile.status}
          </span>
        </div>

        <div className="svc-tile__canvas">
          <div className="svc-tile__kpis">
            <div className="svc-tile__kpi svc-tile__kpi--dark">
              <span className="svc-tile__kpi-label">{tile.primary.label}</span>
              <b className="svc-tile__kpi-value">{tile.primary.value}</b>
              <span className="svc-tile__kpi-meta">{tile.primary.meta}</span>
            </div>
            <div className="svc-tile__kpi">
              <span className="svc-tile__kpi-label">{tile.secondary.label}</span>
              <b className="svc-tile__kpi-value">{tile.secondary.value}</b>
              <span className="svc-tile__delta">
                <Icon name="up" size={7} strokeWidth={1.8} />
                {tile.secondary.delta}
              </span>
            </div>
          </div>

          <div className="svc-tile__trend">
            <span className="svc-tile__trend-label">Last 10 periods</span>
            <span className="svc-tile__trend-meta">vs. prior</span>
          </div>
          <div className="svc-tile__spark">
            {tile.bars.map((height, index) => (
              <i
                key={index}
                className={index === tile.bars.length - 1 ? "is-now" : undefined}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>

          <div className="svc-tile__rows">
            {tile.rows.map((row) => (
              <div key={row.name} className="svc-tile__row">
                <span className="svc-tile__row-name">
                  <i className={`svc-tile__dot is-${row.tone}`} />
                  {row.name}
                </span>
                <b className="svc-tile__row-amount">{row.amount}</b>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="svc-tile__meta">
        <div className="svc-tile__kicker">
          <span className="svc-tile__cat">{service.category}</span>
          <span className="svc-tile__num">{service.number}</span>
        </div>
        <h2 className="svc-tile__title">{service.name}</h2>
        <p className="svc-tile__body">{service.tagline}</p>
        <div className="svc-tile__foot">
          <span className="svc-tile__price">
            <b>{price(service)}</b>
            <em>{tile.cadence} + VAT</em>
          </span>
          <span className="svc-tile__go" aria-hidden="true">
            <Icon name="arrow" size={12} />
          </span>
        </div>
      </div>
    </Link>
  );
}

const SCOPES = ["Payroll", "VAT & MTD", "CT600", "CIS"];

function BespokeTile() {
  return (
    <Link
      href="/contact"
      className="svc-tile svc-tile--cta"
      aria-label="Something bespoke — book a free 15-minute call."
    >
      <div className="svc-tile__screen svc-tile__screen--dark" aria-hidden="true">
        <div className="svc-tile__bar svc-tile__bar--dark">
          <span className="svc-tile__dots">
            <i />
            <i />
            <i />
          </span>
          <span className="svc-tile__path">bespoke / scope</span>
          <span className="svc-tile__status is-ok">Quoted</span>
        </div>

        <div className="svc-tile__canvas">
          <div className="svc-cta">
            <div className="svc-cta__copy">
              <span className="svc-cta__eyebrow">Scope builder</span>
              <span className="svc-cta__title">Scoped in writing.</span>
              <span className="svc-cta__body">
                Larger payrolls, group structures or firm-to-firm work.
              </span>
              <span className="svc-cta__action">
                Request a quote
                <Icon name="arrow" size={8} strokeWidth={1.8} />
              </span>
            </div>
            <div className="svc-cta__list">
              {SCOPES.map((scope) => (
                <span key={scope} className="svc-cta__item">
                  <Icon name="check" size={8} strokeWidth={2} />
                  {scope}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="svc-tile__meta">
        <div className="svc-tile__kicker">
          <span className="svc-tile__cat">Bespoke</span>
          <span className="svc-tile__num">08</span>
        </div>
        <h2 className="svc-tile__title">Something bespoke?</h2>
        <p className="svc-tile__body">
          Tell us the deadline and the shape of the work. We quote in writing
          before anything starts.
        </p>
        <div className="svc-tile__foot">
          <span className="svc-tile__price">
            <b>Book a free call</b>
            <em>15 min</em>
          </span>
          <span className="svc-tile__go" aria-hidden="true">
            <Icon name="arrow" size={12} />
          </span>
        </div>
      </div>
    </Link>
  );
}

/**
 * The services index: one compact product window per service, in the same
 * light app palette the hero console and detail pages use. The grid is 3/2/1
 * columns and the bespoke tile spans two columns at desktop so the set closes
 * on a full row.
 */
export function ServiceTiles() {
  return (
    <div className="svc-tiles">
      {services.map((service) => (
        <ServiceTile key={service.slug} service={service} />
      ))}
      <BespokeTile />
    </div>
  );
}
