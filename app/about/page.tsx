import type { Metadata } from "next";
import Link from "next/link";

import { Illustration } from "@/components/illustration";
import { CtaBand } from "@/components/cta-band";
import { Breadcrumbs } from "@/components/page-hero";
import { JsonLd } from "@/components/json-ld";
import { StatCell } from "@/components/ui";
import { process, stats } from "@/lib/content";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About: ACCA qualified, UK focused",
  description:
    "SahajBooks is an ACCA qualified accounting team based in Kathmandu, working exclusively with UK businesses on payroll, VAT, corporation tax and year-end accounts.",
  alternates: { canonical: "/about" },
  openGraph: {
    url: "/about",
    title: "About SahajBooks | ACCA qualified, UK focused",
    description:
      "A small ACCA qualified team working exclusively with UK businesses, remotely from Kathmandu.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "About SahajBooks, ACCA qualified and UK focused",
      },
    ],
  },
};

const WORK = [
  {
    title: "On UK software",
    body: "Xero, QuickBooks and HMRC-recognised tools: the same ledgers a UK firm would keep.",
  },
  {
    title: "To UK standards",
    body: "FRS 105 and FRS 102 accounts, Making Tax Digital, CIS and RTI, filed exactly as HMRC expects.",
  },
  {
    title: "Against UK deadlines",
    body: "A tracked calendar for every filing. One qualified accountant prepares, a second reviews.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "About", href: "/about" },
        ])}
      />

      {/* ---- hero --------------------------------------------------------- */}
      <section className="about-hero">
        <div className="shell about-hero__inner">
          <div className="about-hero__copy">
            <Breadcrumbs
              items={[{ label: "Home", href: "/" }, { label: "About" }]}
            />

            <p className="eyebrow mt-8">Who we are</p>

            <h1 className="about-hero__title mt-5">
              A small team, seriously good{" "}
              <span className="mark">at the details.</span>
            </h1>

            <p className="about-hero__lead">
              ACCA qualified accountants in Kathmandu, working only with UK
              businesses. Payroll, VAT, corporation tax and year-end accounts,
              delivered remotely without the city-firm overhead.
            </p>

            <p className="about-hero__meta mono">
              Kathmandu, Nepal <em aria-hidden="true">·</em> Mon–Fri, 9–5 GMT
            </p>

            <div className="btn-group mt-7">
              <Link href="/contact" className="btn btn--primary btn--lg">
                Talk to us
              </Link>
              <Link href="#how-we-work" className="btn btn--outline btn--lg">
                How we work
              </Link>
            </div>
          </div>

          <div className="about-hero__art">
            <Illustration
              className="art--hero art--fade"
              src="/images/about/card-to-phone.webp"
              alt="Illustration of a hand holding a phone that tracks spending, with a bank card and coins rising above it."
              width={1103}
              height={948}
              priority
              sizes="(min-width: 768px) 620px, 92vw"
              wash={false}
            />
          </div>
        </div>
      </section>

      {/* ---- facts -------------------------------------------------------- */}
      <section className="border-b border-line bg-paper-2">
        <div className="shell">
          <div className="about-facts">
            {stats.map((stat) => (
              <div key={stat.label} className="about-facts__cell text-center">
                <StatCell
                  value={stat.value}
                  label={stat.label}
                  detail={stat.detail}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- the work ----------------------------------------------------- */}
      <section className="section">
        <div className="shell about-columns">
          <div className="about-columns__aside">
            <p className="eyebrow">The work</p>
            <h2 className="h2 mt-5">
              Where the work actually <span className="mark">happens.</span>
            </h2>
            <p className="about-columns__lead">
              UK companies file with HMRC and Companies House. Where the
              accountant sits is not a compliance issue. The standard of the
              accounts is.
            </p>
          </div>

          <ul className="about-rows">
            {WORK.map((item, index) => (
              <li key={item.title} className="about-rows__row">
                <span className="about-rows__num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---- process ------------------------------------------------------ */}
      <section
        id="how-we-work"
        className="scroll-mt-24 border-y border-line bg-paper-2"
      >
        <div className="shell section about-columns">
          <div className="about-columns__aside">
            <p className="eyebrow">How we work</p>
            <h2 className="h2 mt-5">
              From onboarding to filed,{" "}
              <span className="mark">in four steps.</span>
            </h2>
            <p className="about-columns__lead">
              The same rhythm runs behind every client, every quarter. Nothing
              sits in an inbox waiting for someone to remember it.
            </p>

            <Illustration
              className="art--aside"
              src="/images/about/cube-monitor.webp"
              alt="Illustration of a hand turning a cube of finance symbols beside a small screen showing a rising chart."
              width={1322}
              height={946}
              sizes="(min-width: 1024px) 360px, 80vw"
              wash={false}
            />
          </div>

          <ol className="about-rows about-rows--steps">
            {process.map((step) => (
              <li key={step.step} className="about-rows__row">
                <span className="about-rows__num">{step.step}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        eyebrow="Work with us"
        title={
          <>
            Let us take the books{" "}
            <span className="whitespace-nowrap">off your plate.</span>
          </>
        }
        body={`Start with a free 15-minute call with a qualified ACCA accountant. No pressure, no obligation. Reach us at ${site.email}.`}
        primaryLabel="Book your free call"
        secondaryHref="/pricing"
        secondaryLabel="See pricing"
        footnote="Reply within 24 hours · Mon–Fri, 9am–5pm GMT"
      />
    </>
  );
}
