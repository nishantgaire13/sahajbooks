import Link from "next/link";
import { Logo } from "@/components/logo";
import { NavLinks } from "@/components/nav-links";
import { MobileNav } from "@/components/mobile-nav";
import { ThemeToggle } from "@/components/theme-toggle";
import { nav } from "@/lib/site";
import { services } from "@/lib/content";

const serviceLinks = services.map((service) => ({
  label: service.navLabel,
  href: `/services/${service.slug}`,
  meta: service.category,
}));

export function SiteHeader() {
  return (
    <header className="relative z-50 border-b border-line bg-paper">
      <div className="shell flex h-14 items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-9">
          <Logo />

          <nav aria-label="Primary" className="hidden lg:block">
            <NavLinks items={nav} serviceLinks={serviceLinks} />
          </nav>
        </div>

        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <ThemeToggle />
          <Link href="/contact" className="btn btn--secondary btn--sm">
            Free 15-min call
          </Link>
          <Link href="/contact" className="btn btn--primary btn--sm">
            Get started
          </Link>
        </div>

        <MobileNav items={nav} serviceLinks={serviceLinks} />
      </div>
    </header>
  );
}
