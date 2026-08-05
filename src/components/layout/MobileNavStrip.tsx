"use client";

import Link from "next/link";

import { mainNav } from "@/config/site";
import { cn } from "@/lib/utils";

interface MobileNavStripProps {
  pathname: string;
}

/**
 * Always-visible top-level navigation for phones and small tablets.
 *
 * ── WHY THIS EXISTS ────────────────────────────────────────────────────────
 * The hamburger menu was reported as unresponsive on a real Chrome for Android
 * device. It could not be reproduced remotely: no overlapping element, no missed
 * hit across a nine-point grid on the button's face, and taps open the panel at
 * every text-scaling level tested.
 *
 * Rather than keep guessing at an unreproducible fault, navigation no longer
 * depends on that button at all. These are plain `<a>` links in a scrollable
 * row — no JavaScript state, no overlay, no focus trapping, nothing that can
 * fail. If the menu ever misbehaves again, every page is still one tap away.
 *
 * The hamburger remains for the full menu, including the product sub-categories
 * and the contact block.
 * ───────────────────────────────────────────────────────────────────────────
 */
export function MobileNavStrip({ pathname }: MobileNavStripProps) {
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav
      aria-label="Sections"
      className="scroll-x border-b border-steel-200 bg-steel-50 lg:hidden"
    >
      <ul className="flex w-max items-stretch px-2">
        {mainNav.map((item) => {
          const active = isActive(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex min-h-11 items-center px-3.5 text-[0.85rem] font-semibold whitespace-nowrap transition-colors",
                  active ? "text-royal-700" : "text-steel-700 active:text-navy-900",
                )}
              >
                {item.label}
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-0 h-0.5 rounded-t-full bg-royal-700"
                  />
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
