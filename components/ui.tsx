import Link from "next/link";
import type { ReactNode } from "react";

export function CheckItem({
  children,
  tone = "light",
}: {
  children: ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <li className="flex items-start gap-2.5">
      <span
        aria-hidden="true"
        className={`mt-[2px] inline-flex h-[15px] w-[15px] shrink-0 items-center justify-center text-[9px] leading-none ${
          tone === "dark" ? "bg-mark text-ink" : "bg-mark text-ink"
        }`}
      >
        ✓
      </span>
      <span
        className={`text-[14px] leading-relaxed ${
          tone === "dark" ? "text-on-dark-muted" : "text-ink-2"
        }`}
      >
        {children}
      </span>
    </li>
  );
}

export function SectionHead({
  eyebrow,
  title,
  body,
  align = "left",
  action,
  tone = "light",
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  body?: string;
  align?: "left" | "center";
  action?: { label: string; href: string };
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${className}`}
    >
      <div className={align === "center" ? "mx-auto max-w-[720px] text-center" : "max-w-[720px]"}>
        <p className={`eyebrow ${tone === "dark" ? "eyebrow--on-dark" : ""}`}>
          {eyebrow}
        </p>
        <h2
          className={`h2 mt-5 ${tone === "dark" ? "text-on-dark" : "text-ink"}`}
        >
          {title}
        </h2>
        {body ? (
          <p
            className={`mt-4 max-w-[560px] text-[15px] leading-relaxed ${
              align === "center" ? "mx-auto" : ""
            } ${tone === "dark" ? "text-on-dark-muted" : "text-muted"}`}
          >
            {body}
          </p>
        ) : null}
      </div>

      {action ? (
        <div className="shrink-0">
          <Link href={action.href} className="btn btn--outline btn--sm">
            {action.label}
          </Link>
        </div>
      ) : null}
    </div>
  );
}

export function StatCell({
  value,
  label,
  detail,
  tone = "light",
}: {
  value: string;
  label: string;
  detail?: string;
  tone?: "light" | "dark";
}) {
  return (
    <div className="px-5 py-6 lg:px-6 lg:py-7">
      <p
        className={`stat-num ${tone === "dark" ? "text-on-dark" : "text-ink"}`}
      >
        {value}
      </p>
      <p
        className={`mt-3 text-[13px] font-medium leading-snug ${
          tone === "dark" ? "text-on-dark" : "text-ink"
        }`}
      >
        {label}
      </p>
      {detail ? (
        <p
          className={`mt-1 text-[12px] leading-snug ${
            tone === "dark" ? "text-on-dark-muted" : "text-faint"
          }`}
        >
          {detail}
        </p>
      ) : null}
    </div>
  );
}

export function Pill({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "ok" | "brand" | "outline" | "dark";
}) {
  return <span className={`chip chip--${tone}`}>{children}</span>;
}
