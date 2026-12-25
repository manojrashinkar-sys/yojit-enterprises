"use client";

import { useEffect, useRef, useState } from "react";
import { Pointer } from "lucide-react";

import { developerCredit } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * "Designed & developed by" line at the foot of the page.
 *
 * Underlined text alone does not read as a link to every visitor, so a small
 * hand with "Click here to open" sits beside it and nudges toward the link.
 * The nudge only runs while the line is on screen (IntersectionObserver), and
 * the hint is always visible: the animation moves it, never reveals it.
 *
 * Layout: on phones the hint drops to its own line with the hand pointing up
 * at the link; from `sm` up it sits inline with the hand pointing left.
 */
export function DeveloperCredit() {
  const ref = useRef<HTMLParagraphElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.6,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <p
      ref={ref}
      className="mt-6 border-t border-navy-800 pt-5 text-center text-sm font-semibold text-steel-500"
    >
      {developerCredit.prefix}{" "}
      <a
        href={developerCredit.href}
        target="_blank"
        rel="noopener"
        className="text-steel-200 underline decoration-white/35 underline-offset-4 transition-colors hover:text-accent-400 hover:decoration-accent-400"
      >
        {developerCredit.label}
      </a>
      {/* Duplicate target for the hint itself; hidden from assistive tech and
          the tab order so the link is announced once. */}
      <a
        href={developerCredit.href}
        target="_blank"
        rel="noopener"
        aria-hidden="true"
        tabIndex={-1}
        className={cn(
          "credit-hint mt-2 flex items-center justify-center gap-1.5 text-xs font-semibold text-accent-400 hover:text-white",
          "sm:mt-0 sm:ml-3 sm:inline-flex sm:align-middle",
          inView && "is-active",
        )}
      >
        <Pointer className="credit-hand size-4 shrink-0 sm:-rotate-90" />
        Click here to open
      </a>
    </p>
  );
}
