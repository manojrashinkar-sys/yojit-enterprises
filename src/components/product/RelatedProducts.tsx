import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ProductCard } from "@/components/product/ProductCard";
import { getRelatedProducts } from "@/data/products";

interface RelatedProductsProps {
  /** Slug of the current product, which is excluded from the results. */
  slug: string;
}

/** "Related products" strip shown at the foot of every product detail page. */
export function RelatedProducts({ slug }: RelatedProductsProps) {
  const related = getRelatedProducts(slug, 3);
  if (related.length === 0) return null;

  return (
    <Section tone="light" aria-labelledby="related-heading">
      <SectionHeading
        id="related-heading"
        eyebrow="Explore more"
        title="Related products"
      />

      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((product, index) => (
          <Reveal as="li" key={product.slug} delay={index * 0.07} className="h-full">
            <ProductCard product={product} />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
