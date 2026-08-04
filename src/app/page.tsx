import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StructuredData } from "@/components/seo/StructuredData";
import { HeroSection } from "@/components/home/HeroSection";
import { CompanyIntro } from "@/components/home/CompanyIntro";
import { CapabilityStats } from "@/components/home/CapabilityStats";
import { ProductCategoryGrid } from "@/components/home/ProductCategoryGrid";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { FeaturedSolutions } from "@/components/home/FeaturedSolutions";
import { IndustriesServed } from "@/components/home/IndustriesServed";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { CustomerLogoGrid } from "@/components/sections/CustomerLogoGrid";
import { QuoteCTA } from "@/components/sections/QuoteCTA";
import { pageMetadata, webSiteSchema } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Dairy Processing Equipment Manufacturer in Nashik",
  description:
    "Yojit Enterprises designs and manufactures milk pasteurisation plants, paneer processing plants, milk storage silos, CIP systems, SS304 / SS316 dairy pipelines, fittings and turnkey dairy plants.",
  path: "/",
  keywords: [
    "dairy equipment manufacturer in Nashik",
    "milk pasteurisation plant manufacturer",
    "paneer processing plant manufacturer",
    "dairy processing equipment India",
    "CIP system manufacturer",
    "milk storage silo manufacturer",
    "SS dairy pipeline fabrication",
    "dairy packaging machinery",
    "turnkey dairy plant solutions",
    "SS304 dairy fittings supplier",
  ],
});

export default function HomePage() {
  return (
    <>
      {/* A. Hero */}
      <HeroSection />

      {/* C. Key capability counters — placed directly under the hero so the
          headline facts are the first thing after the pitch. */}
      <CapabilityStats />

      {/* B. Company introduction */}
      <CompanyIntro />

      {/* D. Product categories */}
      <ProductCategoryGrid />

      {/* E. Why choose Yojit Enterprises */}
      <WhyChooseUs />

      {/* F. Featured solutions */}
      <FeaturedSolutions />

      {/* G. Turnkey workflow */}
      <Section aria-labelledby="process-heading">
        <SectionHeading
          id="process-heading"
          eyebrow="How we work"
          title="Our Turnkey Delivery Process"
          description="The seven stages Yojit Enterprises follows on a project, from first enquiry through to operator training and after-sales support. This describes the company's own working process — it is not a certification or an audited quality standard."
        />
        <div className="mt-14">
          <ProcessSteps />
        </div>
      </Section>

      {/* H. Industries served */}
      <IndustriesServed />

      {/* I. Customer logos — renders only when featureFlags.showCustomerLogos
          is true. See src/data/customers.ts for the permission requirement. */}
      <CustomerLogoGrid />

      {/* J. Final CTA */}
      <QuoteCTA />

      <StructuredData schema={webSiteSchema()} />
    </>
  );
}
