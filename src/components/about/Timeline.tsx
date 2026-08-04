import { Reveal } from "@/components/ui/Reveal";
import { featureFlags } from "@/config/site";
import { timeline } from "@/data/company";

/**
 * Company journey timeline.
 *
 * A horizontal rail from `lg` upwards, a stacked vertical rail below it — one
 * ordered list drives both, so the reading order always matches what is seen.
 *
 * The "Since 2026" entry's international-installations sentence is rendered
 * from `internationalNote` and only when `featureFlags.showInternationalClaims`
 * is true, so that specific, checkable claim can be removed in one edit. No
 * project counts are stated anywhere — see `src/data/company.ts`.
 */
export function Timeline() {
  return (
    <ol className="relative">
      {/* Desktop rail */}
      <div
        aria-hidden="true"
        className="absolute top-5 right-0 left-0 hidden h-px bg-steel-300 lg:block"
      />

      <div className="grid gap-x-8 gap-y-10 lg:grid-cols-3">
        {timeline.map((entry, index) => (
          <Reveal as="li" key={entry.period} delay={index * 0.1} className="relative">
            {/* Mobile rail */}
            {index < timeline.length - 1 ? (
              <span
                aria-hidden="true"
                className="absolute top-10 left-[0.4375rem] h-[calc(100%+2.5rem)] w-px bg-steel-300 lg:hidden"
              />
            ) : null}

            <div className="flex gap-5 lg:block">
              <span
                aria-hidden="true"
                className="relative z-10 mt-1.5 inline-flex size-4 shrink-0 rounded-full border-[3px] border-royal-700 bg-white lg:mt-0 lg:size-4.5"
              />

              <div className="min-w-0 lg:mt-6">
                <p className="font-heading text-sm font-extrabold tracking-[0.1em] text-accent-600 uppercase">
                  {entry.period}
                </p>
                <h3 className="mt-2 font-heading text-xl text-navy-900">{entry.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-steel-600">
                  {entry.description}
                </p>

                {entry.internationalNote && featureFlags.showInternationalClaims ? (
                  <p className="mt-3 border-l-2 border-steel-300 pl-4 text-[0.925rem] leading-relaxed text-steel-500">
                    {entry.internationalNote}
                  </p>
                ) : null}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </ol>
  );
}
