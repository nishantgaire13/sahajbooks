export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://sahajbooks.vercel.app";

export const site = {
  name: "SahajBooks",
  legalName: "SahajBooks",
  tagline: "Clean books. Zero stress.",
  description:
    "UK payroll, bookkeeping, VAT, corporation tax and year-end accounts run remotely by an ACCA qualified team. Fixed fees, filed on time, 40–60% below typical UK firm rates.",
  shortDescription:
    "UK accounting and compliance, handled end to end by an ACCA qualified team.",
  url: siteUrl,
  email: "sahajbooks10@gmail.com",
  phoneDisplay: "+977 984 729 6992",
  phoneHref: "+9779847296992",
  location: "Kathmandu, Nepal",
  locationNote: "Serving UK clients remotely",
  hours: "Monday to Friday, 9am–5pm GMT",
  founded: "2023",
  social: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/sahaj-books-02629b418/",
    },
    { label: "Instagram", href: "https://www.instagram.com/sahajbooks.np/" },
  ],
} as const;

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
