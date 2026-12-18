import type { ReactNode } from "react";
import { PixelChart } from "@/components/pixel-chart";

/* -------------------------------------------------------------------------- */
/*  Primitives                                                                */
/* -------------------------------------------------------------------------- */

export function Window({
  title,
  meta,
  children,
  className = "",
}: {
  title: string;
  meta?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`window ${className}`}>
      <div className="window__bar">
        <div className="window__dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="window__title truncate">{title}</span>
        {meta ? <span className="window__title ml-auto shrink-0">{meta}</span> : null}
      </div>
      {children}
    </div>
  );
}

function ValueRow({
  label,
  value,
  chip,
  strong = false,
}: {
  label: string;
  value: string;
  chip?: ReactNode;
  strong?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2 last:border-b-0">
      <span className="text-[11px] leading-tight text-muted">{label}</span>
      <span className="flex items-center gap-2">
        <span
          className={`num text-[11px] leading-tight ${strong ? "font-medium text-ink" : "text-ink"}`}
        >
          {value}
        </span>
        {chip}
      </span>
    </div>
  );
}

function TableHead({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-3 border-b border-line bg-paper-2 px-4 py-1.5">
      <span className="mono text-[9px] uppercase tracking-[0.1em] text-faint">
        {children}
      </span>
    </div>
  );
}

