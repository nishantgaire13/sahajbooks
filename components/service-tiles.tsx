"use client";

import { useState } from "react";
import Link from "next/link";

import { Icon } from "@/components/icons";
import { services, type Service, type VisualKind } from "@/lib/content";

/* -------------------------------------------------------------------------- */
/*  Per-service workspace preview                                             */
/* -------------------------------------------------------------------------- */

type Tone = "ok" | "wait" | "idle";

type Preview = {
  window: string;
  status: string;
  tone: Tone;
  cadence: string;
  primary: { label: string; value: string; meta: string };
  secondary: { label: string; value: string; delta: string };
  bars: number[];
  rows: Array<{ name: string; amount: string; tone: Tone }>;
  deadline: string;
};

/* Keyed by visual kind so TypeScript catches a missing service preview. */
const PREVIEWS: Record<VisualKind, Preview> = {
  payroll: {
    window: "payroll / dec 2026",
    cadence: "per month",
    status: "Filed",
    tone: "ok",
    primary: { label: "Net pay", value: "£13,479", meta: "8 employees · 18 Dec" },
    secondary: { label: "PAYE & NI", value: "£4,402", delta: "+2.4%" },
    bars: [44, 52, 49, 58, 55, 64, 60, 70, 68, 78],
    rows: [
      { name: "RTI to HMRC", amount: "Accepted", tone: "ok" },
      { name: "Pension", amount: "£519", tone: "ok" },
    ],
    deadline: "RTI · 19 Dec",
  },
  vat: {
    window: "vat / q3 2026",
    cadence: "per month",
    status: "Filed",
    tone: "ok",
    primary: { label: "Net VAT payable", value: "£8,660", meta: "Q3 2026 · filed 6 Nov" },
    secondary: { label: "Sales", value: "£61,000", delta: "+12.4%" },
    bars: [40, 48, 55, 52, 60, 58, 66, 63, 72, 78],
    rows: [
      { name: "Output VAT (Box 1)", amount: "£12,480", tone: "ok" },
      { name: "Input VAT (Box 4)", amount: "−£3,820", tone: "ok" },
    ],
    deadline: "VAT · 7 Feb 2027",
  },
  ct600: {
    window: "ct600 / fy 2025–26",
    cadence: "per year",
    status: "Filed",
    tone: "ok",
    primary: { label: "Corporation tax", value: "£12,680", meta: "FY 2025–26 · profit £62,000" },
    secondary: { label: "Taxable profit", value: "£62,000", delta: "+11.2%" },
    bars: [36, 42, 40, 50, 56, 54, 62, 60, 68, 74],
    rows: [
      { name: "Capital allowances", amount: "£24,000", tone: "ok" },
      { name: "CT600 & accounts", amount: "Filed", tone: "ok" },
    ],
    deadline: "CT · 1 Jan 2027",
  },
  accounts: {
    window: "accounts / fy 2025–26",
    cadence: "per year",
    status: "Filed",
    tone: "ok",
    primary: { label: "Turnover", value: "£284,000", meta: "Year ended 31 Mar 2026" },
    secondary: { label: "Net profit", value: "£48,200", delta: "+8.6%" },
    bars: [48, 52, 58, 56, 66, 63, 72, 75, 82, 88],
    rows: [
      { name: "Gross profit", amount: "£112,000", tone: "ok" },
      { name: "Companies House", amount: "Filed", tone: "ok" },
    ],
    deadline: "Next year end · 31 Mar 2027",
  },
  sa100: {
    window: "sa100 / 2025–26",
    cadence: "per return",
    status: "In review",
    tone: "wait",
    primary: { label: "Tax due", value: "£9,240", meta: "Due 31 Jan 2027" },
    secondary: { label: "Total income", value: "£60,000", delta: "+4.8%" },
    bars: [44, 47, 52, 50, 59, 56, 64, 61, 70, 74],
    rows: [
      { name: "Salary", amount: "£34,800", tone: "ok" },
      { name: "Dividends", amount: "£18,000", tone: "ok" },
    ],
    deadline: "SA100 · 31 Jan 2027",
  },
  cis: {
    window: "cis / dec 2026",
    cadence: "per month",
    status: "Due",
    tone: "wait",
    primary: { label: "Deductions due", value: "£4,840", meta: "December · 12 subcontractors" },
    secondary: { label: "Verified", value: "11 / 12", delta: "92%" },
    bars: [36, 44, 42, 52, 50, 60, 58, 67, 64, 72],
    rows: [
      { name: "Gross paid", amount: "£24,200", tone: "ok" },
      { name: "Return due", amount: "19 Dec", tone: "wait" },
    ],
    deadline: "CIS · 19 Dec",
  },
  management: {
    window: "reports / q3 2026",
    cadence: "per quarter",
    status: "Delivered",
    tone: "ok",
    primary: { label: "Net profit", value: "£48,200", meta: "Q3 2026 · management pack" },
    secondary: { label: "Revenue", value: "£148,400", delta: "+9.8%" },
    bars: [40, 46, 44, 55, 51, 60, 58, 67, 64, 73],
    rows: [
      { name: "Gross profit", amount: "£72,600", tone: "ok" },
      { name: "Cash at bank", amount: "£61,200", tone: "ok" },
    ],
    deadline: "Next pack · Jan 2027",
  },
};

