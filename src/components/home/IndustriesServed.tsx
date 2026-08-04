import {
  Coffee,
  Factory,
  IceCreamCone,
  Package,
  Slice,
  Snowflake,
  Tag,
  Users,
} from "lucide-react";

import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { industries } from "@/data/company";

const icons = {
  factory: Factory,
  snowflake: Snowflake,
  slice: Slice,
  iceCream: IceCreamCone,
  cup: Coffee,
  package: Package,
  users: Users,
  tag: Tag,
} as const;

/** Industries served. */
export function IndustriesServed() {
  return (
    <Section tone="navy" aria-labelledby="industries-heading">
      <SectionHeading
        id="industries-heading"
        eyebrow="Industries served"
        title="Who We Engineer For"
        description="Yojit Enterprises supplies equipment across the dairy and allied food-processing industry."
        align="center"
        tone="light"
      />

      <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {industries.map((industry, index) => {
          const Icon = icons[industry.icon];
          return (
            <Reveal
              as="li"
              key={industry.name}
              delay={Math.min(index, 4) * 0.05}
              className="h-full"
            >
              <div className="flex h-full flex-col items-center gap-3 rounded-lg border border-navy-800 bg-navy-950/40 px-4 py-6 text-center transition-colors hover:border-accent-500/50">
                <Icon className="size-6 shrink-0 text-accent-400" aria-hidden="true" />
                <p className="text-sm leading-snug font-semibold text-steel-200">
                  {industry.name}
                </p>
              </div>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
