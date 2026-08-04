import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

interface FeatureListProps {
  items: readonly string[];
  /** Single or two columns from `sm` upwards. */
  columns?: 1 | 2;
  tone?: "dark" | "light";
  className?: string;
}

/** Checked bullet list, used for benefits, features and application lists. */
export function FeatureList({
  items,
  columns = 1,
  tone = "dark",
  className,
}: FeatureListProps) {
  return (
    <ul
      className={cn(
        "grid gap-x-8 gap-y-3",
        columns === 2 && "sm:grid-cols-2",
        className,
      )}
    >
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span
            className={cn(
              "mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full",
              tone === "light" ? "bg-accent-500/20" : "bg-royal-50",
            )}
          >
            <Check
              className={cn(
                "size-3.5",
                tone === "light" ? "text-accent-400" : "text-royal-700",
              )}
              aria-hidden="true"
              strokeWidth={3}
            />
          </span>
          <span
            className={cn(
              "text-[0.95rem] leading-relaxed",
              tone === "light" ? "text-steel-200" : "text-steel-700",
            )}
          >
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}
