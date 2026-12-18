import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { HeroField } from "@/components/hero-field";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: readonly Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      <ol className="mono flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] uppercase tracking-[0.1em] text-faint">
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-2">
            {index > 0 ? (
              <span aria-hidden="true" className="text-line-2">
                /
              </span>
            ) : null}
            {item.href ? (
              <Link
                href={item.href}
                className="transition-colors hover:text-ink"
              >
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({
  breadcrumbs,
  eyebrow,
  title,
  body,
  aside,
  visual,
  band,
  children,
  align = "left",
  field = false,
}: {
  breadcrumbs?: readonly Crumb[];
  eyebrow?: string;
  title: ReactNode;
  body?: ReactNode;
  aside?: ReactNode;
  /** Illustration shown beside the copy on wide screens. */
  visual?: ReactNode;
  /** Wide artwork shown under the copy, still inside the hero. */
  band?: ReactNode;
  children?: ReactNode;
  align?: "left" | "center";
  /** Replace the hairline dot grid with the interactive pixel field. */
  field?: boolean;
}) {
  const centered = align === "center";

  return (
    <section
      className={`relative isolate overflow-hidden border-b border-line${
        field ? " pagehero--field" : ""
      }`}
    >
      {field ? (
        <>
          <HeroField variant="center" />
          <span aria-hidden="true" className="pagehero-bloom" />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="dotgrid--faint absolute inset-0 opacity-80 fade-b"
        />
      )}

      <div
        className={`shell page-hero__inner relative z-10 ${
          centered
            ? field
              ? "flex min-h-[400px] flex-col justify-center pb-16 pt-14 lg:min-h-[552px] lg:pb-20 lg:pt-20"
              : "pb-14 pt-12 lg:pb-16 lg:pt-14"
            : `grid gap-10 pt-10 lg:gap-16 lg:pt-12 ${
                band ? "pb-8 lg:pb-10" : "pb-14 lg:pb-16"
              } ${
                visual
                  ? "lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:items-center"
                  : ""
              }${aside ? " lg:grid-cols-[minmax(0,1fr)_352px]" : ""}`
        }`}
      >
        <div className={centered ? "mx-auto max-w-[840px] text-center" : ""}>
          {breadcrumbs ? (
            <div className={centered ? "flex justify-center" : ""}>
              <Breadcrumbs items={breadcrumbs} />
            </div>
          ) : null}

          {eyebrow ? (
            <p className={`eyebrow ${breadcrumbs ? "mt-7" : ""}`}>{eyebrow}</p>
          ) : null}

          <h1
            className={`h-page mt-5 text-ink ${
              centered ? "mx-auto max-w-[840px]" : "max-w-[780px]"
            }`}
          >
            {title}
          </h1>

          {body ? (
            <div
              className={`lead mt-5 ${
                centered ? "mx-auto max-w-[620px]" : "max-w-[580px]"
              }`}
            >
              {body}
            </div>
          ) : null}

          {children ? (
            <div className={centered ? "mt-7 flex flex-col items-center" : ""}>
              {children}
            </div>
          ) : null}
        </div>

        {aside ? (
          <div className="relative lg:pt-9">
            {/* Infisical's gradient-band-behind-a-card: the plate stays at full
                strength and the panel overlaps it, leaving a coloured edge. */}
            <div
              aria-hidden="true"
              className="grad-plate grad-plate--panel pointer-events-none absolute -inset-x-2.5 -bottom-2.5 top-0 overflow-hidden"
            >
              <Image
                src="/images/gradient/certificates.webp"
                alt=""
                fill
                sizes="400px"
                className="object-cover"
              />
            </div>
            <div className="relative">{aside}</div>
          </div>
        ) : null}

        {visual ? <div className="relative min-w-0">{visual}</div> : null}
      </div>

      {band ? (
        <div className="shell relative z-10 pb-10 lg:pb-14">{band}</div>
      ) : null}
    </section>
  );
}

export function SidePanel({
  label,
  children,
  tone = "light",
}: {
  label: string;
  children: ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <div
      className={`border p-5 ${
        tone === "dark"
          ? "border-dark-line bg-dark-2 text-on-dark"
          : "border-line-2 bg-paper shadow-[0_18px_40px_-28px_rgba(10,15,11,0.45)]"
      }`}
    >
      <p
        className={`mono text-[10px] uppercase tracking-[0.1em] ${
          tone === "dark" ? "text-on-dark-muted" : "text-faint"
        }`}
      >
        {label}
      </p>
      <div className="mt-4">{children}</div>
    </div>
  );
}
