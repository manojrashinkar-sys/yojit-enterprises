import Image from "next/image";
import Link from "next/link";

import { company, site } from "@/config/site";
import { cn } from "@/lib/utils";

interface LogoProps {
  /** Rendered pixel height of the mark. */
  size?: number;
  /** `light` inverts the wordmark colours for dark backgrounds. */
  tone?: "dark" | "light";
  /** Set true on the header logo so it is fetched with the hero. */
  priority?: boolean;
  /** Wrap in a link to the homepage. */
  href?: string;
  className?: string;
  /** Hide the wordmark and show the badge only (used in the compact header). */
  markOnly?: boolean;
}

/**
 * The company logo lock-up: the circular badge from the brochure plus a
 * typeset company name and descriptor.
 *
 * The supplied logo already contains the words "YOJIT ENTERPRISES", so the
 * typeset text beside it is hidden from assistive technology to avoid the name
 * being announced twice — the accessible name comes from the image alt text.
 */
export function Logo({
  size = 48,
  tone = "dark",
  priority = false,
  href = "/",
  className,
  markOnly = false,
}: LogoProps) {
  const content = (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <Image
        src={site.logo}
        alt={`${company.name} — ${company.descriptor}`}
        width={size}
        height={size}
        priority={priority}
        sizes={`${size}px`}
        className="shrink-0 object-contain"
        style={{ height: size, width: "auto" }}
      />

      {markOnly ? null : (
        <span aria-hidden="true" className="hidden min-w-0 flex-col leading-none sm:flex">
          <span
            className={cn(
              "font-heading text-[1.05rem] font-extrabold tracking-tight whitespace-nowrap",
              tone === "light" ? "text-white" : "text-navy-900",
            )}
          >
            YOJIT ENTERPRISES
          </span>
          {/* 12px floor: small enough to stay subordinate to the wordmark,
              large enough to read without zooming. */}
          <span
            className={cn(
              "mt-1 text-[0.75rem] font-semibold tracking-[0.11em] whitespace-nowrap uppercase",
              tone === "light" ? "text-accent-400" : "text-accent-600",
            )}
          >
            {company.descriptor}
          </span>
        </span>
      )}
    </span>
  );

  if (!href) return content;

  return (
    <Link href={href} className="inline-flex shrink-0 items-center rounded-sm">
      <span className="sr-only">{company.name} — home</span>
      {content}
    </Link>
  );
}
