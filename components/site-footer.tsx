import Link from "next/link";
import { Logo } from "@/components/logo";
import { site } from "@/lib/site";
import { services } from "@/lib/content";

const companyLinks = [
  { label: "About us", href: "/about" },
  { label: "How it works", href: "/about#how-we-work" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

const legalLinks = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms of service", href: "/terms" },
  { label: "Cookies", href: "/privacy#cookies" },
  { label: "Your rights (GDPR)", href: "/privacy#your-rights" },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-paper">
      <div className="shell py-12 lg:py-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 lg:grid-cols-12 lg:gap-x-8">
          <div className="col-span-2 md:col-span-4 lg:col-span-4">
            <Logo />
            <p className="mt-4 max-w-[320px] text-[13px] leading-relaxed text-muted">
              Clean books. Zero stress. UK accounting and compliance handled remotely
              from Kathmandu by an ACCA qualified team.
            </p>

            <div className="mt-5 space-y-1.5 text-[13px]">
              <a
                href={`mailto:${site.email}`}
                className="block w-fit link-quiet"
              >
                {site.email}
              </a>
              <a
                href={`tel:${site.phoneHref}`}
                className="block w-fit font-mono text-[12px] link-quiet"
              >
                {site.phoneDisplay}
              </a>
            </div>

            <p className="mono-label mt-5">
              {site.location} · {site.hours}
            </p>
          </div>

          <div className="lg:col-span-3">
            <h2 className="mono-label mb-3">Services</h2>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-[13px] text-ink-2 transition-colors hover:text-brand-ink"
                  >
                    {service.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="mono-label mb-3">Company</h2>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[13px] text-ink-2 transition-colors hover:text-brand-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="mono-label mb-3">Legal</h2>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[13px] text-ink-2 transition-colors hover:text-brand-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <h2 className="mono-label mb-3">Social</h2>
            <ul className="space-y-2">
              {site.social.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer me"
                    className="text-[13px] text-ink-2 transition-colors hover:text-brand-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="shell flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="mono text-[10px] uppercase tracking-[0.1em] text-faint">
            © {year} SahajBooks · All rights reserved
          </p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <li className="mono text-[10px] uppercase tracking-[0.1em] text-faint">
              ACCA qualified
            </li>
            <li>
              <Link
                href="/privacy"
                className="mono text-[10px] uppercase tracking-[0.1em] text-faint transition-colors hover:text-ink"
              >
                Privacy
              </Link>
            </li>
            <li>
              <Link
                href="/terms"
                className="mono text-[10px] uppercase tracking-[0.1em] text-faint transition-colors hover:text-ink"
              >
                Terms
              </Link>
            </li>
            <li className="flex items-center gap-1.5">
              <span className="inline-block h-1.5 w-1.5 bg-brand" aria-hidden="true" />
              <span className="mono text-[10px] uppercase tracking-[0.1em] text-faint">
                Accepting new clients
              </span>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
