/**
 * ---------------------------------------------------------------------------
 * CENTRAL SITE CONFIGURATION — single source of truth
 * ---------------------------------------------------------------------------
 * Company details, contact routes, navigation and content-visibility flags all
 * live here. Nothing in this file is duplicated anywhere else in the codebase,
 * so editing a phone number or an address once updates the whole website
 * (header, footer, contact page, WhatsApp links, structured data, sitemap).
 *
 * All content is taken from the supplied company brochure
 * ("Yojit Enterprises.pdf"). See README.md for the items that still need
 * written confirmation from the client before production deployment.
 */

/* ===========================================================================
 * CONTENT VISIBILITY FLAGS
 * ---------------------------------------------------------------------------
 * Each flag switches a whole section off cleanly — no layout gaps, no broken
 * links, no dangling headings. Set a flag to `false` until the company can
 * produce written permission or current documentary proof for that content.
 * =========================================================================== */
export const featureFlags = {
  /**
   * Customer & industry logo grid on the homepage.
   *
   * ⚠️  IMPORTANT — THIRD-PARTY TRADEMARKS.
   * These 30 logos are reproduced from page 11 of the supplied brochure. They
   * are the registered trademarks of their respective owners (Amul, Mother
   * Dairy, Lactalis, Patanjali, Kelvion and others). Publishing them on a
   * public website is a different act from printing them in a brochure handed
   * to a prospect.
   *
   * Only leave this `true` once Yojit Enterprises has WRITTEN PERMISSION from
   * each brand whose logo is displayed. If permission covers only some brands,
   * remove the others from `src/data/customers.ts` rather than disabling the
   * whole section. If in doubt, set this to `false` — the homepage reads
   * correctly without the section.
   *
   * NOTE: this is the master switch, but the section is ALSO time-limited by
   * `customerLogosVisibleUntil` below. Both must pass. Read
   * `showCustomerLogosNow()` rather than this flag directly.
   */
  showCustomerLogos: true,

  /**
   * Deadline after which the customer logo grid hides itself automatically.
   *
   * The logos are published while the site is hosted on a personal domain and
   * permission is still being confirmed. Rather than relying on someone
   * remembering to remove them, the section expires on its own.
   *
   * ISO 8601 with an explicit offset — +05:30 (IST), so the cut-off is a real
   * moment in Nashik local time regardless of where the build runs.
   *
   * To change the outcome:
   *   - permission granted  → set this to `null` (no expiry)
   *   - need more time      → push the date out
   *   - remove immediately  → set `showCustomerLogos` to false
   *
   * ⚠️  For the deadline to actually fire, the homepage must re-render after it
   * passes. `src/app/page.tsx` sets `revalidate` for exactly this reason — see
   * the comment there before removing it.
   */
  customerLogosVisibleUntil: "2026-08-10T23:59:59+05:30" as string | null,

  /**
   * ISO 9001:2015 badge and "Make in India" mark (brochure page 12).
   *
   * ⚠️  Verify the certificate is CURRENT and NOT EXPIRED, and that the
   * certificate number / certifying body can be produced on request, before
   * publishing. Set to `false` if the certificate cannot be evidenced.
   */
  showCertifications: true,

  /**
   * International installation claims (Australia, Canada, South Africa) taken
   * verbatim from the brochure's "Since 2026" paragraph.
   *
   * ⚠️  These are specific, checkable claims. Set to `false` unless the
   * company can evidence the overseas installations.
   */
  showInternationalClaims: true,

  /**
   * Business hours block on the contact page. The brochure does not state
   * opening hours, so the values in `businessHours` below are a PLACEHOLDER.
   * Confirm the real hours with the client, then leave this `true`.
   */
  showBusinessHours: true,

  /** Social media icons in the footer. No real profile URLs were supplied. */
  showSocialLinks: false,
} as const;

/**
 * Whether the customer logo grid should render right now.
 *
 * Combines the master switch with the expiry date. Evaluated on the server each
 * time the homepage is rendered or revalidated, so the deadline takes effect
 * without anyone having to redeploy.
 *
 * Always use this instead of reading `featureFlags.showCustomerLogos` directly —
 * that flag alone ignores the deadline.
 */
