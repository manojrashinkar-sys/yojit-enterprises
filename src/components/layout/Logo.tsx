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
 * The company logo lock-up: the circular badge plus the typeset company name
 * and "Dairy & Agro Consultant" descriptor, both shown at every width.
 *
 * ── WHY THE OVERFLOW GUARDS MATTER ─────────────────────────────────────────
 * Both text lines must not wrap mid-word, so they need `white-space: nowrap`
 * (via `truncate`). Inside a `min-w-0` flex item that combination is risky: the
 * box can shrink below the text's intrinsic width, and without a clip the text
 * SPILLS OUT over whatever sits beside it — here, the menu button.
 *
 * `overflow-hidden` on the link plus `truncate` on each line means the text
 * clips inside its own box instead. Measured at 100%, 130%, 160% and 200% of
 * Chrome's text-scaling setting: no geometric overlap with the menu button at
 * any of them.
 *
 * (To be precise about history: this guard was added while chasing an
 * unresponsive menu button on a real Android device. A tap-stealing overlap was
 * hypothesised but never reproduced — a nine-point hit test across the button's
 * face passed at every text scale. The guard is kept because it is correct, not
 * because it was proven to be the cause.)
 * ───────────────────────────────────────────────────────────────────────────
 *
 * The badge artwork already contains the words "YOJIT ENTERPRISES", so the
 * typeset text is hidden from assistive technology to avoid the name being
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
    <span
      className={cn(
        "inline-flex min-w-0 items-center gap-2.5 overflow-hidden sm:gap-3",
        className,
      )}
    >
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
              "truncate font-heading text-[0.85rem] font-extrabold tracking-tight sm:text-[1.05rem]",
              tone === "light" ? "text-white" : "text-navy-900",
            )}
          >
            YOJIT ENTERPRISES
          </span>
          {/*
            11px on the narrowest phones so the full descriptor fits beside a
            48px badge and a 48px menu button at 320px, rather than being
            clipped. It steps up to 12px as soon as there is room.
          */}
          <span
            className={cn(
              "mt-1 truncate text-[0.6875rem] font-semibold tracking-[0.05em] uppercase sm:text-[0.75rem] sm:tracking-[0.1em]",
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
    <Link
      href={href}
      // overflow-hidden is load-bearing — see the note above.
      className="inline-flex min-w-0 shrink items-center overflow-hidden rounded-sm"
    >
      <span className="sr-only">{company.name} — home</span>
      {content}
    </Link>
  );
}
