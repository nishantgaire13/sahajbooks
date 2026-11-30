import type { Metadata } from "next";
import Link from "next/link";

import { PageHero } from "@/components/page-hero";
import { Illustration } from "@/components/illustration";
import { ContactForm } from "@/components/contact-form";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { services } from "@/lib/content";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact: talk to an ACCA qualified accountant",
  description:
    "Free 15-minute consultation with an ACCA qualified accountant. Email, call or send an enquiry and we reply within one working day.",
  alternates: { canonical: "/contact" },
  openGraph: {
    url: "/contact",
    title: "Contact SahajBooks, reply within one working day",
    description:
      "Tell us what you need. A qualified ACCA accountant replies within one working day.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Contact SahajBooks, reply within one working day",
      },
    ],
  },
};

const channels = [
  {
    label: "Email",
    value: site.email,
    note: "Reply within 24 hours",
    href: `mailto:${site.email}`,
    icon: "mail" as const,
  },
  {
    label: "Phone",
    value: site.phoneDisplay,
    note: "Mon to Fri, 9am–5pm GMT",
    href: `tel:${site.phoneHref}`,
    icon: "phone" as const,
  },
  {
    label: "Where we are",
    value: site.location,
    note: site.locationNote,
    href: null,
    icon: "pin" as const,
  },
];

const serviceOptions = services.map((service) => ({
  value: service.name,
  label: service.name,
}));

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; plan?: string }>;
}) {
  const { service, plan } = await searchParams;
  const matched = services.find(
    (entry) => entry.slug === service || entry.name === service,
  );
  const defaultService = plan
    ? `Bundle: ${plan.charAt(0).toUpperCase()}${plan.slice(1)}`
    : (matched?.name ?? "");

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" },
        ])}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
        eyebrow="Get in touch"
        title={
          <>
            Let us take the numbers{" "}
            <span className="mark">off your desk.</span>
          </>
        }
        body="Tell us what you need. A qualified ACCA accountant replies within one working day, with no call centres in between."
        visual={
          <Illustration
            className="art--hero"
            src="/images/contact/keyboard-typing.webp"
            alt="Illustration of two gloved hands typing on a lime green keyboard."
            width={1145}
            height={952}
            sizes="(min-width: 1024px) 620px, 92vw"
            priority
            wash={false}
          />
        }
      />

      <section className="section">
        <div className="shell">
          <div className="contact-channels">
            {channels.map((channel) => {
              const body = (
                <>
                  <span className="contact-channel__icon">
                    <Icon name={channel.icon} size={16} />
                  </span>
                  <span className="contact-channel__label">{channel.label}</span>
                  <b>
                    {channel.label === "Email" ? (
                      <>
                        {channel.value.split("@")[0]}@<wbr />
                        {channel.value.split("@")[1]}
                      </>
                    ) : (
                      channel.value
                    )}
                  </b>
                  <em>{channel.note}</em>
                  {channel.href ? (
                    <span
                      className="contact-channel__arrow"
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                  ) : null}
                </>
              );

              return channel.href ? (
                <a
                  key={channel.label}
                  href={channel.href}
                  className="contact-channel"
                >
                  {body}
                </a>
              ) : (
                <div key={channel.label} className="contact-channel">
                  {body}
                </div>
              );
            })}
          </div>

          <div className="contact-form-wrap">
            <ContactForm
              serviceOptions={serviceOptions}
              defaultService={defaultService}
            />

            <p className="contact-legal">
              By sending this form you agree to our{" "}
              <Link href="/terms" className="link-quiet">
                terms of service
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="link-quiet">
                privacy policy
              </Link>
              . We never sell client data.
            </p>
          </div>

          <div className="contact-next">
            <p className="eyebrow">What happens next</p>
            <ol>
              {[
                "We read your enquiry and check whether we are the right fit.",
                "A qualified accountant replies within one working day with a scope and a fixed fee.",
                "If it works, we run a 15-minute onboarding call and take over the deadlines.",
              ].map((item, index) => (
                <li key={item}>
                  <span>0{index + 1}</span>
                  <p>{item}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
