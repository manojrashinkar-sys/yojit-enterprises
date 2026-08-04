import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Gauge } from "lucide-react";

import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { featuredSolutions } from "@/data/products";
import { cn } from "@/lib/utils";

/**
 * Featured solutions: four flagship offerings in alternating image/text rows on
 * desktop, stacking to image-then-text on mobile.
 */
export function FeaturedSolutions() {
  return (
    <Section tone="light" aria-labelledby="solutions-heading">
      <SectionHeading
        id="solutions-heading"
        eyebrow="Featured solutions"
        title="Flagship Dairy Processing Systems"
        description="Four of the systems Yojit Enterprises is most often asked to engineer, with the capacity ranges available."
      />

      <div className="mt-14 space-y-14 lg:space-y-20">
        {featuredSolutions.map((solution, index) => {
          const imageFirst = index % 2 === 0;

          return (
            <Reveal key={solution.slug + solution.title}>
              <article className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                {/* Image */}
                <div
                  className={cn(
                    "relative aspect-4/3 w-full overflow-hidden rounded-lg border border-steel-200 bg-white",
                    imageFirst ? "lg:order-1" : "lg:order-2",
                  )}
                >
                  <Image
                    src={solution.image.src}
                    alt={solution.image.alt}
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 600px, 100vw"
                    className="object-cover"
                  />
                </div>

                {/* Copy */}
                <div className={cn("min-w-0", imageFirst ? "lg:order-2" : "lg:order-1")}>
                  <p className="inline-flex items-center gap-1.5 rounded-sm bg-navy-900 px-2.5 py-1 text-[0.75rem] font-semibold text-white">
                    <Gauge className="size-3.5 text-accent-400" aria-hidden="true" />
                    {solution.capacity}
                  </p>

                  <h3 className="mt-4 font-heading text-2xl leading-snug text-navy-900 sm:text-[1.75rem]">
                    {solution.title}
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-steel-600">
                    {solution.description}
                  </p>

                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {solution.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check
                          className="mt-1 size-4 shrink-0 text-royal-700"
                          aria-hidden="true"
                          strokeWidth={3}
                        />
                        <span className="text-sm leading-relaxed text-steel-700">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/products/${solution.slug}`}
                    className="group mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-royal-700 transition-colors hover:text-royal-800"
                  >
                    View {solution.title}
                    <ArrowRight
                      className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
