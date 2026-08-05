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

        {/*
          Two per row on phones. Four single-file blocks pushed the whole page
          down before a visitor saw any product, so the figures are paired up and
          the type scales down to match the narrower column.
        */}
        <ul className="grid grid-cols-2 divide-x divide-y divide-navy-800 lg:grid-cols-4 lg:divide-y-0">
          {capabilities.map((capability, index) => {
            const Icon = icons[capability.icon];
            return (
              <Reveal
                as="li"
                key={capability.label}
                delay={index * 0.07}
                className="px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-11"
              >
                <Icon className="size-5 text-accent-400 sm:size-6" aria-hidden="true" />

                {/* `break-words` so "SS304 / SS316" cannot overflow the column. */}
                <p className="mt-3.5 font-heading text-xl leading-tight font-extrabold break-words text-white sm:mt-5 sm:text-3xl sm:leading-none lg:text-[2.1rem]">
                  {capability.value}
                  {capability.unit ? (
                    <span className="ml-1 text-sm font-bold text-accent-400 sm:ml-1.5 sm:text-lg">
                      {capability.unit}
                    </span>
                  ) : null}
                </p>

                <p className="mt-2 text-[0.8rem] font-semibold text-steel-200 sm:mt-3 sm:text-sm">
                  {capability.label}
                </p>
                <p className="mt-1 text-[0.8rem] leading-relaxed text-steel-400 sm:mt-1.5 sm:text-sm">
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
