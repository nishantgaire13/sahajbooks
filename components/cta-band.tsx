import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export function CtaBand({
  eyebrow = "Get started",
  title,
  body,
  primaryHref = "/contact",
  primaryLabel = "Book a free 15-min call",
  secondaryHref = "/pricing",
  secondaryLabel = "See pricing",
  footnote,
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  body?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  footnote?: string;
  className?: string;
}) {
  return (
    <section
      className={`cta-band relative isolate overflow-hidden border-t border-line bg-mark${
        className ? ` ${className}` : ""
      }`}
    >
      <div
        aria-hidden="true"
        className="grad-plate grad-plate--cta absolute inset-0 -z-10"
      >
        <Image
          src="/images/gradient/cta.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-white/15" />
      </div>

      <div className="shell relative py-16 text-center lg:py-24">
        <p className="mono-label text-ink/70">{eyebrow}</p>
        <h2 className="h-page mx-auto mt-4 max-w-[640px] text-ink">{title}</h2>
        {body ? (
          <p className="cta-band__body mx-auto mt-4 max-w-[520px] text-[15px] leading-relaxed text-ink-2">
            {body}
          </p>
        ) : null}

        <div className="cta-band__actions btn-group btn-group--block mt-8 justify-center">
          <Link href={primaryHref} className="btn btn--primary btn--lg">
            {primaryLabel}
          </Link>
          <Link
            href={secondaryHref}
            className="btn btn--on-dark btn--lg"
          >
            {secondaryLabel}
          </Link>
        </div>

        {footnote ? (
          <p className="cta-band__foot mono mt-6 text-[10px] uppercase tracking-[0.1em] text-ink/60">
            {footnote}
          </p>
        ) : null}
      </div>
    </section>
  );
}
