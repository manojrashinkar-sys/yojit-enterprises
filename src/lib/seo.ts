/**
 * Reusable SEO metadata helpers.
 *
 * Every route builds its `metadata` export through `pageMetadata()` so titles,
 * descriptions, canonical URLs, Open Graph and Twitter cards stay consistent.
 * The absolute host comes from `siteUrl` (NEXT_PUBLIC_SITE_URL), so connecting
 * the final domain is a one-variable change.
 */

import type { Metadata } from "next";

import { company, contact, featureFlags, site, siteUrl } from "@/config/site";

interface PageMetadataInput {
  /** Page title without the company suffix. */
  title: string;
  description: string;
  /** Route path, e.g. "/products/cip-systems". Use "/" for the homepage. */
  path: string;
  /** Override the default Open Graph image with a route-specific one. */
  image?: string;
  keywords?: string[];
}

/** Absolute URL for a site-relative path. */
export function absoluteUrl(path: string): string {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export function pageMetadata({
  title,
  description,
  path,
  image,
  keywords,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const ogImage = absoluteUrl(image ?? site.ogImage);
  const fullTitle = path === "/" ? title : `${title} | ${company.name}`;

  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: company.name,
      locale: site.locale,
      url,
      title: fullTitle,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: `${company.name} — ${title}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}

/* ===========================================================================
 * STRUCTURED DATA (JSON-LD)
 * ---------------------------------------------------------------------------
 * No Review or AggregateRating schema is emitted anywhere: the company has not
 * supplied genuine review data, and fabricating it would be a policy breach as
 * well as dishonest.
 * =========================================================================== */

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: `${contact.address.line1}, ${contact.address.line2}, ${contact.address.line3}`,
  addressLocality: contact.address.city,
  addressRegion: contact.address.state,
  postalCode: contact.address.postalCode,
  addressCountry: contact.address.countryCode,
};

/** Organization schema — emitted once, in the root layout. */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: company.name,
    alternateName: `${company.name} — ${company.descriptor}`,
    url: siteUrl,
    logo: absoluteUrl(site.logo),
    image: absoluteUrl(site.ogImage),
    description: company.shortDescription,
    slogan: company.tagline,
    foundingDate: company.foundedYear,
    address: postalAddress,
    email: contact.email,
    telephone: contact.phoneE164,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      name: contact.personName,
      telephone: contact.phoneE164,
      email: contact.email,
      availableLanguage: ["en", "hi", "mr"],
    },
    areaServed: featureFlags.showInternationalClaims
      ? [{ "@type": "Country", name: "India" }, { "@type": "Place", name: "Export markets" }]
      : [{ "@type": "Country", name: "India" }],
  };
}

/** LocalBusiness schema — emitted once, in the root layout. */
export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteUrl}/#localbusiness`,
    name: company.name,
    description: company.metaDescription,
    url: siteUrl,
    image: absoluteUrl(site.ogImage),
    logo: absoluteUrl(site.logo),
    telephone: contact.phoneE164,
    email: contact.email,
    address: postalAddress,
    // Opening hours are deliberately omitted: the brochure does not state them
    // and the values on the contact page are a placeholder awaiting client
    // confirmation. Publishing unverified hours in structured data would put
    // wrong information into search results.
    hasMap: contact.googleMapsUrl,
  };
}

/** Service schema for a product category page. */
export function serviceSchema(input: {
  name: string;
  description: string;
  path: string;
  image: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(input.path)}#service`,
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    image: absoluteUrl(input.image),
    serviceType: input.name,
    provider: { "@id": `${siteUrl}/#organization` },
    areaServed: { "@type": "Country", name: "India" },
  };
}

/** BreadcrumbList schema built from the same items the UI renders. */
export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}

/** WebSite schema for the homepage. */
export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: company.name,
    description: company.metaDescription,
    inLanguage: site.language,
    publisher: { "@id": `${siteUrl}/#organization` },
  };
}
