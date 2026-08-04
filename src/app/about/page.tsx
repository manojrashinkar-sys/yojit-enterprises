import Image from "next/image";
import { Compass, Factory, Globe2, MapPin, ShieldCheck, Wrench } from "lucide-react";

import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Timeline } from "@/components/about/Timeline";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { QuoteCTA } from "@/components/sections/QuoteCTA";
import { StructuredData } from "@/components/seo/StructuredData";
import { CapabilityStats } from "@/components/home/CapabilityStats";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import {
  aboutMission,
  aboutOverview,
  aboutSections,
  marketsServed,
} from "@/data/company";
import { company, featureFlags } from "@/config/site";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
];

const sectionIcons = {
  compass: Compass,
  factory: Factory,
  shieldCheck: ShieldCheck,
  wrench: Wrench,
} as const;

export const metadata = pageMetadata({
  // The metadata template appends "| Yojit Enterprises", so the company name is
  // deliberately left out of the title itself.
  title: "About Us — Dairy Equipment Manufacturer, Nashik",
  description:
    "Yojit Enterprises is a dairy-equipment manufacturing and engineering company in Nashik, operating a 35,000 sq. ft. facility and delivering plant design, manufacturing, installation, commissioning and after-sales support.",
  path: "/about",
  keywords: [
    "about Yojit Enterprises",
    "dairy equipment manufacturer in Nashik",
    "dairy machinery company Maharashtra",
    "turnkey dairy plant solutions",
  ],
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Engineering Dairy Plants From Design to Handover"
        description={company.shortDescription}
        breadcrumbs={breadcrumbs}
      />

      {/* Company overview */}
      <Section aria-labelledby="overview-heading">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              id="overview-heading"
              eyebrow="Company overview"
              title="A Dairy Engineering Company, Not a Reseller"
            />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-steel-600 sm:text-lg">
              {aboutOverview.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Mission */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-lg border border-steel-200 bg-steel-50 p-7 sm:p-8">
              <span className="accent-rule" aria-hidden="true" />
              <h2 className="mt-5 font-heading text-xl text-navy-900">
                {aboutMission.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-steel-600">
                {aboutMission.body}
              </p>
              <p className="mt-6 border-t border-steel-200 pt-5 text-sm font-semibold text-accent-600">
                {company.tagline}
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Capability figures */}
      <CapabilityStats />

      {/* Engineering approach, manufacturing, quality, service */}
      <Section aria-labelledby="capabilities-detail-heading">
        <SectionHeading
          id="capabilities-detail-heading"
          eyebrow="How we work"
          title="Engineering, Manufacturing and Service"
        />

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:gap-14">
          {aboutSections.map((section, index) => {
            const Icon = sectionIcons[section.icon];
            return (
              <Reveal key={section.heading} delay={Math.min(index, 4) * 0.07}>
                <article>
                  <span className="inline-flex size-11 items-center justify-center rounded-md bg-royal-50 text-royal-700">
                    <Icon className="size-5.5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-heading text-xl text-navy-900">
                    {section.heading}
                  </h3>
                  <div className="mt-4 space-y-3.5 text-[0.95rem] leading-relaxed text-steel-600">
                    {section.body.map((paragraph) => (
                      <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Company journey */}
      <Section tone="light" aria-labelledby="journey-heading">
        <SectionHeading
          id="journey-heading"
          eyebrow="Company journey"
          title="How the Company Has Grown"
          description="The milestones recorded in the company profile."
        />
        <div className="mt-14">
          <Timeline />
        </div>
      </Section>

      {/* Turnkey process */}
      <Section aria-labelledby="process-heading">
        <SectionHeading
          id="process-heading"
          eyebrow="Project delivery"
          title="Our Turnkey Delivery Process"
          description="The seven stages every project follows. This describes the company's own working process — it is not a certification or an audited quality standard."
        />
        <div className="mt-14">
          <ProcessSteps />
        </div>
      </Section>

      {/* Manufacturing strength — visual */}
      <Section tone="light" aria-labelledby="facility-heading">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading
              id="facility-heading"
              eyebrow="Manufacturing"
              title="Fabrication, Assembly and Testing In-House"
              description="Skids, tanks, silos and pipe spools are fabricated and assembled at the company's own 35,000 sq. ft. facility, which keeps quality control and project scheduling under the company's direct management."
            />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative aspect-4/3 w-full overflow-hidden rounded-lg border border-steel-200 bg-white">
              <Image
                src="/images/products/pipeline-fabrication-spools.webp"
                alt="Fabricated stainless steel pipe spools with TC ferrule ends laid out in the workshop"
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 600px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Why choose us */}
      <WhyChooseUs />

      {/* Markets served */}
      <Section tone="light" aria-labelledby="markets-heading">
        <SectionHeading
          id="markets-heading"
          eyebrow="Markets served"
          title="Where Our Equipment Is Installed"
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-lg border border-steel-200 bg-white p-7">
              <span className="inline-flex size-11 items-center justify-center rounded-md bg-royal-50 text-royal-700">
                <MapPin className="size-5.5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-heading text-lg text-navy-900">India</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-steel-600">
                {marketsServed.domestic}
              </p>
            </div>
          </Reveal>

          {/*
            International markets. Gated on featureFlags.showInternationalClaims
            because the overseas installation claim is specific and checkable —
            set the flag to false in src/config/site.ts if it cannot be evidenced.
          */}
          {featureFlags.showInternationalClaims ? (
            <Reveal delay={0.08}>
              <div className="h-full rounded-lg border border-steel-200 bg-white p-7">
                <span className="inline-flex size-11 items-center justify-center rounded-md bg-royal-50 text-royal-700">
                  <Globe2 className="size-5.5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-heading text-lg text-navy-900">
                  International
                </h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-steel-600">
                  {marketsServed.international}
                </p>
              </div>
            </Reveal>
          ) : null}
        </div>
      </Section>

      <QuoteCTA />

      <StructuredData schema={breadcrumbSchema(breadcrumbs)} />
    </>
  );
}
