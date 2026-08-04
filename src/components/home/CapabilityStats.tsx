import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Factory, Gauge, Container as ContainerIcon, ShieldCheck } from "lucide-react";

import { capabilities } from "@/data/company";

const icons = {
  factory: Factory,
  gauge: Gauge,
  container: ContainerIcon,
  shield: ShieldCheck,
} as const;

/**
 * Key capability cards.
 *
 * The figures are rendered as static text. They are not count-up animated: a
 * manufacturing capability is a fact from the brochure, and animating it adds
 * nothing but movement. The cards fade in once, subtly, and then hold still.
 */
export function CapabilityStats() {
  return (
    <section aria-labelledby="capabilities-heading" className="bg-navy-900">
      <Container>
        <h2 id="capabilities-heading" className="sr-only">
          Key manufacturing capabilities
        </h2>

        <ul className="grid divide-y divide-navy-800 sm:grid-cols-2 sm:divide-x lg:grid-cols-4">
          {capabilities.map((capability, index) => {
            const Icon = icons[capability.icon];
            return (
              <Reveal
                as="li"
                key={capability.label}
                delay={index * 0.07}
                className="px-6 py-9 sm:px-8 lg:py-11"
              >
                <Icon className="size-6 text-accent-400" aria-hidden="true" />

                <p className="mt-5 font-heading text-3xl leading-none font-extrabold text-white lg:text-[2.1rem]">
                  {capability.value}
                  {capability.unit ? (
                    <span className="ml-1.5 text-lg font-bold text-accent-400">
                      {capability.unit}
                    </span>
                  ) : null}
                </p>

                <p className="mt-3 text-sm font-semibold text-steel-200">
                  {capability.label}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-steel-400">
                  {capability.description}
                </p>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
