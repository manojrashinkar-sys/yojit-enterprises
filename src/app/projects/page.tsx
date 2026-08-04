import { Info } from "lucide-react";

import { Section } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { ProjectGallery } from "@/components/gallery/ProjectGallery";
import { QuoteCTA } from "@/components/sections/QuoteCTA";
import { StructuredData } from "@/components/seo/StructuredData";
import { projects } from "@/data/projects";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
];

export const metadata = pageMetadata({
  title: "Projects & Installations Gallery",
  description:
    "Photographs of Yojit Enterprises equipment and installations: milk pasteurisation plants, paneer processing lines, CIP systems, storage silos, stainless steel pipelines and control panels.",
  path: "/projects",
  keywords: [
    "dairy plant installation photos",
    "milk pasteurisation plant installation",
    "dairy pipeline installation India",
    "CIP system installation",
    "milk silo installation",
  ],
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Projects & Installations"
        description="Equipment manufactured and installed by Yojit Enterprises. Select any photograph to view it at full size."
        breadcrumbs={breadcrumbs}
      />

      <Section>
        {/*
          ── ADDING VERIFIED PROJECT DETAILS ──────────────────────────────────
          Labels below are deliberately neutral. The brochure does not attribute
          any photograph to a named project, client, location, capacity or
          completion date, so none is claimed here.

          To publish real project details once the company confirms them, fill in
          the optional `client`, `location`, `capacity`, `year` and `scope`
          fields on the relevant entry in `src/data/projects.ts`. Each field
          renders only when present, so partial detail is fine. Naming a client
          also needs that client's permission.
          ─────────────────────────────────────────────────────────────────────
        */}
        <ProjectGallery projects={projects} />

        <div className="mt-12 flex max-w-3xl gap-4 rounded-lg border border-steel-200 bg-steel-50 p-5 sm:p-6">
          <Info className="mt-0.5 size-5 shrink-0 text-accent-600" aria-hidden="true" />
          <div className="text-sm leading-relaxed text-steel-600">
            <p className="font-semibold text-navy-900">About these photographs</p>
            <p className="mt-2">
              Each item is labelled by the type of equipment shown. Client names, sites,
              capacities and completion dates are not published here. For project references
              relevant to your requirement, please contact the engineering team directly.
            </p>
          </div>
        </div>
      </Section>

      <QuoteCTA
        heading="Planning a Similar Installation?"
        description="Tell us about your site, product range and target capacity, and our engineering team will propose a scope of supply."
      />

      <StructuredData schema={breadcrumbSchema(breadcrumbs)} />
    </>
  );
}
