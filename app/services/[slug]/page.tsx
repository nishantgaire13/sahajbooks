import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { Icon } from "@/components/icons";
import { Breadcrumbs } from "@/components/page-hero";
import { PixelBand } from "@/components/pixel-band";
import { ServiceVisual } from "@/components/service-visual";
import { CheckItem } from "@/components/ui";
import { process, serviceBySlug, services } from "@/lib/content";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
import { site } from "@/lib/site";

type Params = { slug: string };

/** Last phrase of each service name is marked, as on the home features. */
const TITLES: Record<string, ReactNode> = {
  "payroll-rti": (
    <>
      Payroll &amp; RTI <span className="mark">Filing</span>
    </>
  ),
  "bookkeeping-vat": (
    <>
      Bookkeeping &amp; <span className="mark">VAT Returns</span>
    </>
  ),
  "corporation-tax": (
    <>
      Corporation Tax <span className="mark">CT600</span>
    </>
  ),
  "year-end-accounts": (
    <>
      Year-End <span className="mark">Statutory Accounts</span>
    </>
  ),
  "self-assessment": (
    <>
      Self Assessment <span className="mark">SA100</span>
    </>
  ),
  "cis-scheme": (
    <>
      CIS <span className="mark">Construction Scheme</span>
    </>
  ),
  "management-accounts": (
    <>
      Quarterly <span className="mark">Management Accounts</span>
    </>
  ),
};

const DEFAULT_FACTS: ReadonlyArray<readonly [string, string]> = [
  ["Turnaround", "48–72 hours"],
  ["Filed with", "HMRC"],
  ["Contract", "Month to month"],
];

const FACTS: Record<string, ReadonlyArray<readonly [string, string]>> = {
  "year-end-accounts": [
    ["Turnaround", "48–72 hours"],
    ["Filed with", "Companies House + HMRC"],
    ["Contract", "Month to month"],
  ],
  "management-accounts": [
    ["Turnaround", "48–72 hours"],
    ["Delivered", "Quarterly pack"],
    ["Contract", "Month to month"],
  ],
};

