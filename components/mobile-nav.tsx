"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { ThemeToggle } from "@/components/theme-toggle";

type NavItem = { label: string; href: string };
type ServiceLink = { label: string; href: string; meta: string };

export function MobileNav({
  items,
  serviceLinks,
}: {
  items: readonly NavItem[];
  serviceLinks: readonly ServiceLink[];
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    panelRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <div className="flex items-center gap-1.5">
        <ThemeToggle compact />
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-2 flex h-10 w-10 items-center justify-center text-ink"
        >
          <span className="relative block h-3 w-5">
            <span
              className={`absolute left-0 block h-[1.5px] w-5 bg-current transition-transform duration-200 ${
                open ? "top-[5.5px] rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 block h-[1.5px] w-5 bg-current transition-transform duration-200 ${
                open ? "top-[5.5px] -rotate-45" : "top-[11px]"
              }`}
            />
          </span>
        </button>
      </div>

      <div
        id="mobile-menu"
        ref={panelRef}
        tabIndex={-1}
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-14 z-40 overflow-y-auto border-t border-line bg-paper outline-none"
      >
        <nav aria-label="Mobile" className="shell py-6">
          <ul className="border-t border-line">
            {items.map((item) => (
              <li key={item.href} className="border-b border-line">
                <Link
                  href={item.href}
                  className="flex items-center justify-between py-4 text-[19px] font-medium tracking-[-0.02em]"
                >
                  {item.label}
                  <span aria-hidden="true" className="text-faint">
                    ›
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <p className="mono-label mt-7 mb-3">Services</p>
          <ul className="grid gap-px border border-line bg-line">
            {serviceLinks.map((service) => (
              <li key={service.href} className="bg-paper">
                <Link href={service.href} className="block px-4 py-3">
                  <span className="block text-[14px] font-medium">{service.label}</span>
                  <span className="mt-0.5 block text-[11px] text-faint">{service.meta}</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-2.5">
            <Link href="/contact" className="btn btn--primary w-full">
              Book a free 15-min call
            </Link>
            <a href="mailto:sahajbooks10@gmail.com" className="btn btn--outline w-full">
              Email an accountant
            </a>
          </div>
        </nav>
      </div>
    </div>
  );
}