const amount = (service: Service) => service.price.amount ?? "Fixed fee";

/* The repeat "+ VAT" is dropped here: the note below the list covers it once. */
const unit = (service: Service) =>
  service.price.unit
    ? service.price.unit.replace(" + VAT", "")
    : "on quote";

const spokenFee = (service: Service) =>
  service.price.amount
    ? `${service.price.amount} ${service.price.unit ?? ""}`.trim()
    : "Fixed fee, quoted on scope";

/* -------------------------------------------------------------------------- */
/*  Preview                                                                   */
/* -------------------------------------------------------------------------- */

function WorkspacePreview({ service }: { service: Service }) {
  const preview = PREVIEWS[service.visual];

  return (
    <div className="svc-preview" aria-hidden="true">
      <div className="svc-preview__head">
        <span className="svc-preview__live">
          <i />
          Client workspace
        </span>
        <span className="svc-preview__hint">Hover a service</span>
      </div>

      <div className="svc-preview__frame">
        <div className="svc-preview__body" key={service.slug}>
          <div className="svc-preview__bar">
            <span className="svc-preview__dots">
              <i />
              <i />
              <i />
            </span>
            <span className="svc-preview__path">{preview.window}</span>
            <span className={`svc-preview__status is-${preview.tone}`}>
              {preview.status}
            </span>
          </div>

          <div className="svc-preview__metrics">
            <div>
              <span className="svc-preview__label">{preview.primary.label}</span>
              <b className="svc-preview__value">{preview.primary.value}</b>
              <span className="svc-preview__meta">{preview.primary.meta}</span>
            </div>
            <div className="svc-preview__second">
              <span className="svc-preview__label">{preview.secondary.label}</span>
              <b className="svc-preview__second-value">
                {preview.secondary.value}
              </b>
              <span className="svc-preview__delta">
                <Icon name="up" size={8} strokeWidth={1.8} />
                {preview.secondary.delta}
              </span>
            </div>
          </div>

          <div className="svc-preview__trend">
            <span>Last 10 periods</span>
            <span>vs. prior</span>
          </div>
          <div className="svc-preview__bars">
            {preview.bars.map((height, index) => (
              <i
                key={index}
                className={index === preview.bars.length - 1 ? "is-now" : undefined}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>

          <div className="svc-preview__rows">
            {preview.rows.map((row) => (
              <div key={row.name} className="svc-preview__row">
                <span className="svc-preview__row-name">
                  <i className={`svc-preview__dot is-${row.tone}`} />
                  {row.name}
                </span>
                <b className="svc-preview__row-value">{row.amount}</b>
              </div>
            ))}
          </div>

          <div className="svc-preview__due">
            <span>Next deadline</span>
            <b>{preview.deadline}</b>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Index                                                                     */
/* -------------------------------------------------------------------------- */

/**
 * The services index: one hairline row per service with the fee in place, and
 * a workspace preview on desktop that follows the hovered row. Phones get the
 * rows only, which keeps the section short and scannable instead of stacking
 * eight miniature dashboards.
 */
export function ServiceTiles() {
  const [active, setActive] = useState(0);
  const current = services[active] ?? services[0];

  return (
    <div className="svc-index">
      <div className="svc-list">
        {services.map((service, index) => (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            className={`svc-row${index === active ? " is-active" : ""}`}
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
            aria-label={`${service.name}. ${service.tagline} ${spokenFee(service)}.`}
          >
            <span className="svc-row__num">{service.number}</span>
            <span className="svc-row__main">
              <span className="svc-row__cat">{service.category}</span>
              <span className="svc-row__name">{service.name}</span>
              <span className="svc-row__tag">{service.tagline}</span>
            </span>
            <span className="svc-row__price">
              <b>{amount(service)}</b>
              <em>{unit(service)}</em>
            </span>
            <span className="svc-row__go" aria-hidden="true">
              <Icon name="arrow" size={12} />
            </span>
          </Link>
        ))}

        <Link
          href="/contact"
          className="svc-row svc-row--bespoke"
          aria-label="Something bespoke: larger payrolls, group structures or firm-to-firm work, quoted on scope."
        >
          <span className="svc-row__num">08</span>
          <span className="svc-row__main">
            <span className="svc-row__cat">Bespoke</span>
            <span className="svc-row__name">Something bespoke</span>
            <span className="svc-row__tag">
              Larger payrolls, group structures or firm-to-firm work, scoped in
              writing before anything starts.
            </span>
          </span>
          <span className="svc-row__price">
            <b>Quoted</b>
            <em>on scope</em>
          </span>
          <span className="svc-row__go" aria-hidden="true">
            <Icon name="arrow" size={12} />
          </span>
        </Link>
      </div>

      <WorkspacePreview service={current} />
    </div>
  );
}