export function generateStaticParams(): Params[] {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceBySlug(slug);

  if (!service) {
    return { title: "Service not found" };
  }

  const description = `${service.summary} Fixed fees, ACCA qualified team, filed on time.`;

  return {
    title: service.name,
    description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      type: "article",
      url: `/services/${service.slug}`,
      title: `${service.name} | SahajBooks`,
      description,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${service.name} — SahajBooks`,
        },
      ],
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const service = serviceBySlug(slug);

  if (!service) {
    notFound();
  }

  const schema = serviceSchema(service.slug);
  const related = services
    .filter((entry) => entry.slug !== service.slug)
    .slice(0, 3);

  const index = services.findIndex((entry) => entry.slug === service.slug);
  const previous = services[(index + services.length - 1) % services.length];
  const next = services[(index + 1) % services.length];
  const facts = FACTS[service.slug] ?? DEFAULT_FACTS;

  return (
    <>
      <JsonLd
        data={[
          schema,
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Services", href: "/services" },
            { name: service.name, href: `/services/${service.slug}` },
          ]),
        ].filter(Boolean)}
      />

      {/* ---- hero + fee brief --------------------------------------------- */}
      <section className="svc-hero">
        <div aria-hidden="true" className="svc-hero__wash" />

        <div className="shell svc-hero__inner">
          <div className="svc-hero__copy">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: service.navLabel },
              ]}
            />

            <p className="svc-hero__eyebrow">
              <span className="svc-hero__num">{service.number}</span>
              <span>{service.category}</span>
            </p>

            <h1 className="h-page svc-hero__title">
              {TITLES[service.slug] ?? service.name}
            </h1>

            <p className="svc-hero__tagline">{service.tagline}</p>
            <p className="svc-hero__intro">{service.intro}</p>

            <div className="svc-hero__actions">
              <Link
                href={`/contact?service=${service.slug}`}
                className="btn btn--primary btn--lg"
              >
                Book a free 15-min call
              </Link>
              <Link href="/services" className="btn btn--outline btn--lg">
                All services
              </Link>
            </div>

            <p className="svc-hero__proof">
              <span>ACCA qualified</span>
              <span>Fixed fee agreed upfront</span>
              <span>Reply within one working day</span>
            </p>
          </div>

          <aside
            className="svc-brief"
            aria-label={`${service.name} fee summary`}
          >
            <div className="svc-brief__head">
              <span className="svc-brief__label">Fixed fee</span>
              <span className="svc-brief__cat">{service.category}</span>
            </div>

            <p className="svc-brief__price">
              {service.price.amount ? (
                <>
                  <span className="svc-brief__amount">
                    {service.price.amount}
                  </span>
                  {service.price.unit ? (
                    <span className="svc-brief__unit">
                      {service.price.unit}
                    </span>
                  ) : null}
                </>
              ) : (
                <span className="svc-brief__amount svc-brief__amount--quote">
                  Quoted on scope
                </span>
              )}
            </p>

            <p className="svc-brief__note">{service.price.note}</p>

            <dl className="svc-brief__facts">
              {facts.map(([label, value]) => (
                <div key={label} className="svc-brief__fact">
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            <div className="svc-brief__actions">
              <Link
                href={`/contact?service=${service.slug}`}
                className="btn btn--primary svc-brief__cta"
              >
                Get a quote
              </Link>
              <Link href="/pricing" className="svc-brief__link">
                See all pricing
                <Icon name="arrow" size={12} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* ---- record + scope ----------------------------------------------- */}
      <section className="section svc-overview" aria-labelledby="scope-heading">
        <div className="shell">
          <div className="svc-overview__head">
            <div>
              <p className="eyebrow">Scope of work</p>
              <h2 id="scope-heading" className="h2 svc-overview__title">
                Everything included,{" "}
                <span className="mark">in writing.</span>
              </h2>
            </div>
            <p className="svc-overview__lead">
              An example of the record we keep, and the work the fixed fee
              covers. Scope and price are agreed before anything starts.
            </p>
          </div>

          <div className="svc-overview__grid">
            <div className="svc-overview__visual">
              <div className="svc-stage">
                <div className="svc-stage__inner">
                  <ServiceVisual kind={service.visual} />
                </div>
              </div>
              <p className="svc-overview__caption">
                Illustrative client view. Figures shown are examples.
              </p>
            </div>

            <div className="svc-overview__side">
              <div className="svc-scope">
                <div className="svc-scope__head">
                  <p className="svc-side__label">What we take care of</p>
                  <span className="svc-scope__count">
                    {String(service.scope.length).padStart(2, "0")} included
                  </span>
                </div>
                <ul className="svc-scope__list">
                  {service.scope.map((item) => (
                    <CheckItem key={item}>{item}</CheckItem>
                  ))}
                </ul>
              </div>

              <div className="svc-audience">
                <p className="svc-side__label">Who this is for</p>
                <ul className="svc-audience__list">
                  {service.audience.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---- how it runs -------------------------------------------------- */}
      <div className="bg-paper text-dark">
        <PixelBand rows={4} cols={160} className="text-dark" />
      </div>

      <section className="svc-flow" aria-labelledby="flow-heading">
        <div className="shell section">
          <div className="svc-flow__head">
            <div>
              <p className="eyebrow eyebrow--on-dark">How it runs</p>
              <h2 id="flow-heading" className="h2 svc-flow__title">
                From first upload to{" "}
                <span className="mark">filed with HMRC.</span>
              </h2>
            </div>
            <p className="svc-flow__lead">
              The same four steps run behind every service, so no deadline
              depends on memory.
            </p>
          </div>

          <ol className="svc-flow__steps">
            {process.map((step) => (
              <li key={step.step} className="svc-flow__step">
                <span className="svc-flow__dot" aria-hidden="true" />
                <span className="svc-flow__num">{step.step}</span>
                <h3 className="svc-flow__step-title">{step.title}</h3>
                <p className="svc-flow__step-body">{step.body}</p>
              </li>
            ))}
          </ol>

          <div className="svc-flow__foot">
            <p>
              Questions about scope, software or handover from another firm?
            </p>
            <Link href="/contact" className="btn btn--on-dark btn--sm">
              Ask an accountant
            </Link>
          </div>
        </div>
      </section>

      <div className="bg-paper text-dark">
        <PixelBand rows={4} cols={160} flip className="text-dark" />
      </div>

      {/* ---- related + pager ---------------------------------------------- */}
      <section className="section svc-more" aria-labelledby="more-heading">
        <div className="shell">
          <div className="svc-more__head">
            <div>
              <p className="eyebrow">Often taken together</p>
              <h2 id="more-heading" className="h2 mt-4">
                Pairs well with these.
              </h2>
            </div>
            <Link href="/services" className="link-arrow shrink-0">
              All seven services
            </Link>
          </div>

          <div className="svc-related">
            {related.map((entry) => (
              <Link
                key={entry.slug}
                href={`/services/${entry.slug}`}
                className="svc-related__card"
              >
                <div className="svc-related__top">
                  <span className="svc-related__num">{entry.number}</span>
                  <span className="svc-related__cat">{entry.category}</span>
                  <span className="svc-related__arrow" aria-hidden="true">
                    <Icon name="arrow" size={13} />
                  </span>
                </div>
                <h3 className="svc-related__name">{entry.name}</h3>
                <p className="svc-related__body">{entry.summary}</p>
                <div className="svc-related__foot">
                  <span className="svc-related__price">
                    {entry.price.amount
                      ? `From ${entry.price.amount}`
                      : "Fixed fee"}
                    <em>{entry.price.unit ?? "quoted on scope"}</em>
                  </span>
                  <span className="svc-related__link">View service</span>
                </div>
              </Link>
            ))}
          </div>

          <nav aria-label="Service pagination" className="svc-pager">
            <Link
              href={`/services/${previous.slug}`}
              className="svc-pager__link svc-pager__link--prev"
            >
              <span className="svc-pager__dir">
                <Icon name="arrow" size={12} />
                Previous
              </span>
              <span className="svc-pager__name">{previous.navLabel}</span>
            </Link>

            <Link href="/services" className="svc-pager__all">
              All services
            </Link>

            <Link
              href={`/services/${next.slug}`}
              className="svc-pager__link svc-pager__link--next"
            >
              <span className="svc-pager__dir">
                Next
                <Icon name="arrow" size={12} />
              </span>
              <span className="svc-pager__name">{next.navLabel}</span>
            </Link>
          </nav>
        </div>
      </section>

      <CtaBand
        eyebrow="Ready when you are"
        title={
          <>
            {service.navLabel},{" "}
            <span className="whitespace-nowrap">quoted and filed.</span>
          </>
        }
        body={`Fixed fee, agreed before any work starts. ${site.name} replies to every enquiry within one working day.`}
        primaryLabel="Book a free 15-min call"
        secondaryHref="/pricing"
        secondaryLabel="See pricing"
        footnote="ACCA qualified · No contract"
      />
    </>
  );
}