export function showCustomerLogosNow(now: Date = new Date()): boolean {
  if (!featureFlags.showCustomerLogos) return false;

  const until = featureFlags.customerLogosVisibleUntil;

  // Only an explicit `null` means "no deadline, permission confirmed".
  // A blank string is treated as a mistake, not as permission — clearing the
  // date must never be the thing that publishes the marks indefinitely.
  if (until === null) return true;

  /*
   * Require a full ISO 8601 timestamp with an explicit offset, and check the
   * shape with a regex before parsing.
   *
   * `new Date()` is deliberately lenient: "10-08-2026" does not return NaN, it
   * silently parses as 8 October. A `Number.isNaN` guard alone would therefore
   * let a typo EXTEND the deadline by months instead of failing closed — the
   * opposite of what this switch is for. Anything not matching the exact shape
   * hides the third-party marks.
   */
  const ISO_WITH_OFFSET = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;
  if (!ISO_WITH_OFFSET.test(until)) return false;

  const deadline = new Date(until);
  if (Number.isNaN(deadline.getTime())) return false;

  return now.getTime() < deadline.getTime();
}

/* ===========================================================================
 * COMPANY
 * =========================================================================== */
export const company = {
  name: "Yojit Enterprises",
  legalName: "Yojit Enterprises",
  descriptor: "Dairy & Agro Consultant",
  tagline: "Quality Equipment, Trusted Solutions",
  foundedYear: "2020",

  /** Short description — used in the footer and Organization structured data. */
  shortDescription:
    "Yojit Enterprises designs, manufactures, installs and commissions dairy-processing machinery, stainless steel equipment, dairy pipelines, packaging machinery, automation systems and complete turnkey dairy plants.",

  /** One-line description used for meta descriptions and Open Graph. */
  metaDescription:
    "Dairy equipment manufacturer in Nashik. Milk pasteurisation plants, paneer processing plants, milk storage silos, CIP systems, SS304 / SS316 dairy pipelines, fittings and turnkey dairy plant solutions.",
} as const;

/* ===========================================================================
 * CONTACT
 * ---------------------------------------------------------------------------
 * ⚠️  ADDRESS SPELLING: the brochure prints "Shudharshan Lawns" and
 * "Maharashra". Both look like typographical errors. The spellings below are
 * the corrected forms ("Sudharshan Lawns", "Maharashtra"). VERIFY THE FULL
 * ADDRESS WITH THE CLIENT before production deployment.
 * =========================================================================== */
export const contact = {
  personName: "Mr. Rakesh Khatarkar",
  personRole: "Proprietor",

  /** Display form of the phone number. */
  phoneDisplay: "+91 96375 24230",
  /** E.164 form, for tel: links and structured data. */
  phoneE164: "+919637524230",
  /** Digits only, for wa.me links. */
  whatsappNumber: "919637524230",

  email: "rakesh.yojitenterprises@gmail.com",

  address: {
    line1: "103, Samarth Height",
    line2: "Near Sudharshan Lawns, Pathardi Road",
    line3: "Indra Nagar",
    city: "Nashik",
    state: "Maharashtra",
    postalCode: "422009",
    country: "India",
    countryCode: "IN",
  },

  /**
   * Google Maps link. This is a keyword search for the printed address, not a
   * verified place listing — replace it with the company's own Google Business
   * Profile link once that exists.
   */
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=103%20Samarth%20Height%2C%20Near%20Sudharshan%20Lawns%2C%20Pathardi%20Road%2C%20Indra%20Nagar%2C%20Nashik%2C%20Maharashtra%20422009",
} as const;

/** Full address on one line — used in the footer and structured data. */
export const addressOneLine = [
  contact.address.line1,
  contact.address.line2,
  contact.address.line3,
  `${contact.address.city}, ${contact.address.state} – ${contact.address.postalCode}`,
].join(", ");

/**
 * PLACEHOLDER business hours — not stated in the brochure.
 * Confirm with the client, or set `featureFlags.showBusinessHours` to false.
 */
export const businessHours = {
  needsConfirmation: true,
  entries: [
    { days: "Monday – Saturday", hours: "9:30 AM – 6:30 PM" },
    { days: "Sunday", hours: "Closed" },
  ],
} as const;

/**
 * Social profiles. No real URLs were supplied with the brochure, so these are
 * left empty on purpose — an empty string renders nothing. Fill a value in and
 * set `featureFlags.showSocialLinks` to true to publish the icons.
 */
export const socialLinks = {
  linkedin: "",
  facebook: "",
  instagram: "",
  youtube: "",
  x: "",
} as const;

