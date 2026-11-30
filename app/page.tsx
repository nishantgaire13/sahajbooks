import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";

import { ComplianceFlow } from "@/components/compliance-flow";
import { CtaBand } from "@/components/cta-band";
import { HeroConsole } from "@/components/hero-console";
import { HeroField } from "@/components/hero-field";
import { LogoRail } from "@/components/logo-rail";
import { PixelBand } from "@/components/pixel-band";
import { FrameHeading, SectionBreak } from "@/components/section-break";
import { ServiceVisual } from "@/components/service-visual";
import { TestimonialsGrid } from "@/components/testimonials-grid";
import { CheckItem, SectionHead } from "@/components/ui";
import { JsonLd } from "@/components/json-ld";
import { Icon, type IconName } from "@/components/icons";
import {
  comparison,
  process,
  serviceBySlug,
  services,
  stats,
  type Service,
} from "@/lib/content";
import { faqSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "SahajBooks — UK accounting and compliance, handled end to end",
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
};

function FeatureBlock({
  service,
  markText,
  reverse = false,
}: {
  service: Service;
  markText: string;
  reverse?: boolean;
}) {
  const [before, after] = service.tagline.split(markText);

  return (
    <div className={`feature ${reverse ? "feature--reverse" : ""}`}>
      <div className="feature__copy">
        <div className="feature__meta">
          <p className="eyebrow">
            {service.number} — {service.category}
          </p>
          <span className="feature__price">
            from {service.price.amount ?? "fixed fee"}{" "}
            {service.price.unit ?? ""}
          </span>
        </div>

        <h3 className="feature__title">
          {before}
          <span className="mark">{markText}</span>
          {after}
        </h3>

        <p className="feature__body">{service.intro}</p>

        <ul className="feature__list">
          {service.scope.slice(0, 3).map((item) => (
            <CheckItem key={item}>{item}</CheckItem>
          ))}
        </ul>

        <div className="feature__actions">
          <Link href={`/services/${service.slug}`} className="link-arrow">
            Explore {service.navLabel.toLowerCase()}
          </Link>
        </div>
      </div>

      <div className="feature__stage">
        <div className="feature__stage-inner">
          <ServiceVisual kind={service.visual} />
        </div>
      </div>
    </div>
  );
}

/* The three featured services get their own blocks; these four complete the set. */
const COVER_SLUGS = [
  "corporation-tax",
  "self-assessment",
  "cis-scheme",
  "management-accounts",
];

const coverServices = COVER_SLUGS.map((slug) => serviceBySlug(slug)!);

const coverIcons: Record<string, IconName> = {
  "corporation-tax": "folder",
  "self-assessment": "receipt",
  "cis-scheme": "users",
  "management-accounts": "chart",
};

const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

/* Illustrative on-time rate per month; the December bar is the current month. */
const FILING = [88, 94, 97, 92, 99, 96, 100, 95, 98, 99, 97, 100];

const STEP_TONES = [
  { tone: "#2f7d4f", soft: "#e7f6dd" },
  { tone: "#2f6f96", soft: "#e3f0f8" },
  { tone: "#9a6a2f", soft: "#f8efdd" },
  { tone: "#6b4f9c", soft: "#eee7f8" },
];

