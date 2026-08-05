import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Gauge, MessageCircle } from "lucide-react";

import { productWhatsAppHref } from "@/lib/contact-links";
import type { ProductCategory } from "@/data/products";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: ProductCategory;
  /** Larger image area — used for the homepage grid. */
  size?: "default" | "large";
  /** Show the "Enquire on WhatsApp" action (products overview page). */
  showWhatsApp?: boolean;
  /** Show the applications list (products overview page). */
  showApplications?: boolean;
  /** Set on the first cards so their images are not lazy-loaded. */
  priority?: boolean;
}

/**
 * Product category card.
 *
 * The whole card is a link to the detail page (via a stretched overlay), while
 * the WhatsApp action sits above it in the stacking order so it remains a
 * separate, independently clickable target. This keeps one accessible link per
 * destination — no nested interactive elements.
 */
export function ProductCard({
  product,
  size = "default",
  showWhatsApp = false,
  showApplications = false,
  priority = false,
}: ProductCardProps) {
  const href = `/products/${product.slug}`;

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-lg border border-steel-200 bg-white",
        "transition-all duration-300 hover:border-steel-300 hover:shadow-[0_10px_30px_rgb(1_34_69/0.09)]",
        "focus-within:border-royal-500",
      )}
    >
      {/* Image */}
      <div
        className={cn(
          "relative w-full overflow-hidden bg-steel-100",
          size === "large" ? "aspect-16/10" : "aspect-4/3",
        )}
      >
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          priority={priority}
          loading={priority ? undefined : "lazy"}
          sizes="(min-width: 1280px) 400px, (min-width: 1024px) 33vw, 50vw"
          className={cn(
            "object-cover transition-transform duration-500 group-hover:scale-[1.035]",
            // Fittings are studio cut-outs on white — contain keeps them whole.
            product.slug === "dairy-fittings" && "object-contain p-3 sm:p-6",
          )}
        />

        {product.capacity ? (
          <p className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-sm bg-navy-900/90 px-1.5 py-0.5 text-[0.7rem] font-semibold text-white backdrop-blur-sm sm:top-3 sm:left-3 sm:gap-1.5 sm:px-2.5 sm:py-1 sm:text-[0.75rem]">
            <Gauge className="size-3 shrink-0 text-accent-400 sm:size-3.5" aria-hidden="true" />
            {product.capacity}
          </p>
        ) : null}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-3.5 sm:p-6">
        <h3
          className={cn(
            "font-heading leading-snug text-navy-900",
            size === "large" ? "text-[0.9rem] sm:text-lg lg:text-xl" : "text-[0.9rem] sm:text-base lg:text-lg",
          )}
        >
          {product.name}
        </h3>

        <p className="mt-2 line-clamp-4 flex-1 text-[0.8rem] leading-relaxed text-steel-600 sm:mt-2.5 sm:line-clamp-none sm:text-sm">
          {product.summary}
        </p>

        {showApplications ? (
          <div className="mt-4">
            <p className="text-[0.7rem] font-semibold tracking-[0.08em] text-steel-500 uppercase sm:text-[0.75rem] sm:tracking-[0.1em]">
              Key applications
            </p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {product.applications.slice(0, 3).map((application) => (
                <li
                  key={application}
                  className="rounded-sm bg-steel-100 px-2 py-1 text-[0.75rem] font-medium text-steel-700"
                >
                  {application}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-steel-200 pt-3 sm:mt-5 sm:gap-3 sm:pt-4">
          <span className="inline-flex items-center gap-1 text-[0.8rem] font-semibold text-royal-700 transition-colors group-hover:text-royal-800 sm:gap-1.5 sm:text-sm">
            View Details
            <ArrowRight
              className="size-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 sm:size-4"
              aria-hidden="true"
            />
          </span>

          {showWhatsApp ? (
            <a
              href={productWhatsAppHref(product.name)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Enquire about ${product.name} on WhatsApp`}
              className="relative z-20 inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-steel-300 text-[#128C4A] transition-colors hover:border-[#128C4A] hover:bg-[#128C4A] hover:text-white sm:size-11"
            >
              <MessageCircle className="size-4 sm:size-4.5" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>

      {/* Stretched link — makes the whole card clickable with one <a>. */}
      <Link href={href} className="absolute inset-0 z-10">
        <span className="sr-only">{`View details for ${product.name}`}</span>
      </Link>
    </article>
  );
}
