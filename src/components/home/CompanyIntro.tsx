import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

/** Homepage company introduction, with a supporting facility photograph. */
export function CompanyIntro() {
  return (
    <Section aria-labelledby="intro-heading">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <SectionHeading
            id="intro-heading"
            eyebrow="About Yojit Enterprises"
            title="Complete Dairy Engineering Under One Roof"
          />

          <div className="mt-6 space-y-4 text-base leading-relaxed text-steel-600 sm:text-lg">
            <p>
              Yojit Enterprises is a dairy-equipment manufacturing and engineering company
              delivering reliable, hygienic and technologically advanced machinery.
            </p>
            <p>
              The company provides end-to-end support — from plant design and equipment
              manufacturing through to installation, commissioning and after-sales service.
            </p>
          </div>

          <Button href="/about" variant="secondary" size="lg" className="mt-8">
            More About the Company
            <ArrowRight className="size-4.5" aria-hidden="true" />
          </Button>
        </Reveal>

        <Reveal delay={0.1}>
          {/* Fixed aspect ratio reserves the box before the image arrives. */}
          <div className="relative aspect-4/3 w-full overflow-hidden rounded-lg border border-steel-200 bg-steel-100">
            <Image
              src="/images/products/milk-pasteurization-skid.webp"
              alt="Pasteurisation skid with enclosed PLC control cabinet and stainless steel process pipework on the manufacturing floor"
              fill
              loading="lazy"
              sizes="(min-width: 1024px) 600px, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
