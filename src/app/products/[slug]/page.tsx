import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Gauge, MessageCircle } from "lucide-react";

import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { FeatureList } from "@/components/product/FeatureList";
import { SpecificationTable } from "@/components/product/SpecificationTable";
import { RelatedProducts } from "@/components/product/RelatedProducts";
import { ImageGallery } from "@/components/gallery/ImageGallery";
import { QuoteCTA } from "@/components/sections/QuoteCTA";
import { StructuredData } from "@/components/seo/StructuredData";
import { productCatalogue, getProduct } from "@/data/products";
import { productWhatsAppHref } from "@/lib/contact-links";
import { breadcrumbSchema, pageMetadata, serviceSchema } from "@/lib/seo";

/**
 * One reusable template renders all eight product category pages. Each page's
 * content lives in `src/data/products.ts`, so adding a category is a data edit
 * plus one entry in `productCategories` in `src/config/site.ts` — no new JSX.
 */

/** Fully static: every category is prerendered at build time. */
export function generateStaticParams() {
  return productCatalogue.map((product) => ({ slug: product.slug }));
}

/** Any slug outside the catalogue renders the custom 404 page. */
export const dynamicParams = false;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    return pageMetadata({
      title: "Product not found",
      description: "The requested product category could not be found.",
      path: `/products/${slug}`,
    });
  }

  return pageMetadata({
    title: product.seo.title,
    description: product.seo.description,
    path: `/products/${product.slug}`,
    image: product.image.src,
    keywords: product.seo.keywords,
  });
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) notFound();

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: product.shortName, href: `/products/${product.slug}` },
  ];

  const whatsAppLink = productWhatsAppHref(product.name);
  // Studio cut-outs (fittings) need `contain`; photographs need `cover`.
  const isCutout = product.slug === "dairy-fittings";

  return (
    <>
      {/* Product hero */}
      <PageHero
        eyebrow="Product"
        title={product.name}
        description={product.summary}
        breadcrumbs={breadcrumbs}
      >
        <div className="flex flex-col gap-4">
          {product.capacity ? (
            <p className="inline-flex w-fit items-center gap-2 rounded-md border border-white/20 bg-white/8 px-3.5 py-2 text-sm font-semibold text-white">
              <Gauge className="size-4 text-accent-400" aria-hidden="true" />
              Available capacities: {product.capacity}
            </p>
          ) : null}

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="/contact#enquiry" size="lg">
              Request a Quote
            </Button>
            <Button href={whatsAppLink} variant="whatsapp" size="lg">
              <MessageCircle className="size-4.5" aria-hidden="true" />
              Enquire on WhatsApp
            </Button>
          </div>
        </div>
      </PageHero>

      {/* Overview + lead image */}
      <Section aria-labelledby="overview-heading">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading id="overview-heading" eyebrow="Overview" title="Product overview" />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-steel-600 sm:text-lg">
              {product.overview.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative aspect-4/3 w-full overflow-hidden rounded-lg border border-steel-200 bg-steel-100">
              <Image
                src={product.image.src}
                alt={product.image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 600px, 100vw"
                className={isCutout ? "object-contain p-10" : "object-cover"}
              />
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Benefits + features */}
      <Section tone="light" aria-labelledby="benefits-heading">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading id="benefits-heading" eyebrow="Benefits" title="Key benefits" />
            <FeatureList items={product.benefits} className="mt-8" />
          </div>

          <div>
            <SectionHeading eyebrow="Engineering" title="Key features" />
            <FeatureList items={product.features} className="mt-8" />
          </div>
        </div>
      </Section>

      {/* Technical specifications */}
      <Section aria-labelledby="specs-heading">
        <SectionHeading
          id="specs-heading"
          eyebrow="Technical data"
          title="Technical specifications"
          description="Standard ranges available. Specifications are subject to final engineering requirements for each project."
        />

        <div className="mt-10 space-y-12">
          {product.specifications.map((group) => (
            <SpecificationTable key={group.title ?? "specs"} group={group} />
          ))}
        </div>
      </Section>

      {/* Available configurations */}
      <Section tone="light" aria-labelledby="configurations-heading">
        <SectionHeading
          id="configurations-heading"
          eyebrow="Range"
          title="Available configurations"
          description="Equipment and options available within this category. Customisable according to project requirements."
        />

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {product.configurations.map((group, index) => (
            <Reveal
              as="li"
              key={group.title}
              delay={Math.min(index, 4) * 0.06}
              className="h-full"
            >
              <div className="h-full rounded-lg border border-steel-200 bg-white p-6">
                <h3 className="font-heading text-base leading-snug text-navy-900">
                  {group.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-sm leading-relaxed text-steel-600"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.75 size-1.5 shrink-0 rounded-full bg-accent-500"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* Applications */}
      <Section aria-labelledby="applications-heading">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              id="applications-heading"
              eyebrow="Where it is used"
              title="Applications"
              description="Typical duties this equipment is engineered to support."
            />
          </div>
          <div className="lg:col-span-7">
            <FeatureList items={product.applications} columns={2} />
          </div>
        </div>
      </Section>

      {/* Gallery */}
      {product.gallery.length > 0 ? (
        <Section tone="light" aria-labelledby="gallery-heading">
          <SectionHeading
            id="gallery-heading"
            eyebrow="Gallery"
            title="Product images"
            description="Photographs supplied by Yojit Enterprises. Select an image to enlarge it."
          />
          <div className="mt-10">
            <ImageGallery
              images={[...product.gallery]}
              fit={isCutout ? "contain" : "cover"}
              columns={isCutout ? 5 : 3}
            />
          </div>
        </Section>
      ) : null}

      {/* CTA */}
      <QuoteCTA
        heading={`Enquire About ${product.shortName}`}
        description="Share your production capacity, product type and automation requirement, and our engineering team will respond with a suitable configuration."
        productName={product.name}
      />

      {/* Related products */}
      <RelatedProducts slug={product.slug} />

      <StructuredData
        schema={[
          breadcrumbSchema(breadcrumbs),
          serviceSchema({
            name: product.name,
            description: product.seo.description,
            path: `/products/${product.slug}`,
            image: product.image.src,
          }),
        ]}
      />
    </>
  );
}
