import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CtaBand } from "@/components/cta-band";
import { PageHero, SidePanel } from "@/components/page-hero";
import { PixelBand } from "@/components/pixel-band";
import { ServiceVisual } from "@/components/service-visual";
import { JsonLd } from "@/components/json-ld";
import { CheckItem, SectionHead } from "@/components/ui";
import { process, serviceBySlug, services } from "@/lib/content";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
import { site } from "@/lib/site";

type Params = { slug: string };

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

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.navLabel },
        ]}
        eyebrow={`${service.number} — ${service.category}`}
        title={service.name}
        body={service.tagline}
        aside={
          <SidePanel label="At a glance">
            <p className="mono text-[9px] uppercase tracking-[0.08em] text-faint">
              Fee
            </p>
            <p className="mt-1 flex items-baseline gap-1.5">
              <span className="stat-num">
                {service.price.amount ?? "On scope"}
              </span>
              {service.price.unit ? (
                <span className="text-[12px] text-faint">
                  {service.price.unit}
                </span>
              ) : null}
            </p>
            <p className="mt-2 text-[12px] leading-relaxed text-muted">
              {service.price.note}
            </p>

            <dl className="mt-5 space-y-2.5 border-t border-line pt-4 text-[12px]">
              <div className="flex items-baseline justify-between gap-3">
                <dt className="text-faint">Turnaround</dt>
                <dd className="text-ink">48–72 hours</dd>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <dt className="text-faint">Filed with</dt>
                <dd className="text-ink">
                  {service.visual === "accounts"
                    ? "Companies House + HMRC"
                    : "HMRC"}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <dt className="text-faint">Contract</dt>
                <dd className="text-ink">Month to month</dd>
              </div>
            </dl>

            <Link
              href={`/contact?service=${service.slug}`}
              className="btn btn--primary btn--sm mt-5 w-full"
            >
              Get a quote
            </Link>
            <Link
              href="/pricing"
              className="mt-3 block text-center text-[12px] text-muted underline decoration-line-2 underline-offset-4 transition-colors hover:text-ink"
            >
              See all pricing
            </Link>
          </SidePanel>
        }
      >
        <p className="mt-6 max-w-[600px] text-[15px] leading-relaxed text-ink-2">
          {service.intro}
        </p>

        <div className="btn-group btn-group--block mt-7">
          <Link href="/contact" className="btn btn--primary">
            Book a free 15-min call
          </Link>
          <Link href="/services" className="btn btn--outline">
            All services
          </Link>
        </div>
      </PageHero>

      {/* ---- visual + scope ---------------------------------------------- */}
      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-8">
            <div className="feature__stage service-visual__stage">
              <div className="feature__stage-inner">
                <ServiceVisual kind={service.visual} />
              </div>
            </div>
            <p className="mono mt-3 text-[10px] uppercase tracking-[0.1em] text-faint">
              Illustrative client view · figures shown are examples
            </p>
          </div>

          <div className="lg:col-span-4">
            <p className="eyebrow">Scope of work</p>
            <h2 className="h3 mt-4">What we take care of.</h2>
            <ul className="mt-6 space-y-3 border-t border-line pt-6">
              {service.scope.map((item) => (
                <CheckItem key={item}>{item}</CheckItem>
              ))}
            </ul>

            <div className="mt-8 border border-line bg-paper-2 p-5">
              <p className="mono text-[10px] uppercase tracking-[0.1em] text-faint">
                Who this is for
              </p>
              <ul className="mt-3 space-y-2">
                {service.audience.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[13px] leading-relaxed text-ink-2"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[7px] inline-block h-1 w-1 shrink-0 bg-brand"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---- how it runs -------------------------------------------------- */}
      <div className="bg-paper text-dark">
        <PixelBand rows={4} cols={160} className="text-dark" />
      </div>

      <section className="bg-dark text-on-dark">
        <div className="shell section">
          <SectionHead
            eyebrow="How it runs"
            tone="dark"
            title={
              <>
                From your first upload to{" "}
                <span className="mark">filed with HMRC.</span>
              </>
            }
            body="The same four-step rhythm runs behind every service we deliver, so nothing depends on someone remembering a deadline."
          />

          <ol className="mt-10 grid gap-px border border-dark-line bg-dark-line sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step) => (
              <li key={step.step} className="bg-dark-2 p-6">
                <span className="mono text-[10px] text-on-dark-muted">
                  {step.step}
                </span>
                <h3 className="mt-4 text-[15px] font-medium leading-snug tracking-[-0.015em] text-on-dark">
                  {step.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-on-dark-muted">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-col gap-3 border-t border-dark-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[13px] text-on-dark-muted">
              Questions about scope, software or handover from another firm?
            </p>
            <Link href="/contact" className="btn btn--on-dark btn--sm w-fit">
              Ask an accountant
            </Link>
          </div>
        </div>
      </section>

      <div className="bg-paper text-dark">
        <PixelBand rows={4} cols={160} flip className="text-dark" />
      </div>

      {/* ---- related ------------------------------------------------------ */}
      <section className="section">
        <div className="shell">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">Often taken together</p>
              <h2 className="h3 mt-4">Pairs well with these.</h2>
            </div>
            <Link href="/services" className="link-arrow shrink-0">
              All seven services
            </Link>
          </div>

          <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-3">
            {related.map((entry) => (
              <Link
                key={entry.slug}
                href={`/services/${entry.slug}`}
                className="group flex flex-col justify-between gap-8 bg-paper p-5 transition-colors hover:bg-paper-2 lg:p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="mono text-[10px] text-faint">
                      {entry.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-[13px] text-faint transition-transform group-hover:translate-x-0.5"
                    >
                      ›
                    </span>
                  </div>
                  <h3 className="mt-3 text-[15px] font-medium leading-snug tracking-[-0.015em]">
                    {entry.name}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">
                    {entry.summary}
                  </p>
                </div>
                <p className="mono text-[10px] uppercase tracking-[0.08em] text-faint">
                  {entry.price.amount
                    ? `From ${entry.price.amount} ${entry.price.unit ?? ""}`
                    : "Fixed fee"}
                </p>
              </Link>
            ))}
          </div>

          <nav
            aria-label="Service pagination"
            className="mt-8 flex items-center justify-between gap-4 border-t border-line pt-5"
          >
            <Link
              href={`/services/${previous.slug}`}
              className="group flex items-center gap-2 text-[13px] text-muted transition-colors hover:text-ink"
            >
              <span aria-hidden="true" className="text-faint">
                ‹
              </span>
              {previous.navLabel}
            </Link>
            <Link
              href={`/services/${next.slug}`}
              className="group flex items-center gap-2 text-[13px] text-muted transition-colors hover:text-ink"
            >
              {next.navLabel}
              <span aria-hidden="true" className="text-faint">
                ›
              </span>
            </Link>
          </nav>
        </div>
      </section>

      <CtaBand
        eyebrow="Ready when you are"
        title={
          <>
            {service.navLabel} —{" "}
            <span className="whitespace-nowrap">quoted and filed.</span>
          </>
        }
        body={`Fixed fee, agreed before any work starts. ${site.name} replies to every enquiry within one working day.`}
        primaryLabel="Book a free 15-min call"
        secondaryHref="/pricing"
        secondaryLabel="See pricing"
        footnote="ACCA qualified team · No contracts · Reply within 24 hours"
      />
    </>
  );
}
