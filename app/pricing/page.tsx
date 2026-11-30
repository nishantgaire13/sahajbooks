import type { Metadata } from "next";
import Link from "next/link";

import { CtaBand } from "@/components/cta-band";
import { Illustration } from "@/components/illustration";
import { PageHero } from "@/components/page-hero";
import { JsonLd } from "@/components/json-ld";
import { MtdCheck } from "@/components/mtd-check";
import { PricingPlans } from "@/components/pricing-plans";
import {
  bundles,
  faqs,
  includedWithEveryPlan,
  individualPricing,
} from "@/lib/content";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Pricing: three simple monthly plans",
  description:
    "Three simple monthly plans for UK payroll, bookkeeping, VAT and year-end accounts. Individual services from £100, bundled plans from £150, all excluding VAT.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    url: "/pricing",
    title: "Pricing: three simple monthly plans | SahajBooks",
    description:
      "Three plans. One ACCA team. Every deadline covered. Monthly or annual billing, with no setup fees.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "SahajBooks pricing, three simple monthly plans",
      },
    ],
  },
};

const vatNote = "All prices exclude VAT · UK standard rate of 20% is added";

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={[
          faqSchema,
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Pricing", href: "/pricing" },
          ]),
        ]}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Pricing" },
        ]}
        eyebrow="Pricing"
        title={
          <>
            Simple pricing, <span className="mark">complete compliance.</span>
          </>
        }
        body="Three plans. One ACCA team. Every filing deadline covered."
        visual={
          <Illustration
            className="art--hero"
            src="/images/pricing/card-swipe.webp"
            alt="Illustration of a gloved hand swiping a lime green bank card."
            width={1301}
            height={1141}
            sizes="(min-width: 1024px) 620px, 92vw"
            priority
            wash={false}
          />
        }
      />

      <section className="relative overflow-hidden">
        <div className="shell pb-14 pt-12 lg:pb-16 lg:pt-14">
          <PricingPlans plans={bundles} />
        </div>
      </section>

      <section className="border-y border-line bg-paper-2">
        <div className="shell section-tight">
          <div className="price-split">
            <div className="price-split__aside">
              <p className="eyebrow">Included in every plan</p>
              <h2 className="h2 mt-5">
                One fee, the{" "}
                <span className="mark">whole relationship.</span>
              </h2>
              <p className="price-split__lead">
                A fixed monthly fee covers the relationship, not just the
                filing. Every plan carries the same standard of care.
              </p>
            </div>

            <ul className="price-included">
              {includedWithEveryPlan.map((item) => (
                <li key={item}>
                  <span aria-hidden="true">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="shell price-split">
          <div className="price-split__aside">
            <p className="eyebrow">Single services</p>
            <h2 className="h2 mt-5">
              One job, <span className="mark">quoted plainly.</span>
            </h2>
            <p className="price-split__lead">
              Not ready for a bundle? Every service is available on its own, at
              the same fixed monthly rate.
            </p>
          </div>

          <div className="price-folds">
            <details className="price-fold">
              <summary>
                <span>
                  Individual prices
                  <em>Bookkeeping, VAT, payroll and accounts</em>
                </span>
                <i aria-hidden="true">+</i>
              </summary>

              <div className="price-fold__body">
                <ul className="pricing-rows">
                  {individualPricing.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={`/services/${item.slug}`}
                        className="pricing-row"
                      >
                        <span className="pricing-row__name">
                          {item.name}
                          <em>{item.cadence}</em>
                        </span>
                        <span className="pricing-row__price">
                          {item.amount}
                          <em>{item.unit}</em>
                        </span>
                        <span className="pricing-row__arrow" aria-hidden="true">
                          ›
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="mono mt-4 text-[9.5px] uppercase tracking-[0.08em] text-faint">
                  {vatNote}
                </p>
              </div>
            </details>

            <details id="mtd" className="price-fold scroll-mt-24">
              <summary>
                <span>
                  Making Tax Digital check
                  <em>Do you need MTD for Income Tax?</em>
                </span>
                <i aria-hidden="true">+</i>
              </summary>

              <div className="price-fold__body">
                <p className="mb-5 max-w-[560px] text-[13.5px] leading-relaxed text-muted">
                  MTD for Income Tax applies to individuals with qualifying
                  income over £60,000 from April 2026. Nothing is stored or
                  sent.
                </p>
                <MtdCheck />
              </div>
            </details>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper-2">
        <div className="shell section price-split">
          <div className="price-split__aside">
            <p className="eyebrow">Questions</p>
            <h2 className="h2 mt-5">
              Before you <span className="mark">commit.</span>
            </h2>
            <p className="price-split__lead">
              Still unsure? A 15-minute call costs nothing and usually answers
              more than a page of FAQs.
            </p>
            <Link href="/contact" className="btn btn--outline btn--sm mt-6">
              Ask us directly
            </Link>

            <Illustration
              className="art--aside"
              src="/images/pricing/franklin.webp"
              alt="Illustration of a pie chart in front of a hundred dollar bill."
              width={1227}
              height={848}
              sizes="(min-width: 1024px) 360px, 80vw"
              wash={false}
            />
          </div>

          <div className="pricing-faq">
            {faqs.map((faq) => (
              <details key={faq.q} className="pricing-faq__item">
                <summary>
                  <span>{faq.q}</span>
                  <i aria-hidden="true">+</i>
                </summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Need a custom plan?"
        title={
          <>
            Larger payroll, group structure, or firm-to-firm work?
          </>
        }
        body="We scope non-standard engagements in writing and quote a fixed fee before anything starts. Tell us the shape of the work and we will come back with a number."
        primaryLabel="Get a custom quote"
        secondaryHref="/services"
        secondaryLabel="Browse services"
        footnote="Fixed quote · No obligation · Reply within 24 hours"
      />
    </>
  );
}
