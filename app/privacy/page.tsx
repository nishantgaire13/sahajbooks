import type { Metadata } from "next";
import Link from "next/link";

import { LegalPage } from "@/components/legal-page";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "How SahajBooks collects, uses and protects personal data, the lawful bases we rely on, how long we keep records, and your rights under UK GDPR.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    url: "/privacy",
    title: "Privacy policy | SahajBooks",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "SahajBooks privacy policy",
      },
    ],
  },
};

const sections = [
  {
    id: "who-we-are",
    heading: "Who we are",
    body: (
      <>
        <p>
          SahajBooks provides accounting and compliance services to UK
          businesses. We are the data controller for the personal data described
          in this policy. You can reach us at{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a> or on{" "}
          <span className="num">{site.phoneDisplay}</span>.
        </p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    heading: "Information we collect",
    body: (
      <>
        <p>
          We collect information you give us when you contact us or become a
          client: your name, email address, phone number, business name and the
          details of your enquiry. As an accounting client we also process the
          financial records necessary to prepare your filings, which may include
          payroll data about your employees.
        </p>
        <p>
          We do not run advertising trackers, and this website does not set
          analytics cookies. Standard server logs may record the IP address and
          page requested for security and diagnostic purposes.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-it",
    heading: "How we use your information",
    body: (
      <>
        <p>We use personal data to:</p>
        <ul>
          <li>reply to enquiries and provide quotes;</li>
          <li>deliver accounting, payroll, tax and compliance services;</li>
          <li>meet our legal, regulatory and HMRC obligations;</li>
          <li>keep records of work performed and maintain professional files.</li>
        </ul>
        <p>We never sell personal data, and we do not share it for marketing.</p>
      </>
    ),
  },
  {
    id: "lawful-basis",
    heading: "Our lawful basis",
    body: (
      <>
        <p>
          Where we prepare filings under an engagement, our lawful basis is
          contract. For regulatory record-keeping and anti-money-laundering
          checks it is legal obligation. For enquiries that do not become an
          engagement, we rely on legitimate interests in responding to you, and
          we delete the correspondence when it is no longer needed.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    heading: "Cookies",
    body: (
      <>
        <p>
          This website does not use advertising or analytics cookies. Any cookie
          set by the hosting platform is strictly necessary to serve the page
          securely and to remember your preferences for the duration of a visit.
        </p>
        <p>
          If we ever introduce measurement cookies, we will ask for consent
          first and update this page.
        </p>
      </>
    ),
  },
  {
    id: "security",
    heading: "How we protect data",
    body: (
      <>
        <p>
          Client records are encrypted in transit and at rest, held in access
          controlled systems, and available only to the accountant assigned to
          your business. We use multi-factor authentication on the platforms that
          hold client data, and we keep an internal record of who accessed what.
        </p>
        <p>
          If a breach affecting your personal data occurs, we will notify you and
          the Information Commissioner&apos;s Office without undue delay where the
          law requires it.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    heading: "How long we keep records",
    body: (
      <>
        <p>
          Accounting and tax records are kept for at least six years after the
          end of the relevant tax year, in line with HMRC and professional
          requirements. Enquiries that do not become engagements are deleted
          within twelve months.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    heading: "Your rights",
    body: (
      <>
        <p>
          Under UK GDPR you have the right to access, correct, erase or restrict
          the processing of your personal data, to object to processing, and to
          receive your data in a portable format. To exercise any of these
          rights, email{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a> and we will respond
          within one month.
        </p>
        <p>
          You also have the right to complain to the Information
          Commissioner&apos;s Office (ico.org.uk) if you are unhappy with how we
          have handled your data.
        </p>
      </>
    ),
  },
  {
    id: "transfers",
    heading: "International transfers",
    body: (
      <>
        <p>
          Our team works from Kathmandu, Nepal, and client records are accessed
          there. Transfers outside the UK are covered by appropriate safeguards,
          including standard contractual clauses with our software providers and
          confidentiality obligations in our engagement terms.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    heading: "Contacting us",
    body: (
      <>
        <p>
          For any privacy question, email{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a> or write to us at our
          registered address in {site.location}. Our{" "}
          <Link href="/terms">terms of service</Link> set out the wider
          engagement terms.
        </p>
      </>
    ),
  },
] as const;

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Privacy policy", href: "/privacy" },
        ])}
      />
      <LegalPage
        eyebrow="Privacy policy"
        title={
          <>
            Your data, handled with{" "}
            <span className="mark">the same care as your books.</span>
          </>
        }
        updated="January 2025"
        intro="What we collect, why we hold it, how long we keep it and how to get it back or removed."
        sections={sections}
      />
    </>
  );
}
