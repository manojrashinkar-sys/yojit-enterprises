import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** Small uppercase label above the heading. */
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  /** Heading level — keeps the document outline correct on every page. */
  as?: "h1" | "h2" | "h3";
  /** `id` for the heading, so the parent section can reference it. */
  id?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}

/** Section heading: eyebrow, accent rule, title and optional lead paragraph. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  as: Tag = "h2",
  id,
  align = "left",
  tone = "dark",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "max-w-3xl",
        centered && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "mb-3 text-xs font-semibold tracking-[0.16em] uppercase",
            tone === "light" ? "text-accent-400" : "text-accent-600",
          )}
        >
          {eyebrow}
        </p>
      ) : null}

      <span className={cn("accent-rule mb-5", centered && "mx-auto")} aria-hidden="true" />

      <Tag
        id={id}
        className={cn(
          "text-3xl leading-[1.15] sm:text-4xl lg:text-[2.6rem]",
          tone === "light" && "text-white",
        )}
      >
        {title}
      </Tag>

      {description ? (
        <div
          className={cn(
            "mt-5 space-y-4 text-base leading-relaxed sm:text-lg",
            tone === "light" ? "text-steel-200" : "text-steel-600",
          )}
        >
          {typeof description === "string" ? <p>{description}</p> : description}
        </div>
      ) : null}
    </div>
  );
}
