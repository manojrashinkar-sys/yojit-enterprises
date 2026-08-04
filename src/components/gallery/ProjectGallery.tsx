"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Maximize2 } from "lucide-react";

import { Lightbox, type LightboxItem } from "@/components/gallery/Lightbox";
import { projectCategories, type ProjectItem } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectGalleryProps {
  projects: ProjectItem[];
}

/**
 * Filterable project and installation gallery with a lightbox.
 *
 * Labels are neutral descriptions of the equipment shown. Where a project's
 * verified details have been added to `src/data/projects.ts` (client, location,
 * capacity, year, scope), each field renders only if present — so partial
 * information is displayed correctly and nothing is invented to fill a gap.
 */
export function ProjectGallery({ projects }: ProjectGalleryProps) {
  const [filter, setFilter] = useState<string>("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter, projects],
  );

  /* Lightbox items track the filtered set, so indexes always line up. */
  const lightboxItems: LightboxItem[] = useMemo(
    () =>
      visible.map((project) => ({
        src: project.image.src,
        alt: project.image.alt,
        caption: [project.title, project.location, project.capacity]
          .filter(Boolean)
          .join(" · "),
        width: project.image.width,
        height: project.image.height,
      })),
    [visible],
  );

  const changeFilter = (next: string) => {
    setFilter(next);
    setOpenIndex(null);
  };

  return (
    <>
      {/* Filters */}
      <div className="scroll-x -mx-1 pb-1">
        <ul className="flex gap-2 px-1" role="list">
          {projectCategories.map((category) => {
            const isActive = filter === category;
            return (
              <li key={category}>
                <button
                  type="button"
                  onClick={() => changeFilter(category)}
                  aria-pressed={isActive}
                  className={cn(
                    "inline-flex min-h-10 items-center rounded-md border px-4 text-sm font-semibold whitespace-nowrap transition-colors",
                    isActive
                      ? "border-navy-900 bg-navy-900 text-white"
                      : "border-steel-300 bg-white text-steel-700 hover:border-steel-400 hover:text-navy-900",
                  )}
                >
                  {category}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <p className="mt-5 text-sm text-steel-500" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "installation" : "installations"}
        {filter !== "All" ? ` in ${filter}` : ""}.
      </p>

      {/* Grid */}
      <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, index) => (
          <li key={project.image.src + project.title}>
            <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-steel-200 bg-white transition-all duration-300 hover:border-steel-300 hover:shadow-[0_10px_30px_rgb(1_34_69/0.09)]">
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                aria-label={`Enlarge photograph: ${project.title}`}
                className="relative aspect-4/3 w-full overflow-hidden bg-steel-100"
              >
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  fill
                  loading={index < 3 ? "eager" : "lazy"}
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center bg-navy-950/0 transition-colors duration-300 group-hover:bg-navy-950/30"
                >
                  <Maximize2 className="size-5 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </span>
                <span className="absolute top-3 left-3 rounded-sm bg-navy-900/90 px-2.5 py-1 text-[0.75rem] font-semibold text-white backdrop-blur-sm">
                  {project.category}
                </span>
              </button>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-heading text-base leading-snug text-navy-900">
                  {project.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-steel-600">
                  {project.description}
                </p>

                {/* Verified details — each renders only when supplied. */}
                {project.client || project.location || project.capacity || project.year ? (
                  <dl className="mt-4 space-y-1.5 border-t border-steel-200 pt-4 text-xs">
                    {project.client ? (
                      <div className="flex gap-2">
                        <dt className="font-semibold text-steel-500">Client</dt>
                        <dd className="text-navy-900">{project.client}</dd>
                      </div>
                    ) : null}
                    {project.location ? (
                      <div className="flex gap-2">
                        <dt className="font-semibold text-steel-500">Location</dt>
                        <dd className="text-navy-900">{project.location}</dd>
                      </div>
                    ) : null}
                    {project.capacity ? (
                      <div className="flex gap-2">
                        <dt className="font-semibold text-steel-500">Capacity</dt>
                        <dd className="text-navy-900">{project.capacity}</dd>
                      </div>
                    ) : null}
                    {project.year ? (
                      <div className="flex gap-2">
                        <dt className="font-semibold text-steel-500">Year</dt>
                        <dd className="text-navy-900">{project.year}</dd>
                      </div>
                    ) : null}
                    {project.scope ? (
                      <div className="flex gap-2">
                        <dt className="font-semibold text-steel-500">Scope</dt>
                        <dd className="text-navy-900">{project.scope}</dd>
                      </div>
                    ) : null}
                  </dl>
                ) : null}
              </div>
            </article>
          </li>
        ))}
      </ul>

      <Lightbox
        items={lightboxItems}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onNavigate={setOpenIndex}
      />
    </>
  );
}
