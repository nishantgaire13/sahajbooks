import Link from "next/link";

import { services } from "@/lib/content";

export const metadata = {
  title: "Page not found",
  description: "That page does not exist. Browse services, pricing or get in touch.",
  robots: { index: false, follow: true },
};

const links = [
  { label: "Services", href: "/services", meta: "All seven compliance services" },
  { label: "Pricing", href: "/pricing", meta: "Fixed fees from £100 a month" },
  { label: "About", href: "/about", meta: "ACCA qualified, UK focused" },
  { label: "Contact", href: "/contact", meta: "Reply within one working day" },
];

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="dotgrid--faint absolute inset-0 opacity-80 fade-b"
      />

      <div className="shell relative py-20 lg:py-28">
        <p className="mono text-[10px] uppercase tracking-[0.1em] text-faint">
          Error 404
        </p>

        <h1 className="h-page mt-5 max-w-[720px]">
          This page has been{" "}
          <span className="mark">filed elsewhere.</span>
        </h1>

        <p className="lead mt-5 max-w-[520px]">
          The link you followed does not exist any more. Nothing is lost — pick
          up from one of these instead, or email us and we will point you to it.
        </p>

        <div className="btn-group mt-8">
          <Link href="/" className="btn btn--primary">
            Back to home
          </Link>
          <Link href="/contact" className="btn btn--outline">
            Contact us
          </Link>
        </div>

        <div className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group flex flex-col justify-between gap-6 bg-paper p-5 transition-colors hover:bg-paper-2"
            >
              <div>
                <div className="flex items-start justify-between">
                  <h2 className="text-[15px] font-medium tracking-[-0.015em]">
                    {link.label}
                  </h2>
                  <span
                    aria-hidden="true"
                    className="text-[13px] text-faint transition-transform group-hover:translate-x-0.5"
                  >
                    ›
                  </span>
                </div>
                <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                  {link.meta}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <p className="mono mt-10 text-[10px] uppercase tracking-[0.1em] text-faint">
          Popular: {services.slice(0, 3).map((service) => service.navLabel).join(" · ")}
        </p>
      </div>
    </section>
  );
}
