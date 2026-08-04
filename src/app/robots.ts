import type { MetadataRoute } from "next";

import { basePath, siteOrigin, siteUrl } from "@/config/site";

/**
 * Generates robots.txt, pointing at the generated sitemap.
 *
 * ⚠️  While the site is served from a sub-path (phase 1), THIS FILE IS NOT THE
 * ONE CRAWLERS READ. robots.txt is only honoured at a domain's root, so
 * `https://manojrashinkar.com/robots.txt` — the parent site's — governs
 * crawling. Add this line to the PARENT site's robots.txt so the sitemap is
 * discoverable:
 *
 *     Sitemap: https://manojrashinkar.com/yojit_enterprises/sitemap.xml
 *
 * Once the site moves to its own root domain, this file becomes authoritative
 * and no further action is needed.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${siteUrl}/sitemap.xml`,
    // `host` is a domain directive — it never carries a path, even under a
    // sub-path deployment.
    ...(basePath === "" ? { host: siteOrigin } : {}),
  };
}
