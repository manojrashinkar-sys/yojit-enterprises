import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

export interface Crumb {
  name: string;
  href: string;
}

interface BreadcrumbsProps {
  items: Crumb[];
  /** `light` for use over dark page heroes. */
  tone?: "dark" | "light";
  className?: string;
}

/**
 * Breadcrumb trail. The last item is the current page and is marked with
 * `aria-current="page"` rather than being a link.
 *
 * The matching BreadcrumbList JSON-LD is emitted from the page, built from the
 * same `items` array, so the markup and the structured data cannot drift apart.
 */
export function Breadcrumbs({ items, tone = "dark", className }: BreadcrumbsProps) {
  const linkColor =
    tone === "light"
      ? "text-steel-300 hover:text-white"
      : "text-steel-500 hover:text-royal-700";
  const currentColor = tone === "light" ? "text-white" : "text-navy-900";

  return (
    <nav aria-label="Breadcrumb" className={cn("text-sm", className)}>
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-x-1.5">
              {index > 0 ? (
                <ChevronRight
                  className={cn(
                    "size-3.5 shrink-0",
                    tone === "light" ? "text-steel-500" : "text-steel-400",
                  )}
                  aria-hidden="true"
                />
              ) : null}

              {/* min-h-10 keeps each crumb a comfortable tap target on mobile. */}
              {isLast ? (
                <span
                  aria-current="page"
                  className={cn("inline-flex min-h-10 items-center font-medium", currentColor)}
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={cn("inline-flex min-h-10 items-center transition-colors", linkColor)}
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
