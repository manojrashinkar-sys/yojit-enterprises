import { ArrowRight } from "lucide-react";

import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ProductCard } from "@/components/product/ProductCard";
import { productCatalogue } from "@/data/products";

interface ProductCategoryGridProps {
  /** Show the section heading and the "view all" button (homepage). */
  withHeading?: boolean;
  /** Show WhatsApp enquiry buttons and applications (products overview page). */
  detailed?: boolean;
}

/** Grid of all eight product categories, used on the homepage and /products. */
export function ProductCategoryGrid({
  withHeading = true,
  detailed = false,
}: ProductCategoryGridProps) {
  // Two per row on phones: eight full-width cards buried the rest of the page.
  const grid = (
    <ul className="grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
      {productCatalogue.map((product, index) => (
        <Reveal
          as="li"
          key={product.slug}
          delay={Math.min(index, 4) * 0.06}
          className="h-full"
        >
          <ProductCard
            product={product}
            size="large"
            showWhatsApp={detailed}
            showApplications={detailed}
            // First row is above the fold on /products — do not lazy-load it.
            priority={detailed && index < 2}
          />
        </Reveal>
      ))}
    </ul>
  );

  if (!withHeading) return grid;

  return (
    <Section tone="light" aria-labelledby="categories-heading">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          id="categories-heading"
          eyebrow="Our product range"
          title="Equipment for Every Stage of Dairy Processing"
          description="From pasteurisation and paneer lines through to storage, cleaning, pipelines, packaging and automation — engineered in SS304 / SS316 and customisable according to project requirements."
        />

        <Button href="/products" variant="secondary" size="lg" className="shrink-0 self-start">
          View All Products
          <ArrowRight className="size-4.5" aria-hidden="true" />
        </Button>
      </div>

      <div className="mt-12">{grid}</div>
    </Section>
  );
}
