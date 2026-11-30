import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { JetBrains_Mono, Inter_Tight, Poppins } from "next/font/google";
import "./globals.css";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { GlitchButtons } from "@/components/glitch-buttons";
import { ThemeScript } from "@/components/theme-script";
import { JsonLd } from "@/components/json-ld";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { site } from "@/lib/site";

/**
 * Alliance — the commercial Neo-Grotesk used by the Infisical study
 * (design-research/infisical/STYLE-SPEC.md § Typography).
 *
 * No.2 Regular is the exact cut Infisical ships as `AllianceNo2`; it is the
 * primary face for headings and body copy. The Light (300) cut is kept so
 * display sizes can step down a real weight rather than a synthesised one.
 * `font-synthesis-weight: none` in globals.css stops the browser faking 500.
 */
const alliance = localFont({
  src: [
    {
      path: "../fonts/Degarism Studio - Alliance No.2 Light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../fonts/infisical-the-modern-security-platform-for-developers-and-agents.font.Woblo.alliance.otf",
      weight: "400",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-alliance",
  fallback: ["Arial", "system-ui", "sans-serif"],
  adjustFontFallback: "Arial",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-jetbrains",
});

/**
 * Logotype face: a tight bold grotesque for the SahajBooks wordmark and the
 * partner logos in the stack strip. Alliance ships no bold cut, and faking one
 * would blur the wordmarks, so the logotype gets its own family.
 */
const logotype = Inter_Tight({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
  variable: "--font-logotype",
});

/**
 * Dashboard face: a geometric sans with a single-storey `a` and round
 * terminals, used only inside the product mockups. It is deliberately not
 * Alliance — a real app screenshot should not share the marketing typeface.
 */
const dashboard = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-dash",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "SahajBooks — UK accounting and compliance, handled end to end",
    template: "%s | SahajBooks",
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "finance",
  alternates: { canonical: "/" },
  formatDetection: { telephone: false, email: false, address: false },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: ["/icon.svg"],
    apple: [{ url: "/apple-icon", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "/",
    siteName: site.name,
    title: "SahajBooks — UK accounting, handled end to end",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "SahajBooks — UK accounting, handled end to end",
    description:
      "Payroll, bookkeeping, VAT, corporation tax and year-end accounts. ACCA qualified, fixed fees, filed on time.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0f0c" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-GB"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${alliance.variable} ${jetbrains.variable} ${logotype.variable} ${dashboard.variable}`}
    >
      <head>
        <ThemeScript />
      </head>
      <body className="min-h-dvh bg-paper text-ink antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <GlitchButtons />
        <JsonLd data={[organizationSchema, websiteSchema]} />
      </body>
    </html>
  );
}
