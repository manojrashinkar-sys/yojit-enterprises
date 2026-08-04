import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";

type Tone = "white" | "light" | "navy" | "gradient";

const toneClasses: Record<Tone, string> = {
  white: "bg-white",
  light: "bg-steel-50",
  navy: "bg-navy-900 text-steel-100",
  gradient: "bg-linear-to-b from-navy-900 to-navy-950 text-steel-100",
};

interface SectionProps {
  children: ReactNode;
  /** Background treatment. Sections alternate white / light down the page. */
  tone?: Tone;
  id?: string;
  className?: string;
  /** Set false when the child manages its own width (e.g. a full-bleed strip). */
  contained?: boolean;
  /** Use a tighter vertical rhythm. */
  compact?: boolean;
  "aria-labelledby"?: string;
}

/** Standard page section: consistent vertical rhythm and background tone. */
export function Section({
  children,
  tone = "white",
  id,
  className,
  contained = true,
  compact = false,
  "aria-labelledby": ariaLabelledBy,
}: SectionProps) {
  const padding = compact ? "py-14 sm:py-16" : "py-16 sm:py-20 lg:py-24";

  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={cn(toneClasses[tone], padding, className)}
    >
      {contained ? <Container>{children}</Container> : children}
    </section>
  );
}
