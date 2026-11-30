import type { Metadata } from "next";
import Link from "next/link";

import { LegalPage } from "@/components/legal-page";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of service",
  description:
    "The terms that apply to SahajBooks engagements: scope, fees and payment, client responsibilities, confidentiality, liability and governing law.",
  alternates: { canonical: "/terms" },
  openGraph: {
    url: "/terms",
    title: "Terms of service | SahajBooks",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "SahajBooks terms of service",
      },
    ],
  },
};

const sections = [
  {
    id: "services",
    heading: "Services",
    body: (
      <>
        <p>
          SahajBooks provides accounting, payroll, tax and compliance services to
          UK businesses on a remote basis. Every engagement is governed by a
          separate engagement letter setting out scope, fees, deadlines and
          responsibilities. Where that letter conflicts with this page, the
          engagement letter prevails.
        </p>
      </>
    ),
  },
  {
    id: "fees",
    heading: "Fees and payment",
    body: (
      <>
        <p>
          Fees are fixed in advance and quoted in writing. Monthly plans are
          billed monthly in advance, quarterly and annual services are billed on
          their own cycle, and all prices exclude VAT at the prevailing UK rate.
        </p>
        <p>
          Invoices are payable within seven days. If an invoice remains unpaid 14
          days after a written reminder we may suspend work, including holding
          filings until the account is cleared. Statutory late-filing penalties
          arising from suspension for non-payment remain the client&apos;s
          responsibility.
        </p>
      </>
    ),
  },
  {
    id: "client-responsibilities",
    heading: "Client responsibilities",
    body: (
      <>
        <p>
          Clients are responsible for providing complete and accurate
          information, and for doing so in time for us to meet a deadline. We
          cannot accept liability for errors, penalties or late filings that
          arise from incomplete, late or incorrect information supplied to us.
        </p>
        <p>
          Approvals — including director sign-off on statutory accounts and
          confirmation of payroll figures — must be given by someone authorised
          to give them.
        </p>
      </>
    ),
  },
  {
    id: "confidentiality",
    heading: "Confidentiality",
    body: (
      <>
        <p>
          We treat all client information as strictly confidential and will not
          disclose it to third parties except where required by law, by HMRC or a
          professional body, or with your explicit consent. Our{" "}
          <Link href="/privacy">privacy policy</Link> explains how personal data
          is handled.
        </p>
      </>
    ),
  },
  {
    id: "liability",
    heading: "Liability",
    body: (
      <>
        <p>
          We carry out work with reasonable skill and care in accordance with
          applicable professional standards. Our liability for any claim arising
          from an engagement is limited to the fees paid for the work giving rise
          to that claim, except where the law does not permit such a limitation.
        </p>
        <p>
          We are not liable for indirect or consequential loss, including lost
          profit or business interruption.
        </p>
      </>
    ),
  },
  {
    id: "termination",
    heading: "Termination",
    body: (
      <>
        <p>
          Plans are month to month. Either side may end an engagement with 30
          days&apos; written notice, and fees for work already performed remain
          payable. On termination we will hand over your records and provide
          professional clearance to your new accountant on request.
        </p>
      </>
    ),
  },
  {
    id: "governing-law",
    heading: "Governing law",
    body: (
      <>
        <p>
          These terms are governed by the laws of England and Wales, and any
          dispute is subject to the exclusive jurisdiction of the courts of
          England and Wales.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    heading: "Contact",
    body: (
      <>
        <p>
          Questions about these terms:{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a> or{" "}
          <span className="num">{site.phoneDisplay}</span>, Monday to Friday,
          9am–5pm GMT.
        </p>
      </>
    ),
  },
] as const;

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Terms of service", href: "/terms" },
        ])}
      />
      <LegalPage
        eyebrow="Terms of service"
        title={
          <>
            Clear terms,{" "}
            <span className="mark">in plain English.</span>
          </>
        }
        updated="January 2025"
        intro="The basis on which we work: what is in scope, how fees are billed, and where responsibility sits."
        sections={sections}
      />
    </>
  );
}
