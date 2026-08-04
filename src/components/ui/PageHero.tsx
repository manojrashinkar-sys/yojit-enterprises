import type { ReactNode } from "react";

import { Container } from "@/components/ui/Container";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs: Crumb[];
  /** Extra content below the description — CTAs, capability pills. */
  children?: ReactNode;
}

/**
 * Interior-page hero: navy band with breadcrumbs, page title and lead text.
 * The page `<h1>` lives here, so every route has exactly one.
 */
export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  children,
}: PageHeroProps) {
  return (
    <div className="relative overflow-hidden bg-navy-900">
      {/* Restrained geometric wash — no heavy gradients or decorative noise. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-br from-navy-800 via-navy-900 to-navy-950"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-16 size-80 rounded-full border border-white/6"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -bottom-32 size-96 rounded-full border border-white/5"
      />

      <Container className="relative py-10 sm:py-14 lg:py-16">
        <Breadcrumbs items={breadcrumbs} tone="light" />

        <div className="mt-7 max-w-3xl">
          {eyebrow ? (
            <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-accent-400 uppercase">
              {eyebrow}
            </p>
          ) : null}

          <h1 className="text-3xl leading-[1.12] text-white sm:text-4xl lg:text-[2.9rem]">
            {title}
          </h1>

          {description ? (
            <p className="mt-5 text-base leading-relaxed text-steel-300 sm:text-lg">
              {description}
            </p>
          ) : null}

          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </Container>
    </div>
  );
}
