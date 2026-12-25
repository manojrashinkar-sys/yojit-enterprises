import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";

import "./globals.css";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileContactBar } from "@/components/layout/MobileContactBar";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { ChatBot } from "@/components/layout/ChatBot";
import { StructuredData } from "@/components/seo/StructuredData";
import { company, site, siteUrl, withBasePath } from "@/config/site";
import { localBusinessSchema, organizationSchema } from "@/lib/seo";

/*
 * Fonts are self-hosted by next/font at build time: no runtime request to
 * Google, no render-blocking stylesheet, and `display: swap` with a preloaded
 * subset keeps first paint fast. Only the weights actually used are requested.
 */
const manrope = Manrope({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${company.name} — Dairy Processing Equipment Manufacturer in Nashik`,
    template: `%s | ${company.name}`,
  },
  description: company.metaDescription,
  applicationName: company.name,
  authors: [{ name: company.name }],
  generator: "Next.js",
  referrer: "strict-origin-when-cross-origin",
  formatDetection: { telephone: true, address: false, email: true },
  // withBasePath() is required here: metadata icon URLs are emitted verbatim, and
  // a leading-slash path would otherwise resolve to the parent site's root while
  // the site is served from a sub-path.
  icons: {
    icon: [
      { url: withBasePath("/favicon.ico"), sizes: "any" },
      { url: withBasePath("/icon.png"), type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: withBasePath("/apple-icon.png"), sizes: "180x180", type: "image/png" }],
  },
  manifest: withBasePath("/manifest.webmanifest"),
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#012245",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={site.language} className={`${manrope.variable} ${inter.variable}`}>
      <head>
        {/*
          The logo is rendered in the header on every page, above the fold.
          Preloading it alongside the hero avoids a late paint of the brand mark.
          The hero photo itself is preloaded by next/image via `priority`.
        */}
        <link
          rel="preload"
          as="image"
          href={withBasePath(site.logo)}
          type="image/webp"
          fetchPriority="high"
        />
      </head>
      <body className="flex min-h-dvh flex-col bg-white antialiased">
        <a href="#main" className="skip-link">
          Skip to main content
        </a>

        <Header />

        {/*
          Room for the sticky mobile action bar is reserved at the FOOT of the
          footer, not here — the footer comes after <main>, so padding on <main>
          protected nothing at the bottom of the page and left a white gap
          between the last section and the footer. See Footer.tsx.
        */}
        <main id="main" className="flex-1">
          {children}
        </main>

        <Footer />

        <WhatsAppButton />
        <MobileContactBar />
        <ChatBot />

        {/* Site-wide structured data. No Review or Rating schema is emitted. */}
        <StructuredData schema={[organizationSchema(), localBusinessSchema()]} />
      </body>
    </html>
  );
}
