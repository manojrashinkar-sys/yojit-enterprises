import Image from "next/image";

import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { showCustomerLogosNow } from "@/config/site";
import { customerLogos } from "@/data/customers";

/**
 * Customer & industry logo grid.
 *
 * ⚠️  THIRD-PARTY TRADEMARKS — PUBLISH ONLY WITH WRITTEN PERMISSION.
 * The logos below belong to their respective owners, not to Yojit Enterprises.
 * They are reproduced from page 11 of the supplied brochure. Confirm written
 * permission from each brand before this section goes live; see the full note
 * in `src/data/customers.ts`.
 *
 * The entire section is gated on `showCustomerLogosNow()` in
 * `src/config/site.ts`, which combines the master switch with an expiry date.
 * When either fails, the heading, the grid and the surrounding spacing all
 * disappear — the homepage still reads correctly with nothing left behind.
 *
 * The expiry is checked on the server at render/revalidation time, so the
 * section removes itself when the deadline passes without needing a redeploy.
 *
 * The heading is deliberately neutral, and no endorsement, testimonial or
 * performance claim is attached to any logo.
 */
export function CustomerLogoGrid() {
  if (!showCustomerLogosNow() || customerLogos.length === 0) return null;

  return (
    <Section tone="light" aria-labelledby="customers-heading">
      <SectionHeading
        id="customers-heading"
        eyebrow="Industry"
        title="Customers & Industry Associations"
        description="Brands and organisations across the dairy and food-processing industry that Yojit Enterprises has worked with."
        align="center"
      />

      {/*
        Fixed-height containers with `object-contain` keep every logo at its
        natural proportions — nothing is stretched, cropped or distorted, and
        wordmarks stay legible down to the two-column mobile grid.
      */}
      <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5">
        {customerLogos.map((logo) => (
          <li
            key={logo.src}
            className="flex h-24 items-center justify-center rounded-lg border border-steel-200 bg-white p-4 transition-colors hover:border-steel-300 sm:h-28"
          >
            <Image
              src={logo.src}
              alt={logo.name}
              width={logo.width}
              height={logo.height}
              loading="lazy"
              sizes="(min-width: 1024px) 180px, (min-width: 640px) 22vw, 40vw"
              className="max-h-full w-auto object-contain"
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}
