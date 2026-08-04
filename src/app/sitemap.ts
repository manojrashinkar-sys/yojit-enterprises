import type { MetadataRoute } from "next";

import { productCategories, siteUrl } from "@/config/site";

/**
 * Generates /sitemap.xml at build time.
 *
 * Routes are derived from `productCategories` in `src/config/site.ts`, so adding
 * a product category automatically adds its sitemap entry. The host comes from
 * `NEXT_PUBLIC_SITE_URL`, so connecting the final domain needs no code change.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/products`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/about`, lastModified, changeFrequency: "yearly", priority: 0.8 },
    { url: `${siteUrl}/projects`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/contact`, lastModified, changeFrequency: "yearly", priority: 0.8 },
  ];

  const productRoutes: MetadataRoute.Sitemap = productCategories.map((category) => ({
    url: `${siteUrl}/products/${category.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...productRoutes];
}
