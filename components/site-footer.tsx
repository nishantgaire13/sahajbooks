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
    <footer className="site-footer">
      <div className="shell site-footer__top">
        <div className="site-footer__brand">
          <Logo />
          <p className="site-footer__blurb">
            UK accounting and compliance, run remotely by ACCA qualified
            accountants.
          </p>

          <div className="site-footer__contact">
            <a href={`mailto:${site.email}`} className="site-footer__link">
              {site.email}
            </a>
            <a
              href={`tel:${site.phoneHref}`}
              className="site-footer__link site-footer__link--phone"
            >
              {site.phoneDisplay}
            </a>
          </div>

          <p className="site-footer__meta">
            {site.location} · {site.hours}
          </p>
        </div>

        <nav className="site-footer__nav" aria-label="Footer">
          <div className="site-footer__group site-footer__group--services">
            <h2 className="site-footer__title">Services</h2>
            <ul className="site-footer__list">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="site-footer__link"
                  >
                    {service.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/services" className="site-footer__all">
              All services
            </Link>
          </div>

          <div className="site-footer__group">
            <h2 className="site-footer__title">Company</h2>
            <ul className="site-footer__list">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="site-footer__link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__group">
            <h2 className="site-footer__title">Legal</h2>
            <ul className="site-footer__list">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="site-footer__link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__group">
            <h2 className="site-footer__title">Social</h2>
            <ul className="site-footer__list">
              {site.social.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer me"
                    className="site-footer__link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>

      <div className="site-footer__bottom">
        <div className="shell site-footer__bottom-inner">
          <p className="site-footer__fine">
            © {year} SahajBooks · All rights reserved
          </p>
          <ul className="site-footer__legal">
            <li className="site-footer__fine">ACCA qualified</li>
            <li>
              <Link href="/privacy" className="site-footer__fine-link">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="site-footer__fine-link">
                Terms
              </Link>
            </li>
            <li className="site-footer__status">
              <span className="site-footer__dot" aria-hidden="true" />
              Accepting new clients
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
