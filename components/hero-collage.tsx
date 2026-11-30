"use client";

import { useState } from "react";

type Metric = { label: string; value: string; note: string };
type Row = { name: string; amount: string; status: string; tone?: "ok" | "brand" };
type Panel = {
  id: string;
  label: string;
  metrics: Metric[];
  rows: Row[];
  foot: string;
};
type Card = {
  id: string;
  label: string;
  dot: string;
  panels: Panel[];
};

const CARDS: Card[] = [
  {
    id: "compliance",
    label: "Compliance",
    dot: "#2f7d4f",
    panels: [
      {
        id: "vat",
        label: "VAT",
        metrics: [
          { label: "Revenue", value: "£48.2k", note: "↑ 12.4% this quarter" },
          { label: "VAT due", value: "£8,660", note: "Q4 2025" },
          { label: "Next filing", value: "31 Jan", note: "SA100" },
        ],
        rows: [
          { name: "Q1 2025", amount: "£7,240", status: "Filed" },
          { name: "Q2 2025", amount: "£8,100", status: "Filed" },
          { name: "Q3 2025", amount: "£9,340", status: "Filed" },
          { name: "Q4 2025", amount: "£8,660", status: "On time" },
        ],
        foot: "Every VAT return filed on time — MTD ready",
      },
      {
        id: "payroll",
        label: "Payroll",
        metrics: [
          { label: "Headcount", value: "5", note: "staff on payroll" },
          { label: "Monthly run", value: "£12,480", note: "December 2025" },
          { label: "RTI due", value: "19 Dec", note: "3 days left" },
        ],
        rows: [
          { name: "Nov 2025", amount: "£12,480", status: "Submitted" },
          { name: "Oct 2025", amount: "£12,310", status: "Submitted" },
          { name: "Sep 2025", amount: "£12,150", status: "Submitted" },
          { name: "Aug 2025", amount: "£11,980", status: "Submitted" },
        ],
        foot: "FPS reaches HMRC within 24 hours of payday",
      },
      {
        id: "ct600",
        label: "CT600",
        metrics: [
          { label: "Profit", value: "£184k", note: "FY 2025" },
          { label: "CT due", value: "£34,960", note: "FY 2025" },
          { label: "Year end", value: "31 Mar", note: "2026" },
        ],
        rows: [
          { name: "CT600 FY25", amount: "£34,960", status: "Filed" },
          { name: "Accounts FY25", amount: "Filed", status: "Filed" },
          { name: "CT600 FY24", amount: "£28,410", status: "Filed" },
          { name: "Accounts FY24", amount: "Filed", status: "Filed" },
        ],
        foot: "Statutory accounts and CT600 filed together",
      },
    ],
  },
  {
    id: "payroll",
    label: "Payroll",
    dot: "#77ba76",
    panels: [
      {
        id: "rti",
        label: "RTI",
        metrics: [
          { label: "Staff", value: "5", note: "FPS submitted" },
          { label: "Gross pay", value: "£15,600", note: "December" },
          { label: "RTI due", value: "19 Dec", note: "On schedule" },
        ],
        rows: [
          { name: "Nov 2025", amount: "£12,480", status: "Submitted" },
          { name: "Oct 2025", amount: "£12,310", status: "Submitted" },
          { name: "Sep 2025", amount: "£12,150", status: "Submitted" },
        ],
        foot: "PAYE, NI and RTI handled end to end",
      },
      {
        id: "pension",
        label: "Pension",
        metrics: [
          { label: "Scheme", value: "NEST", note: "auto-enrolment" },
          { label: "Employee", value: "£468", note: "5% of gross" },
          { label: "Employer", value: "£702", note: "3% of gross" },
        ],
        rows: [
          { name: "December", amount: "£1,170", status: "Paid" },
          { name: "November", amount: "£1,164", status: "Paid" },
          { name: "October", amount: "£1,158", status: "Paid" },
        ],
        foot: "Contributions assessed and paid every month",
      },
      {
        id: "payslips",
        label: "Payslips",
        metrics: [
          { label: "Issued", value: "5", note: "December 2025" },
          { label: "Format", value: "PDF", note: "secure email" },
          { label: "Pay date", value: "28th", note: "each month" },
        ],
        rows: [
          { name: "K. Sharma", amount: "£3,240", status: "Sent" },
          { name: "A. Gurung", amount: "£2,880", status: "Sent" },
          { name: "R. Thapa", amount: "£2,640", status: "Sent" },
        ],
        foot: "Payslips delivered before payday, every month",
      },
    ],
  },
  {
    id: "vat",
    label: "VAT",
    dot: "#b0e483",
    panels: [
      {
        id: "returns",
        label: "Returns",
        metrics: [
          { label: "Filed", value: "4 / 4", note: "this year" },
          { label: "Net VAT", value: "£8,660", note: "Q4 2025" },
          { label: "Next", value: "31 Jan", note: "HMRC deadline" },
        ],
        rows: [
          { name: "Q4 2025", amount: "£8,660", status: "On time" },
          { name: "Q3 2025", amount: "£9,340", status: "Filed" },
          { name: "Q2 2025", amount: "£8,100", status: "Filed" },
        ],
        foot: "Quarterly returns prepared and submitted",
      },
      {
        id: "mtd",
        label: "MTD",
        metrics: [
          { label: "Digital links", value: "Yes", note: "HMRC approved" },
          { label: "Quarters", value: "4", note: "per year" },
          { label: "Score", value: "98.6%", note: "compliance" },
        ],
        rows: [
          { name: "Q4 2025", amount: "£8,660", status: "Filed" },
          { name: "Q3 2025", amount: "£9,340", status: "Filed" },
          { name: "Q2 2025", amount: "£8,100", status: "Filed" },
        ],
        foot: "Making Tax Digital compliant from day one",
      },
      {
        id: "records",
        label: "Records",
        metrics: [
          { label: "Invoices", value: "312", note: "this year" },
          { label: "Reconciled", value: "100%", note: "bank matched" },
          { label: "Open items", value: "0", note: "nothing to chase" },
        ],
        rows: [
          { name: "Sales ledger", amount: "312", status: "Clean" },
          { name: "Purchase ledger", amount: "148", status: "Clean" },
          { name: "Bank feeds", amount: "2", status: "Linked" },
        ],
        foot: "Books kept tidy all year, not just in January",
      },
    ],
  },
  {
    id: "ct600",
    label: "CT600",
    dot: "#175637",
    panels: [
      {
        id: "ct600",
        label: "CT600",
        metrics: [
          { label: "Profit", value: "£184k", note: "FY 2025" },
          { label: "CT due", value: "£34,960", note: "FY 2025" },
          { label: "Deadline", value: "31 Mar", note: "2026" },
        ],
        rows: [
          { name: "FY 2025", amount: "£34,960", status: "Filed" },
          { name: "FY 2024", amount: "£28,410", status: "Filed" },
          { name: "FY 2023", amount: "£21,760", status: "Filed" },
        ],
        foot: "Corporation tax computed and filed on time",
      },
      {
        id: "accounts",
        label: "Accounts",
        metrics: [
          { label: "Turnover", value: "£642k", note: "FY 2025" },
          { label: "Year end", value: "31 Mar", note: "each year" },
          { label: "Filed", value: "Yes", note: "Companies House" },
        ],
        rows: [
          { name: "FY 2025", amount: "Filed", status: "Filed" },
          { name: "FY 2024", amount: "Filed", status: "Filed" },
          { name: "FY 2023", amount: "Filed", status: "Filed" },
        ],
        foot: "Statutory accounts prepared alongside the return",
      },
      {
        id: "payments",
        label: "Payments",
        metrics: [
          { label: "Paid", value: "£34,960", note: "FY 2025" },
          { label: "Instalments", value: "4", note: "quarterly" },
          { label: "Penalties", value: "0", note: "to date" },
        ],
        rows: [
          { name: "Q1 instalment", amount: "£8,740", status: "Paid" },
          { name: "Q2 instalment", amount: "£8,740", status: "Paid" },
          { name: "Q3 instalment", amount: "£8,740", status: "Paid" },
        ],
        foot: "Payments scheduled so nothing is ever late",
      },
    ],
  },
];

