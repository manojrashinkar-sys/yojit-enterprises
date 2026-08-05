import Image from "next/image";
import Link from "next/link";

import { company, site } from "@/config/site";
import { cn } from "@/lib/utils";

interface LogoProps {
  /** Rendered pixel height of the badge. */
  size?: number;
  /** `light` inverts the wordmark colours for dark backgrounds. */
  tone?: "dark" | "light";
  /** Set true on the header logo so it is fetched with the hero. */
  priority?: boolean;
  /** Wrap in a link to the homepage. */
  href?: string;
  className?: string;
  /** Badge only, no typeset name — used inside the mobile menu header. */
  markOnly?: boolean;
}

/**
 * The company logo lock-up: the circular badge from the brochure plus the
 * typeset company name and descriptor.
 *
 * The company NAME is shown at every width, including the smallest phones — the
 * badge alone is not identifiable, and a visitor landing on a phone should be
 * able to read who they are dealing with. Only the longer "Dairy & Agro
 * Consultant" descriptor waits until there is room for it at `sm`.
 *
 * The supplied badge artwork already contains the words "YOJIT ENTERPRISES", so
 * the typeset text is hidden from assistive technology to avoid the name being
 * announced twice — the accessible name comes from the image alt text.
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
    <span className={cn("inline-flex min-w-0 items-center gap-2.5 sm:gap-3", className)}>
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
        <span aria-hidden="true" className="flex min-w-0 flex-col leading-none">
          <span
            className={cn(
              "font-heading text-[0.8rem] font-extrabold tracking-tight whitespace-nowrap sm:text-[1.05rem]",
              tone === "light" ? "text-white" : "text-navy-900",
            )}
          >
            YOJIT ENTERPRISES
          </span>
          {/* Descriptor appears once there is horizontal room for it. */}
          <span
            className={cn(
              "mt-1 hidden text-[0.75rem] font-semibold tracking-[0.11em] whitespace-nowrap uppercase sm:block",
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
    <Link href={href} className="inline-flex min-w-0 shrink items-center rounded-sm">
      <span className="sr-only">{company.name} — home</span>
      {content}
    </Link>
  );
}
