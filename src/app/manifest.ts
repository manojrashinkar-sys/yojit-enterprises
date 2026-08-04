import type { MetadataRoute } from "next";

import { company, withBasePath } from "@/config/site";

/**
 * Web app manifest — drives the icon and colours when the site is installed.
 *
 * `start_url` and the icon paths go through `withBasePath()` so the manifest
 * stays correct while the site is served from a sub-path of another domain.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${company.name} — ${company.descriptor}`,
    short_name: company.name,
    description: company.metaDescription,
    start_url: withBasePath("/"),
    scope: withBasePath("/"),
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#012245",
    icons: [
      {
        src: withBasePath("/icon.png"),
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      { src: withBasePath("/apple-icon.png"), sizes: "180x180", type: "image/png" },
    ],
  };
}
