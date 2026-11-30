import { site } from "@/lib/site";
import { faqs, services } from "@/lib/content";

const baseId = `${site.url}/#organization`;

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["AccountingService", "ProfessionalService"],
  "@id": baseId,
  name: site.name,
  alternateName: "Sahaj Books",
  url: site.url,
  description: site.description,
  email: site.email,
  telephone: `+${site.phoneHref.replace("+", "")}`,
  priceRange: "££",
  currenciesAccepted: "GBP",
  paymentAccepted: "Bank transfer, Direct debit",
  areaServed: [
    { "@type": "Country", name: "United Kingdom" },
    { "@type": "Place", name: "United Kingdom" },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kathmandu",
    addressCountry: "NP",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "17:00",
    },
  ],
  sameAs: site.social.map((entry) => entry.href),
  knowsAbout: [
    "UK payroll",
    "RTI filing",
    "Making Tax Digital",
    "VAT returns",
    "Corporation tax CT600",
    "Year-end statutory accounts",
    "Self Assessment SA100",
    "Construction Industry Scheme",
    "Management accounts",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "UK accounting and compliance services",
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.name,
        url: `${site.url}/services/${service.slug}`,
        description: service.summary,
      },
    })),
  },
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: site.url,
  name: site.name,
  description: site.description,
  publisher: { "@id": baseId },
  inLanguage: "en-GB",
};

export function serviceSchema(slug: string) {
  const service = services.find((entry) => entry.slug === slug);
  if (!service) return null;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.category,
    description: service.intro,
    url: `${site.url}/services/${service.slug}`,
    provider: { "@id": baseId },
    areaServed: { "@type": "Country", name: "United Kingdom" },
    audience: {
      "@type": "Audience",
      audienceType: "UK businesses and taxpayers",
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "GBP",
      availability: "https://schema.org/InStock",
      ...(service.price.amount
        ? { price: service.price.amount.replace(/[^0-9.]/g, "") }
        : {}),
      description: service.price.note,
      url: `${site.url}/services/${service.slug}`,
    },
  };
}

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((entry) => ({
    "@type": "Question",
    name: entry.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: entry.a,
    },
  })),
};

export function breadcrumbSchema(
  crumbs: Array<{ name: string; href: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `${site.url}${crumb.href}`,
    })),
  };
}
