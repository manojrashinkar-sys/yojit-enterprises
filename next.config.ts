import type { NextConfig } from "next";

/**
 * Deployment sub-path, e.g. "/yojit_enterprises" while the site is served under
 * the existing portfolio domain. Leave the variable unset once the site moves to
 * its own root domain. See README.md § Deploying.
 *
 * Kept in sync with `basePath` in src/config/site.ts, which reads the same
 * variable — next.config.ts cannot import from src, so the normalisation is
 * repeated here deliberately.
 */
const rawBasePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").trim().replace(/\/+$/, "");
const basePath =
  rawBasePath === "" ? "" : rawBasePath.startsWith("/") ? rawBasePath : `/${rawBasePath}`;

const nextConfig: NextConfig = {
  reactStrictMode: true,

  // Applied to routes, next/link, next/image and the /_next/* asset URLs, so the
  // whole app can live under a sub-path without any hard-coded prefixes.
  ...(basePath ? { basePath } : {}),

  images: {
    // All imagery is bundled locally under /public/images — no remote loaders needed.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
