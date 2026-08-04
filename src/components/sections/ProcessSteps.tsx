import { Reveal } from "@/components/ui/Reveal";
import { processSteps } from "@/data/company";

/**
 * Turnkey workflow timeline.
 *
 * Presented explicitly as the company's own delivery process — the section
 * copy on the homepage makes clear this is how Yojit Enterprises works, not a
 * certification, accreditation or audited quality system.
 *
 * Layout: a horizontal rail from `lg` upwards, a vertical rail below it. Both
 * are built from the same ordered list, so the reading order and the visual
 * order always match.
 */
export function ProcessSteps() {
  return (
    <ol className="relative">
      {/* Desktop: horizontal rail behind the step markers. */}
      <div
        aria-hidden="true"
        className="absolute top-6 right-0 left-0 hidden h-px bg-steel-300 lg:block"
      />

      <div className="grid gap-x-6 gap-y-8 lg:grid-cols-7">
        {processSteps.map((step, index) => (
          <Reveal as="li" key={step.number} delay={index * 0.06} className="relative">
            {/* Mobile/tablet: vertical rail, stopping before the last marker. */}
            {index < processSteps.length - 1 ? (
              <span
                aria-hidden="true"
                className="absolute top-12 left-6 h-[calc(100%+2rem)] w-px bg-steel-300 lg:hidden"
              />
            ) : null}

            <div className="flex gap-4 lg:block">
              <span className="relative z-10 inline-flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-royal-700 bg-white font-heading text-sm font-extrabold text-royal-700 lg:size-12">
                {step.number}
              </span>

              <div className="min-w-0 pt-1 lg:mt-5 lg:pt-0">
                <h3 className="font-heading text-base leading-snug text-navy-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-steel-600">
                  {step.description}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </ol>
  );
}
