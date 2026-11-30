"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = { label: string; href: string };
type ServiceLink = { label: string; href: string; meta: string };

export function NavLinks({
  items,
  serviceLinks,
}: {
  items: readonly NavItem[];
  serviceLinks: readonly ServiceLink[];
}) {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <ul className="flex items-center gap-0.5">
      {items.map((item) =>
        item.href === "/services" ? (
          <li key={item.href} className="group relative">
            <Link
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`nav-link inline-flex items-center gap-1.5 ${
                isActive(item.href) ? "nav-link--active" : ""
              }`}
            >
              {item.label}
              <svg
                width="9"
                height="6"
                viewBox="0 0 9 6"
                aria-hidden="true"
                className="translate-y-px opacity-60 transition-transform duration-150 group-hover:rotate-180"
              >
                <path d="M0 0h9L4.5 6z" fill="currentColor" />
              </svg>
            </Link>

            <div className="pointer-events-none absolute left-1/2 top-full z-50 w-[540px] -translate-x-1/2 pt-2 opacity-0 transition-opacity duration-150 group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100">
              <div className="border border-line-2 bg-paper shadow-[0_28px_60px_-32px_rgba(9,20,13,0.35)]">
                <div className="grid grid-cols-2">
                  {serviceLinks.map((service, i) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      className={`group/item flex items-start gap-3 border-line px-4 py-3 transition-colors hover:bg-paper-2 ${
                        i < serviceLinks.length - 2 ? "border-b" : ""
                      } ${i % 2 === 0 ? "border-r" : ""}`}
                    >
                      <span className="mono mt-0.5 text-[10px] text-faint">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[13px] font-medium leading-snug tracking-[-0.01em]">
                          {service.label}
                        </span>
                        <span className="mt-0.5 block text-[11px] leading-snug text-faint">
                          {service.meta}
                        </span>
                      </span>
                    </Link>
                  ))}
                </div>
                <Link
                  href="/services"
                  className="flex items-center justify-between border-t border-line bg-paper-2 px-4 py-2.5 text-[12px] font-medium transition-colors hover:bg-paper-3"
                >
                  All seven services
                  <span aria-hidden="true">›</span>
                </Link>
              </div>
            </div>
          </li>
        ) : (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`nav-link ${isActive(item.href) ? "nav-link--active" : ""}`}
            >
              {item.label}
            </Link>
          </li>
        ),
      )}
    </ul>
  );
}