export function HeroCollage() {
  const [front, setFront] = useState(0);
  const [panels, setPanels] = useState<Record<string, number>>({});

  return (
    <div className="collage" data-hero-collage>
      <div className="collage-stack">
        {CARDS.map((card, index) => {
          const slot = (index - front + CARDS.length) % CARDS.length;
          const isFront = slot === 0;
          const panelIndex = panels[card.id] ?? 0;
          const panel = card.panels[panelIndex];

          return (
            <div
              key={card.id}
              className={`collage-slot slot-${slot}${isFront ? " is-front" : ""}`}
              role={isFront ? "group" : "button"}
              tabIndex={0}
              aria-label={isFront ? `${card.label} panel` : `Show ${card.label}`}
              onClick={isFront ? undefined : () => setFront(index)}
              onKeyDown={
                isFront
                  ? undefined
                  : (event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setFront(index);
                      }
                    }
              }
            >
              <div
                className="collage-card"
                role={isFront ? "group" : undefined}
                aria-label={isFront ? `${card.label} panel` : undefined}
                aria-hidden={isFront ? undefined : true}
              >
                <div className="collage-card__tabs">
                  <span className="collage-card__label">
                    <span
                      aria-hidden="true"
                      className="collage-card__dot"
                      style={{ background: card.dot }}
                    />
                    {card.label}
                  </span>

                  <div
                    role={isFront ? "tablist" : undefined}
                    aria-label={isFront ? `${card.label} views` : undefined}
                    className="flex min-w-0 items-stretch"
                  >
                    {card.panels.map((item, tabIndex) => (
                      <button
                        key={item.id}
                        type="button"
                        role={isFront ? "tab" : undefined}
                        aria-selected={isFront ? tabIndex === panelIndex : undefined}
                        tabIndex={isFront ? (tabIndex === panelIndex ? 0 : -1) : -1}
                        className={`collage-tab${tabIndex === panelIndex ? " is-active" : ""}`}
                        onClick={(event) => {
                          event.stopPropagation();
                          setPanels((current) => ({
                            ...current,
                            [card.id]: tabIndex,
                          }));
                        }}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                {isFront ? (
                  <>
                    <div className="collage-metrics">
                      {panel.metrics.map((metric) => (
                        <div key={metric.label} className="collage-metric">
                          <p className="mono text-[9px] uppercase tracking-[0.08em] text-faint">
                            {metric.label}
                          </p>
                          <p className="num mt-1 text-[15px] leading-none text-ink">
                            {metric.value}
                          </p>
                          <p className="mt-1 truncate text-[9px] leading-none text-faint">
                            {metric.note}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div>
                      {panel.rows.map((row) => (
                        <div key={row.name} className="collage-row">
                          <span className="mono flex-1 truncate text-[10.5px] text-ink-2">
                            {row.name}
                          </span>
                          <span className="num text-[10.5px] text-ink">
                            {row.amount}
                          </span>
                          <span className="w-[60px] text-right">
                            <span
                              className={`chip ${row.tone === "brand" ? "chip--brand" : "chip--ok"}`}
                            >
                              {row.status}
                            </span>
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="collage-foot">
                      <span
                        aria-hidden="true"
                        className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center bg-brand text-[9px] leading-none text-white"
                      >
                        ✓
                      </span>
                      <span className="truncate">{panel.foot}</span>
                    </div>
                  </>
                ) : (
                  <div className="collage-ghost" aria-hidden="true">
                    {[92, 74, 84, 66].map((width, index) => (
                      <div key={width} className="collage-ghost__row">
                        <span
                          className="collage-ghost__bar"
                          style={{ width: `${width - index * 6}%` }}
                        />
                        <span
                          className="collage-ghost__bar ml-auto"
                          style={{ width: "16%" }}
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
