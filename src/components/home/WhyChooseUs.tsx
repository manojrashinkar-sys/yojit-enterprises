import {
  Factory,
  Headset,
  Milk,
  Settings,
  ShieldCheck,
  Sparkles,
  Truck,
  Users,
} from "lucide-react";

import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { differentiators } from "@/data/company";

const icons = {
  factory: Factory,
  shield: ShieldCheck,
  users: Users,
  settings: Settings,
  truck: Truck,
  headset: Headset,
  milk: Milk,
  sparkles: Sparkles,
} as const;

/** "Why choose Yojit Enterprises" — brochure-supported points, clean icons. */
export function WhyChooseUs() {
  return (
    <Section aria-labelledby="why-heading">
      <SectionHeading
        id="why-heading"
        eyebrow="Why Yojit Enterprises"
        title="Built on Engineering Discipline"
        description="Capability, materials and service scope — the practical reasons dairy plants bring Yojit Enterprises into a project."
        align="center"
      />

      <ul className="mt-12 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
        {differentiators.map((item, index) => {
          const Icon = icons[item.icon];
          return (
            <Reveal as="li" key={item.title} delay={Math.min(index, 4) * 0.06}>
              <span className="inline-flex size-11 items-center justify-center rounded-md bg-royal-50 text-royal-700">
                <Icon className="size-5.5" aria-hidden="true" />
              </span>

              <h3 className="mt-5 font-heading text-base leading-snug text-navy-900">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-steel-600">
                {item.description}
              </p>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
