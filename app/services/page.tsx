import type { Metadata } from "next";
import Link from "next/link";

import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { JsonLd } from "@/components/json-ld";
import { ServiceTiles } from "@/components/service-tiles";
import { CheckItem, SectionHead } from "@/components/ui";
import { services } from "@/lib/content";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services — payroll, VAT, accounts and tax",
  description:
    "Seven UK compliance services under one team: payroll and RTI, bookkeeping and VAT, corporation tax, year-end accounts, Self Assessment, CIS and management accounts.",
  alternates: { canonical: "/services" },
  openGraph: {
    url: "/services",
    title: "Services — payroll, VAT, accounts and tax | SahajBooks",
    description:
      "Every UK filing your business needs, handled by one ACCA qualified team on a fixed fee.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "SahajBooks services — payroll, VAT, accounts and tax",
      },
    ],
  },
};

const BUYING_OPTIONS = [
  {
    number: "01",
    title: "A single service",
    body: "Take only what you need this quarter — payroll, VAT, or a one-off return — at that service's fixed price.",
    items: [
      "Fixed fee agreed upfront",
      "No minimum term",
      "Same accountant every filing",
    ],
    meta: "from £100/mo",
  },
  {
    number: "02",
    title: "A bundled plan",
    body: "Combine bookkeeping, VAT and payroll into one monthly invoice, at a lower combined rate than buying separately.",
    items: [
      "Everything on one monthly invoice",
      "One deadline calendar across filings",
      "Month-to-month, cancel any time",
    ],
    meta: "from £150/mo",
  },
  {
    number: "03",
    title: "Bespoke scope",
    body: "Larger payrolls, group structures, CIS volume or firm-to-firm work, scoped and quoted before anything starts.",
    items: [
      "Written scope and fixed quote",
      "Named accountant and cover",
      "Quarterly review of the numbers",
    ],
    meta: "quoted on scope",
  },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Services", href: "/services" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "SahajBooks services",
            itemListElement: services.map((service, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: service.name,
              url: `${site.url}/services/${service.slug}`,
            })),
          },
        ]}
      />

      <PageHero
        align="center"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
        eyebrow="Services"
        title={
          <>
            Everything HMRC asks of you,{" "}
            <span className="mark">handled by one team.</span>
          </>
        }
        body="Seven core services, priced individually or bundled into one monthly fee. Same accountant, same deadline calendar, same standard of work."
      >
        <div className="btn-group justify-center">
          <Link href="/pricing" className="btn btn--primary">
            See plans and prices
          </Link>
          <Link href="/contact" className="btn btn--outline">
            Book a free call
          </Link>
        </div>
        <p className="mono mt-5 text-[10px] uppercase tracking-[0.1em] text-faint">
          Seven services · Fixed fees · ACCA qualified
        </p>
      </PageHero>

      {/* ---- service index ------------------------------------------------ */}
      <section className="relative">
        <div className="shell pb-14 pt-12 lg:pb-20 lg:pt-16">
          <div className="max-w-[620px]">
            <p className="eyebrow">What we run</p>
            <h2 className="h2 mt-5">
              Seven services.{" "}
              <span className="mark">One deadline calendar.</span>
            </h2>
            <p className="mt-4 max-w-[480px] text-[14.5px] leading-relaxed text-muted">
              Pick the filing you need. Every service runs from the same
              workspace, with one accountant and one calendar across all seven.
            </p>
          </div>

          <div className="mt-10 lg:mt-12">
            <ServiceTiles />
          </div>

          <p className="mono mt-8 text-[10px] uppercase tracking-[0.1em] text-faint">
            All fees exclude VAT · 20% is added to every invoice
          </p>
        </div>
      </section>

      {/* ---- how to buy ---------------------------------------------------- */}
      <section className="border-y border-line bg-paper-2">
        <div className="shell section-tight">
          <SectionHead
            align="center"
            eyebrow="How to buy"
            title={
              <>
                Pick one service, or let us{" "}
                <span className="mark">take the whole stack.</span>
              </>
            }
            body="Most clients start with the filings that hurt, then add the rest once the first quarter lands cleanly."
          />

          <div className="svc-buy">
            {BUYING_OPTIONS.map((option) => (
              <div key={option.number} className="svc-buy__item">
                <div className="svc-buy__top">
                  <span className="svc-buy__num">{option.number}</span>
                  <span className="svc-buy__meta">{option.meta}</span>
                </div>
                <h3 className="svc-buy__title">{option.title}</h3>
                <p className="svc-buy__body">{option.body}</p>
                <ul className="svc-buy__list">
                  {option.items.map((item) => (
                    <CheckItem key={item}>{item}</CheckItem>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <Link href="/pricing" className="link-arrow">
              See plans and prices
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Not sure what you need?"
        title={<>Tell us the deadline, we will handle the rest.</>}
        body="A 15-minute call with a qualified ACCA accountant is enough to map your filings and price the work. No pressure, no obligation."
        primaryLabel="Book a free 15-min call"
        secondaryHref="/services/payroll-rti"
        secondaryLabel="Start with payroll"
        footnote="Reply within 24 hours · Fixed fees · No contracts"
      />
    </>
  );
}
