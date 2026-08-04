"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  /** Stagger delay in seconds, for grids of cards. */
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article";
}

/**
 * One subtle entrance animation, used across the site: a short rise and fade
 * when the element scrolls into view, played once.
 *
 * Under `prefers-reduced-motion` the content renders in its final state with no
 * animation at all — `useReducedMotion` is read on the client, so the element is
 * never left invisible for users who disable motion.
 */
export function Reveal({ children, delay = 0, className, as = "div" }: RevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const MotionTag = motion[as];

  if (shouldReduceMotion) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}