function WindowFooter({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-2 border-t border-line bg-paper-2 px-4 py-2">
      <span
        aria-hidden="true"
        className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center bg-brand text-[9px] leading-none text-white"
      >
        ✓
      </span>
      <span className="text-[10px] leading-tight text-muted">{children}</span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Hero: client overview                                                     */
/* -------------------------------------------------------------------------- */

const vatQuarters = [
  { q: "Q4 2025", amount: "£7,240", status: "Filed" },
  { q: "Q1 2026", amount: "£8,100", status: "Filed" },
  { q: "Q2 2026", amount: "£9,340", status: "Filed" },
  { q: "Q3 2026", amount: "£8,660", status: "On time" },
] as const;

const revenueSeries = [32, 41, 38, 52, 47, 61, 58, 66, 63, 74, 71, 84];

export function OverviewWindow() {
  return (
    <Window title="sahajbooks / compliance" meta="2026–27">
      <div className="flex items-stretch border-b border-line px-1">
        {["Overview", "VAT", "Payroll", "CT600"].map((tab, index) => (
          <span
            key={tab}
            className={`px-2.5 py-2 text-[10.5px] tracking-[-0.01em] ${
              index === 0
                ? "border-b-2 border-ink font-medium text-ink"
                : "border-b-2 border-transparent text-faint"
            }`}
          >
            {tab}
          </span>
        ))}
        <span className="ml-auto flex items-center pr-2">
          <span className="chip chip--ok">Filed</span>
        </span>
      </div>

      <div className="grid grid-cols-3 divide-x divide-line border-b border-line">
        <div className="px-3 py-2.5">
          <p className="mono text-[9px] uppercase tracking-[0.08em] text-faint">
            Revenue
          </p>
          <p className="num mt-1 text-[15px] leading-none">£48.2k</p>
          <p className="mt-1 text-[9px] leading-none text-brand">↑ 12.4%</p>
        </div>
        <div className="px-3 py-2.5">
          <p className="mono text-[9px] uppercase tracking-[0.08em] text-faint">
            VAT due
          </p>
          <p className="num mt-1 text-[15px] leading-none">£8,660</p>
          <p className="mt-1 text-[9px] leading-none text-faint">Q3 2026</p>
        </div>
        <div className="px-3 py-2.5">
          <p className="mono text-[9px] uppercase tracking-[0.08em] text-faint">
            Next filing
          </p>
          <p className="num mt-1 text-[15px] leading-none">31 Jan</p>
          <p className="mt-1 text-[9px] leading-none text-faint">SA100</p>
        </div>
      </div>

      <div className="flex items-center gap-3 border-b border-line bg-paper-2 px-4 py-1.5">
        <span className="mono flex-1 text-[9px] uppercase tracking-[0.1em] text-faint">
          Return
        </span>
        <span className="mono text-[9px] uppercase tracking-[0.1em] text-faint">
          Net VAT
        </span>
        <span className="mono w-14 text-right text-[9px] uppercase tracking-[0.1em] text-faint">
          Status
        </span>
      </div>

      <div>
        {vatQuarters.map((row) => (
          <div
            key={row.q}
            className="flex items-center gap-3 border-b border-line px-4 py-[7px] last:border-b-0"
          >
            <span className="mono flex-1 text-[10.5px] text-ink-2">{row.q}</span>
            <span className="num text-[10.5px] text-ink">{row.amount}</span>
            <span className="w-14 text-right">
              <span className="chip chip--ok">{row.status}</span>
            </span>
          </div>
        ))}
      </div>

      <div className="border-t border-line px-4 pb-3 pt-2.5">
        <div className="mb-2 flex items-center justify-between">
          <span className="mono text-[9px] uppercase tracking-[0.1em] text-faint">
            Monthly revenue
          </span>
          <span className="mono text-[9px] text-faint">12 mo</span>
        </div>
        <div className="h-14">
          <PixelChart values={revenueSeries} highlight={11} />
        </div>
      </div>
    </Window>
  );
}

export function FilingStatusCard({ className = "" }: { className?: string }) {
  return (
    <div className={`window ${className}`}>
      <div className="flex items-start gap-3 p-3.5">
        <span
          aria-hidden="true"
          className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-brand text-[11px] leading-none text-white"
        >
          ✓
        </span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-[12px] font-medium leading-none">RTI submitted</p>
            <span className="chip chip--ok">HMRC</span>
          </div>
          <p className="mt-1.5 text-[10.5px] leading-tight text-muted">
            November payroll · <span className="num text-ink">£13,479</span> paid
          </p>
          <p className="mono mt-1 text-[9px] uppercase tracking-[0.08em] text-faint">
            Today · no action needed
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Service windows                                                           */
/* -------------------------------------------------------------------------- */

export function PayrollWindow() {
  return (
    <Window title="payroll / december" meta="RTI">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div>
          <p className="text-[11px] font-medium leading-none">December 2026</p>
          <p className="mt-1 text-[10px] leading-none text-faint">
            8 employees · monthly cycle
          </p>
        </div>
        <span className="chip chip--ok">RTI submitted</span>
      </div>

      <div className="grid grid-cols-2 divide-x divide-line border-b border-line">
        <div className="px-4 py-3">
          <p className="mono text-[9px] uppercase tracking-[0.08em] text-faint">
            Gross pay
          </p>
          <p className="num mt-1 text-[18px] leading-none">£18,400</p>
        </div>
        <div className="px-4 py-3">
          <p className="mono text-[9px] uppercase tracking-[0.08em] text-faint">
            Net pay
          </p>
          <p className="num mt-1 text-[18px] leading-none">£13,479</p>
        </div>
      </div>

      <TableHead>Deductions</TableHead>
      <ValueRow label="PAYE tax" value="£3,680" />
      <ValueRow label="Employee National Insurance" value="£1,241" />
      <ValueRow label="Employer National Insurance" value="£1,820" />

      <TableHead>Payslips</TableHead>
      {[
        { initials: "JW", name: "James Wilson", role: "Director", pay: "£4,200" },
        { initials: "SM", name: "Sarah Mills", role: "Manager", pay: "£3,800" },
        { initials: "RC", name: "Ryan Clarke", role: "Developer", pay: "£3,200" },
      ].map((person) => (
        <div
          key={person.initials}
          className="flex items-center gap-2.5 border-b border-line px-4 py-2 last:border-b-0"
        >
          <span className="mono flex h-6 w-6 shrink-0 items-center justify-center bg-paper-3 text-[8px] tracking-[0.04em] text-ink-2">
            {person.initials}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[10.5px] leading-tight">
              {person.name}
            </span>
            <span className="block text-[9px] leading-tight text-faint">
              {person.role}
            </span>
          </span>
          <span className="num text-[10.5px]">{person.pay}</span>
        </div>
      ))}
      <div className="border-b border-line px-4 py-2">
        <span className="text-[9.5px] text-faint">+5 more employees</span>
      </div>

      <WindowFooter>RTI submitted to HMRC · on time</WindowFooter>
    </Window>
  );
}

export function VatWindow() {
  return (
    <Window title="vat return · q3 2026" meta="MTD">
      <div className="border-b border-line px-4 pb-3.5 pt-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="mono text-[9px] uppercase tracking-[0.1em] text-faint">
              Net VAT due · HMRC
            </p>
            <p className="num mt-2 text-[30px] leading-none tracking-[-0.045em]">
              £8,660<span className="text-[19px] text-faint">.00</span>
            </p>
            <p className="mt-2 text-[10.5px] leading-none text-muted">
              Output £12,480 <span className="text-faint">−</span> Input £3,820
            </p>
          </div>
          <span className="chip chip--ok">Filed</span>
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-line pt-2.5">
          <span className="mono text-[8.5px] uppercase tracking-[0.09em] text-faint">
            Return period
          </span>
          <span className="mono text-[9.5px] tracking-[0.01em] text-ink">
            01 Jul — 30 Sep
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 divide-x divide-line border-b border-line">
        <div className="px-4 py-2.5">
          <div className="flex items-baseline justify-between gap-2">
            <p className="mono text-[8.5px] uppercase tracking-[0.08em] text-faint">
              Box 1 · Output
            </p>
            <p className="num text-[12.5px] leading-none">£12,480</p>
          </div>
          <div className="mt-2 h-[3px] bg-paper-3">
            <span className="block h-full bg-brand" style={{ width: "76%" }} />
          </div>
        </div>
        <div className="px-4 py-2.5">
          <div className="flex items-baseline justify-between gap-2">
            <p className="mono text-[8.5px] uppercase tracking-[0.08em] text-faint">
              Box 4 · Input
            </p>
            <p className="num text-[12.5px] leading-none">£3,820</p>
          </div>
          <div className="mt-2 h-[3px] bg-paper-3">
            <span className="block h-full bg-mark-2" style={{ width: "24%" }} />
          </div>
        </div>
      </div>

      <div className="px-4 pb-3 pt-3">
        <div className="flex items-baseline justify-between">
          <span className="mono text-[9px] uppercase tracking-[0.1em] text-faint">
            Net VAT by quarter
          </span>
          <span className="mono text-[9px] text-faint">£33.3k total</span>
        </div>
        <div className="mt-2.5 flex h-[78px] items-end gap-2">
          {[
            { q: "Q4 25", value: "£7.2k", height: 24 },
            { q: "Q1", value: "£8.1k", height: 32 },
            { q: "Q2", value: "£9.3k", height: 42 },
            { q: "Q3", value: "£8.7k", height: 36 },
          ].map((item, index) => (
            <div
              key={item.q}
              className="flex h-full min-w-0 flex-1 flex-col justify-end gap-1"
            >
              <span className="num text-center text-[8.5px] leading-none text-faint">
                {item.value}
              </span>
              <span
                aria-hidden="true"
                className={`block ${index === 3 ? "bg-brand" : "bg-line-2"}`}
                style={{ height: item.height }}
              />
              <span className="mono text-center text-[8px] uppercase leading-none tracking-[0.06em] text-faint">
                {item.q}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 divide-x divide-line border-t border-line bg-paper-2">
        {[
          { label: "Box 2", value: "£0" },
          { label: "Box 4", value: "£3,820" },
          { label: "Box 5", value: "£8,660" },
        ].map((box) => (
          <div key={box.label} className="px-3 py-2">
            <p className="mono text-[8px] uppercase tracking-[0.08em] text-faint">
              {box.label}
            </p>
            <p className="num mt-1 text-[10.5px] leading-none">{box.value}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 border-t border-line bg-paper-2 px-4 py-2">
        <span className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center bg-brand text-[9px] leading-none text-white">
          ✓
        </span>
        <span className="text-[10px] leading-tight text-muted">
          Submitted to HMRC · 07 Nov 2026
        </span>
        <span className="mono ml-auto text-[8.5px] leading-tight text-faint">
          09:41
        </span>
      </div>
    </Window>
  );
}

export function CtWindow() {
  return (
    <Window title="ct600 / 2025–26" meta="HMRC">
      <div className="flex items-end justify-between border-b border-line px-4 py-3.5">
        <div>
          <p className="mono text-[9px] uppercase tracking-[0.08em] text-faint">
            Corporation tax
          </p>
          <p className="num mt-1.5 text-[26px] leading-none">£12,400</p>
        </div>
        <span className="chip chip--ok">Filed</span>
      </div>

      <ValueRow label="Taxable profit" value="£62,000" />
      <ValueRow label="Rate applied" value="19% / 25%" />
      <ValueRow label="Annual investment allowance" value="Claimed" strong />
      <ValueRow label="Loss carry-forward" value="£0" />
      <WindowFooter>Filed before the 9-month HMRC deadline</WindowFooter>
    </Window>
  );
}

export function AccountsWindow() {
  return (
    <Window title="annual accounts / 2025–26" meta="FRS 102">
      <div className="flex items-end justify-between border-b border-line px-4 py-3.5">
        <div>
          <p className="mono text-[9px] uppercase tracking-[0.08em] text-faint">
            Net profit
          </p>
          <p className="num mt-1.5 text-[26px] leading-none">£48,200</p>
        </div>
        <span className="chip chip--ok">Filed</span>
      </div>

      <ValueRow label="Turnover" value="£284,000" />
      <ValueRow label="Gross profit" value="£112,000" />
      <ValueRow label="Net profit" value="£48,200" strong />
      <ValueRow label="Directors' approval" value="Signed" />
      <WindowFooter>Submitted to Companies House</WindowFooter>
    </Window>
  );
}

export function SaWindow() {
  return (
    <Window title="sa100 / 2025–26" meta="HMRC">
      <div className="flex items-end justify-between border-b border-line px-4 py-3.5">
        <div>
          <p className="mono text-[9px] uppercase tracking-[0.08em] text-faint">
            Tax liability
          </p>
          <p className="num mt-1.5 text-[26px] leading-none">£9,240</p>
        </div>
        <span className="chip chip--ok">Submitted</span>
      </div>

      <ValueRow label="Employment income" value="£42,000" />
      <ValueRow label="Dividend income" value="£18,000" />
      <ValueRow label="Allowable expenses" value="£6,340" />
      <ValueRow label="Tax liability" value="£9,240" strong />
      <WindowFooter>Filed before the 31 January deadline</WindowFooter>
    </Window>
  );
}

export function CisWindow() {
  return (
    <Window title="cis return / november" meta="HMRC">
      <div className="flex items-end justify-between border-b border-line px-4 py-3.5">
        <div>
          <p className="mono text-[9px] uppercase tracking-[0.08em] text-faint">
            Subcontractors verified
          </p>
          <p className="num mt-1.5 text-[26px] leading-none">12</p>
        </div>
        <span className="chip chip--ok">Filed</span>
      </div>

      <ValueRow label="Active subcontractors" value="12" />
      <ValueRow label="Total deductions" value="£4,840" />
      <ValueRow label="Net paid out" value="£19,360" strong />
      <ValueRow label="Deduction statements" value="Issued" />
      <WindowFooter>Monthly return filed on time</WindowFooter>
    </Window>
  );
}

export function MgmtWindow() {
  return (
    <Window title="management accounts / q3" meta="2026">
      <div className="flex items-end justify-between border-b border-line px-4 py-3.5">
        <div>
          <p className="mono text-[9px] uppercase tracking-[0.08em] text-faint">
            Net profit
          </p>
          <p className="num mt-1.5 text-[26px] leading-none">£48,200</p>
        </div>
        <span className="chip chip--brand">Profit</span>
      </div>

      <div className="border-b border-line px-4 pb-3 pt-3">
        <div className="h-16">
          <PixelChart values={[38, 44, 41, 56, 52, 61, 58, 67, 72]} highlight={8} />
        </div>
      </div>

      <ValueRow label="Revenue" value="£148,400" />
      <ValueRow label="Gross profit" value="£72,600" />
      <ValueRow label="Net profit" value="£48,200" strong />
      <WindowFooter>Delivered within 2 weeks of quarter end</WindowFooter>
    </Window>
  );
}

/* -------------------------------------------------------------------------- */
/*  Dark section: deadline calendar                                           */
/* -------------------------------------------------------------------------- */

const calendarDays = Array.from({ length: 31 }, (_, index) => index + 1);
const deadlineDays = new Set([22, 31]);

export function DeadlineWindow() {
  return (
    <div className="border border-dark-line bg-dark-2">
      <div className="flex items-center justify-between border-b border-dark-line px-4 py-2.5">
        <span className="mono text-[10px] uppercase tracking-[0.1em] text-on-dark-muted">
          Filing calendar
        </span>
        <span className="chip chip--ok">On track</span>
      </div>

      <div className="flex items-center justify-between px-4 pb-2 pt-3">
        <span className="text-[12px] font-medium text-on-dark">January 2027</span>
        <span className="mono text-[9px] uppercase tracking-[0.08em] text-on-dark-muted">
          GMT
        </span>
      </div>

      <div className="grid grid-cols-7 gap-1 px-4 pb-4">
        {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
          <span
            key={`${day}-${index}`}
            className="mono pb-1 text-center text-[8px] uppercase tracking-[0.08em] text-on-dark-muted/60"
          >
            {day}
          </span>
        ))}
        {calendarDays.map((day) => {
          const isDeadline = deadlineDays.has(day);
          return (
            <span
              key={day}
              className={`mono flex h-5 items-center justify-center text-[9px] ${
                isDeadline
                  ? "bg-mark font-medium text-ink"
                  : "border border-dark-line/70 text-on-dark-muted"
              }`}
            >
              {day}
            </span>
          );
        })}
      </div>

      <div className="border-t border-dark-line">
        <div className="flex items-center justify-between gap-3 border-b border-dark-line px-4 py-2.5">
          <div>
            <p className="mono text-[9px] uppercase tracking-[0.08em] text-on-dark-muted">
              22 Jan
            </p>
            <p className="mt-0.5 text-[11px] text-on-dark">PAYE &amp; CIS payment</p>
          </div>
          <span className="chip chip--ok">On track</span>
        </div>
        <div className="flex items-center justify-between gap-3 px-4 py-2.5">
          <div>
            <p className="mono text-[9px] uppercase tracking-[0.08em] text-on-dark-muted">
              31 Jan
            </p>
            <p className="mt-0.5 text-[11px] text-on-dark">Self Assessment SA100</p>
          </div>
          <span className="chip chip--neutral">Scheduled</span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-dark-line bg-black/20 px-4 py-2.5">
        <span className="mono text-[9px] uppercase tracking-[0.08em] text-on-dark-muted">
          Missed deadlines
        </span>
        <span className="num text-[11px] text-on-dark">0</span>
      </div>
    </div>
  );
}