export default function HomePage() {
  const bookkeeping = services[1];
  const payroll = services[0];
  const yearEnd = services[3];

  return (
    <>
      <JsonLd
        data={[
          faqSchema,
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

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden border-b border-line">
        <HeroField />

        <div className="shell relative z-10 pb-16 pt-12 lg:pb-20 lg:pt-16">
          <div className="mx-auto max-w-[900px] text-center">
            <h1 className="h-hero mx-auto max-w-[900px]">
              Accounting and Finance solutions to your business
            </h1>

            <p className="lead mx-auto mt-6 max-w-[560px]">
              Payroll, bookkeeping, VAT and corporation tax run remotely by an
              ACCA qualified team.
            </p>

            <div className="btn-group mt-8 justify-center">
              <Link href="/contact" className="btn btn--primary btn--lg">
                Book a free 15-min call
              </Link>
              <Link href="/pricing" className="btn btn--secondary btn--lg">
                See pricing
              </Link>
            </div>
          </div>

          <div className="hero-stage">
            <HeroConsole />
          </div>
        </div>
      </section>

      {/* ================= INTEGRATIONS STRIP ================= */}
      <div className="relative isolate overflow-hidden border-y border-line bg-paper">
        <div className="shell py-5">
          <LogoRail />
        </div>
        <span aria-hidden="true" className="grain-layer" />
      </div>

      {/* ================= SERVICES INTRO ================= */}
      <SectionBreak label="Services" />

      <section
        className="service-section"
        aria-labelledby="services-heading"
      >
        <div className="service-intro">
          <div className="service-intro__band">
            <div className="shell">
              <FrameHeading className="service-intro__frame">
                <h2 id="services-heading" className="h-section">
                  Seven services. One team.
                  <span className="block">
                    <span className="mark">Every deadline met.</span>
                  </span>
                </h2>
              </FrameHeading>
            </div>
          </div>

          <div className="shell">
            <p className="service-intro__body">
              Everything your business needs to stay on the right side of HMRC,
              under one fixed monthly engagement. No hand-offs, no hidden fees,
              no surprises on the invoice.
            </p>
            <div className="service-intro__actions">
              <Link href="/services" className="btn btn--primary btn--lg">
                Explore all services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FEATURE: BOOKKEEPING ================= */}
      <section id="bookkeeping" className="section-tight border-t border-line">
        <div className="shell">
          <FeatureBlock
            service={bookkeeping}
            markText="VAT filed every quarter"
          />
        </div>
      </section>

      {/* ================= DARK: COMPLIANCE FLOW ================= */}
      <div className="bg-paper text-[#111111]">
        <PixelBand rows={4} cols={160} className="text-[#111111]" />
      </div>

      <ComplianceFlow />

      <div className="bg-paper text-[#111111]">
        <PixelBand rows={4} cols={160} flip className="text-[#111111]" />
      </div>

      {/* ================= FEATURE: PAYROLL ================= */}
      <section id="payroll" className="section-tight">
        <div className="shell">
          <FeatureBlock
            service={payroll}
            markText="every pay period"
            reverse
          />
        </div>
      </section>

      {/* ================= FEATURE: YEAR-END ================= */}
      <section id="year-end" className="section-tight border-t border-line">
        <div className="shell">
          <FeatureBlock service={yearEnd} markText="signed and filed" />
        </div>
      </section>

      {/* ================= REMAINING SERVICES ================= */}
      <section className="section-tight pb-16">
        <div className="shell">
          <div className="flex flex-col gap-4 border-t border-line pt-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">Also covered</p>
              <h2 className="h3 mt-4">The rest of the compliance stack.</h2>
            </div>
            <Link href="/services" className="link-arrow shrink-0">
              All seven services
            </Link>
          </div>

          <div className="cover__grid">
            {coverServices.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="cover-card"
              >
                <div className="cover-card__top">
                  <span className="cover-card__icon">
                    <Icon name={coverIcons[service.slug] ?? "book"} size={15} />
                  </span>
                  <span className="cover-card__num">{service.number}</span>
                </div>
                <h3 className="cover-card__title">{service.name}</h3>
                <p className="cover-card__body">{service.summary}</p>
                <span className="cover-card__foot">
                  <span className="cover-card__price">
                    {service.price.amount ? (
                      <>
                        From {service.price.amount}
                        <em>{service.price.unit?.replace("per ", "/")}</em>
                      </>
                    ) : (
                      "Fixed fee"
                    )}
                  </span>
                  <span className="cover-card__arrow" aria-hidden="true">
                    <Icon name="arrow" size={13} />
                  </span>
                </span>
              </Link>
            ))}
          </div>

          <Link href="/pricing" className="bundle">
            <span className="bundle__glow" aria-hidden="true" />
            <span className="bundle__grid" aria-hidden="true" />
            <span className="bundle__copy">
              <span className="bundle__eyebrow">Bundle everything</span>
              <span className="bundle__title">
                All seven services, one monthly plan.
              </span>
              <span className="bundle__body">
                Books, payroll, VAT, CT600, year-end, self-assessment and CIS
                under a single engagement — at a lower combined rate.
              </span>
            </span>
            <span className="bundle__side">
              <span className="bundle__price">
                £150<em>/mo</em>
              </span>
              <span className="bundle__cta">
                See plans
                <Icon name="arrow" size={12} />
              </span>
            </span>
          </Link>
        </div>
      </section>

      {/* ================= TRACK RECORD ================= */}
      <section className="border-y border-line bg-paper-2">
        <div className="shell section">
          <SectionHead
            eyebrow="Track record"
            title={
              <>
                Built for UK businesses,{" "}
                <span className="mark">delivered from Kathmandu.</span>
              </>
            }
            body="Remote delivery at a fraction of UK firm prices, with the same accuracy and compliance standards your business is entitled to."
            action={{ label: "Why SahajBooks", href: "/about" }}
          />

          <div className="record">
            <div className="record__stats">
              {stats.map((stat) => (
                <div className="record__stat" key={stat.label}>
                  <span className="record__num">{stat.value}</span>
                  <p className="record__label">{stat.label}</p>
                  <p className="record__detail">{stat.detail}</p>
                </div>
              ))}
            </div>

            <div className="record__panel">
              <div className="record__head">
                <span className="record__live">
                  <i />
                  Filing ledger
                </span>
                <span className="mono record__head-note">
                  Trailing 12 months · all HMRC submissions
                </span>
                <span className="chip chip--ok record__head-chip">
                  No missed deadlines
                </span>
              </div>

              <div className="record__body">
                <div className="record__filings">
                  <div className="record__filings-head">
                    <div>
                      <p className="mono record__kicker">On-time filing rate</p>
                      <p className="record__big">
                        99<span>%</span>
                      </p>
                    </div>
                    <p className="record__note">
                      Every filing submitted before its deadline, month after
                      month.
                    </p>
                  </div>

                  <div className="record__chart" aria-hidden="true">
                    <span className="record__rule" />
                    <div className="record__bars">
                      {FILING.map((value, index) => (
                        <div className="record__bar" key={`${MONTHS[index]}-${index}`}>
                          <span className="record__bar-track">
                            <span
                              className={`record__bar-fill${
                                index === 11 ? " record__bar-fill--now" : ""
                              }`}
                              style={{
                                height: `${value}%`,
                                animationDelay: `${index * 55}ms`,
                              }}
                            />
                          </span>
                          <em>{MONTHS[index]}</em>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="record__cost">
                  <p className="mono record__kicker">Typical engagement</p>
                  <div className="record__price">
                    <b>£1,200</b>
                    <span>/year</span>
                  </div>
                  <p className="record__cost-note">
                    Books, VAT and year-end accounts. A typical UK firm charges
                    £3,600 for the same scope.
                  </p>

                  <div className="record__compare">
                    <div className="record__row record__row--us">
                      <span>SahajBooks</span>
                      <i aria-hidden="true">
                        <b style={{ width: "33%" }} />
                      </i>
                      <em>£1,200</em>
                    </div>
                    <div className="record__row">
                      <span>Typical UK firm</span>
                      <i aria-hidden="true">
                        <b style={{ width: "100%" }} />
                      </i>
                      <em className="record__row-strike">£3,600</em>
                    </div>
                  </div>

                  <p className="record__save">
                    Average saving <b>£2,400</b> a year
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= COMPARISON ================= */}
      <section className="section">
        <div className="shell">
          <SectionHead
            eyebrow="Why SahajBooks"
            title={
              <>
                The better way to handle{" "}
                <span className="mark">your UK compliance.</span>
              </>
            }
            body="One setup, no hidden fees, a dedicated contact. Everything you need without overpaying a UK firm."
          />

          <div className="versus">
            <div className="versus__card versus__card--us">
              <span className="versus__sheen" aria-hidden="true" />
              <div className="versus__head">
                <span className="versus__name">SahajBooks</span>
                <span className="versus__tag">Recommended</span>
              </div>
              <p className="versus__lead">
                One team, one fixed fee, every deadline covered.
              </p>
              <ul className="versus__list">
                {comparison.map((row) => (
                  <li key={row.feature}>
                    <span className="versus__mark versus__mark--yes">
                      <Icon name="check" size={10} strokeWidth={2.6} />
                    </span>
                    <span className="versus__feature">{row.feature}</span>
                    <b>{row.us}</b>
                  </li>
                ))}
              </ul>
              <div className="versus__foot">
                <Link href="/pricing" className="versus__cta">
                  See pricing
                  <Icon name="arrow" size={12} />
                </Link>
                <span className="mono versus__fine">
                  No contract · fixed monthly fee
                </span>
              </div>
            </div>

            <div className="versus__card versus__card--them">
              <div className="versus__head">
                <span className="versus__name">Typical UK firm</span>
                <span className="versus__tag versus__tag--muted">
                  For comparison
                </span>
              </div>
              <p className="versus__lead">
                Hourly billing, rotating contacts, longer waits.
              </p>
              <ul className="versus__list">
                {comparison.map((row) => (
                  <li key={row.feature}>
                    <span className="versus__mark versus__mark--no" aria-hidden="true">
                      ×
                    </span>
                    <span className="versus__feature">{row.feature}</span>
                    <b>{row.them}</b>
                  </li>
                ))}
              </ul>
              <p className="mono versus__fine versus__fine--end">
                Based on quotes for comparable scope, 2025
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="stories relative isolate overflow-hidden border-t border-line bg-paper-2">
        <div aria-hidden="true" className="stories__bloom">
          <i />
          <i />
          <i />
        </div>

        <div className="shell section relative z-10">
          <SectionHead
            eyebrow="Customer stories"
            title={
              <>
                What UK clients say about{" "}
                <span className="mark">working with us.</span>
              </>
            }
            body="UK businesses trust SahajBooks to handle their compliance cleanly and on time."
          />

          <div className="stories__grid">
            <TestimonialsGrid />
          </div>
        </div>
      </section>

      {/* ================= PROCESS ================= */}
      <section className="border-t border-line">
        <div className="shell section">
          <SectionHead
            eyebrow="How we work"
            title={
              <>
                From onboarding to filed,{" "}
                <span className="mark">in four steps.</span>
              </>
            }
            action={{ label: "Meet the team", href: "/about" }}
          />

          <ol className="steps">
            {process.map((step, index) => {
              const tone = STEP_TONES[index];
              return (
                <li
                  className="steps__item"
                  key={step.step}
                  style={
                    {
                      "--tone": tone.tone,
                      "--tone-soft": tone.soft,
                    } as CSSProperties
                  }
                >
                  <span className="steps__dot" aria-hidden="true" />
                  <span className="steps__num">{step.step}</span>
                  <h3 className="steps__title">{step.title}</h3>
                  <p className="steps__body">{step.body}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <CtaBand
        eyebrow="Get started today"
        title={
          <>
            Clean books. <span className="whitespace-nowrap">Zero stress.</span>
          </>
        }
        body="Join UK businesses already working with SahajBooks. A free 15-minute call with a qualified ACCA accountant, no pressure and no obligation."
        footnote="No contract required · ACCA qualified team · Reply within 24 hours"
      />
    </>
  );
}
