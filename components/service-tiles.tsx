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
    window: "payroll / dec",
    cadence: "per month",
    status: "Filed",
    tone: "ok",
    primary: { label: "Net pay", value: "£13,479", meta: "12 employees · 18 Dec" },
    secondary: { label: "PAYE & NI", value: "£4,402", delta: "+2.4%" },
    bars: [42, 54, 47, 62, 56, 70, 64, 78, 72, 91],
    rows: [
      { name: "RTI to HMRC", amount: "On time", tone: "ok" },
      { name: "Pension", amount: "£642", tone: "ok" },
    ],
    deadline: "RTI · 19 Dec",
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
    deadline: "VAT · 7 Aug",
  },
  ct600: {
    window: "ct600 / fy26",
    cadence: "per year",
    status: "Draft",
    tone: "idle",
    primary: { label: "CT liability", value: "£12,400", meta: "FY2026 · 19% rate" },
    secondary: { label: "Taxable profit", value: "£62,000", delta: "+11.2%" },
    bars: [34, 41, 39, 50, 57, 54, 63, 60, 71, 78],
    rows: [
      { name: "Capital allowances", amount: "£8,000", tone: "ok" },
      { name: "Payment due", amount: "1 Apr", tone: "wait" },
    ],
    deadline: "CT600 · 1 Apr",
  },
  accounts: {
    window: "accounts / fy26",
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
    deadline: "Accounts · 12 Sep",
  },
  sa100: {
    window: "sa100 / 2026",
    cadence: "per return",
    status: "Filed",
    tone: "ok",
    primary: { label: "Tax due", value: "£9,240", meta: "Personal return · 2025/26" },
    secondary: { label: "Total income", value: "£60,600", delta: "+4.8%" },
    bars: [44, 47, 52, 50, 59, 56, 64, 61, 70, 74],
    rows: [
      { name: "Employment", amount: "£48,000", tone: "ok" },
      { name: "Rental income", amount: "£12,600", tone: "ok" },
    ],
    deadline: "SA100 · 31 Jan",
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
    deadline: "CIS · 19 Aug",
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
    deadline: "Review · 30 Sep",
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
