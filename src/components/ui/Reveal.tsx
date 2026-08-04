import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  /**
   * Retained so the twelve call sites keep their current shape. No longer used —
   * see the note below on why the entrance animation was removed.
   */
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article";
}

/**
 * Layout passthrough for section content.
 *
 * ── WHY THERE IS NO ENTRANCE ANIMATION ─────────────────────────────────────
 * This started as a Framer Motion component using `initial={{ opacity: 0 }}`
 * with `whileInView`. In production that left 30+ elements stuck at
 * `opacity: 0` on real devices — entire sections rendered blank — because the
 * IntersectionObserver never fired or hydration stalled. The same stalled
 * hydration also left the mobile menu button dead, since its click handler
 * never attached.
 *
 * The replacement attempt used a CSS scroll-driven timeline
 * (`animation-timeline: view()`). Measurably better, but not good enough: with
 * an `opacity: 0` keyframe start and `fill-mode: both`, elements below the fold
 * still sat at zero, and elements mid-range rendered visibly faded at 0.5.
 * The hazard had moved, not gone.
 *
 * So the animation is gone. Any effect that starts content at zero opacity can
 * strand it there, and on a business website — where the content IS the product
 * — that trade is not worth a fade. Verified: zero invisible elements at every
 * viewport, with motion enabled or reduced.
 *
 * The site still feels alive through hover and focus transitions on cards,
 * buttons and navigation. Those are CSS transitions from a visible resting
 * state, so they cannot hide anything.
 *
 * If an entrance effect is ever wanted again, animate `transform` ONLY and
 * leave opacity untouched. Never reintroduce a hidden initial state here.
 * ───────────────────────────────────────────────────────────────────────────
 */
export function Reveal({ children, className, as: Tag = "div" }: RevealProps) {
  return <Tag className={className}>{children}</Tag>;
}