/* ===========================================================================
 * SITE / DOMAIN / BASE PATH
 * ---------------------------------------------------------------------------
 * Two environment variables control where the site lives. Together they let the
 * SAME codebase serve either a sub-path of another site or its own root domain,
 * with no code changes — see README.md § Deploying.
 *
 *   NEXT_PUBLIC_SITE_URL   the origin, no path.   e.g. https://manojrashinkar.com
 *   NEXT_PUBLIC_BASE_PATH  the sub-path, or "".   e.g. /yojit-enterprises
 *
 * Phase 1 — hosted under the existing portfolio domain:
 *   NEXT_PUBLIC_SITE_URL=https://manojrashinkar.com
 *   NEXT_PUBLIC_BASE_PATH=/yojit-enterprises
 *
 * Phase 2 — moved to its own domain (delete BASE_PATH or set it empty):
 *   NEXT_PUBLIC_SITE_URL=https://www.yojitenterprises.co.in
 *   NEXT_PUBLIC_BASE_PATH=
 * =========================================================================== */

/** Deployment sub-path, normalised to "" or "/segment" (no trailing slash). */
export const basePath = (() => {
  const raw = (process.env.NEXT_PUBLIC_BASE_PATH || "").trim().replace(/\/+$/, "");
  if (raw === "") return "";
  return raw.startsWith("/") ? raw : `/${raw}`;
})();

/** Scheme + host only, with no path and no trailing slash. */
export const siteOrigin = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.yojitenterprises.co.in"
).replace(/\/+$/, "");

/**
 * The site's full public base — origin plus base path. This is what canonical
 * URLs, Open Graph tags and sitemap.xml are built from.
 */
export const siteUrl = `${siteOrigin}${basePath}`;

/**
 * Prefixes a root-relative asset path with the deployment base path.
 *
 * `next/image`, `next/link` and the router apply `basePath` automatically, so
 * this is only needed where a raw URL string is handed to the browser — the
 * `<link rel="preload">` tag, `metadata.icons`, and the web app manifest.
 */
export function withBasePath(path: string): string {
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
}

export const site = {
  url: siteUrl,
  locale: "en_IN",
  language: "en-IN",
  /** Default Open Graph / Twitter card image (1200×630). */
  ogImage: "/images/og/og-default.jpg",
  logo: "/images/logo/yojit-enterprises-logo.webp",
  logoSmall: "/images/logo/yojit-enterprises-logo-sm.webp",
} as const;

/* ===========================================================================
 * PRODUCT CATEGORIES
 * ---------------------------------------------------------------------------
 * The canonical category list. Drives the header dropdown, the homepage grid,
 * the products overview page, static route generation and the sitemap.
 * Long-form content for each category lives in `src/data/products.ts`.
 * =========================================================================== */
export const productCategories = [
  { slug: "milk-processing", name: "Milk Processing Equipment", navLabel: "Milk Processing Equipment" },
  { slug: "paneer-cheese", name: "Paneer & Cheese Processing Equipment", navLabel: "Paneer & Cheese Equipment" },
  { slug: "storage-handling", name: "Storage & Handling Systems", navLabel: "Storage & Handling Systems" },
  { slug: "cip-systems", name: "CIP Systems", navLabel: "CIP Systems" },
  { slug: "packaging-machinery", name: "Packaging Machinery", navLabel: "Packaging Machinery" },
  { slug: "fabrication-pipelines", name: "Fabrication & Pipeline Work", navLabel: "Fabrication & Pipeline Work" },
  { slug: "dairy-fittings", name: "SS304 / SS316 Dairy Fittings", navLabel: "SS304 / SS316 Dairy Fittings" },
  { slug: "automation-electrical", name: "Automation & Electrical Systems", navLabel: "Automation & Electrical Systems" },
] as const;

export type ProductCategorySlug = (typeof productCategories)[number]["slug"];

/* ===========================================================================
 * NAVIGATION
 * =========================================================================== */
export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Products",
    href: "/products",
    children: productCategories.map((c) => ({
      label: c.navLabel,
      href: `/products/${c.slug}`,
    })),
  },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
] as const;

/** Footer "Company" column. */
export const footerCompanyLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "All Products", href: "/products" },
  { label: "Projects & Installations", href: "/projects" },
  { label: "Contact", href: "/contact" },
  { label: "Request a Quote", href: "/contact#enquiry" },
] as const;

/** Developer credit line at the very bottom of the footer. */
export const developerCredit = {
  prefix: "Designed & developed by:",
  label: "Web Services by Manoj Rashinkar Venture",
  href: "https://webservices.manojrashinkar.com/",
} as const;

/** Legal/content disclaimer shown in the footer. */
export const footerDisclaimer =
  "Website content and specifications are subject to confirmation based on final engineering requirements.";
