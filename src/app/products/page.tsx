import { Section } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { StructuredData } from "@/components/seo/StructuredData";
import { ProductCategoryGrid } from "@/components/home/ProductCategoryGrid";
import { QuoteCTA } from "@/components/sections/QuoteCTA";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
];

export const metadata = pageMetadata({
  title: "Dairy Processing Equipment & Machinery",
  description:
    "The full Yojit Enterprises product range: milk pasteurisation plants, paneer and cheese equipment, storage silos and tanks, CIP systems, packaging machinery, SS pipeline fabrication, SS304 / SS316 dairy fittings and automation panels.",
  path: "/products",
  keywords: [
    "dairy processing equipment India",
    "dairy machinery manufacturer",
    "dairy plant equipment supplier Nashik",
    "turnkey dairy plant solutions",
    "milk processing equipment manufacturer",
  ],
});

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Product range"
        title="Dairy Processing Equipment & Machinery"
        description="Eight equipment categories covering the whole dairy process — receiving and chilling, pasteurisation, paneer and cheese, bulk storage, cleaning, pipelines, packaging and automation. All built in SS304 / SS316 and customisable according to project requirements."
        breadcrumbs={breadcrumbs}
      />

      <Section>
        <ProductCategoryGrid withHeading={false} detailed />

        <p className="mt-12 max-w-3xl border-l-2 border-steel-300 pl-5 text-sm leading-relaxed text-steel-500">
          Capacities and specifications shown are the standard ranges available. Final
          specifications are confirmed against the approved engineering design for each
          project. This website is a product catalogue — there is no online ordering or
          pricing. Send your requirement to the engineering team for a quotation.
        </p>
      </Section>

      <QuoteCTA
        heading="Not Sure Which Configuration You Need?"
        description="Send us your production capacity, product type and available utilities. Our engineering team will propose a suitable configuration."
      />

      <StructuredData schema={breadcrumbSchema(breadcrumbs)} />
    </>
  );
}
