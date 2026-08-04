"use client";

import Image from "next/image";
import { useState } from "react";
import { Maximize2 } from "lucide-react";

import { Lightbox, type LightboxItem } from "@/components/gallery/Lightbox";
import { cn } from "@/lib/utils";

interface ImageGalleryProps {
  images: LightboxItem[];
  /** `contain` suits studio cut-outs (fittings); `cover` suits photographs. */
  fit?: "cover" | "contain";
  columns?: 2 | 3 | 4 | 5;
  className?: string;
}

/**
 * Thumbnail grid that opens an accessible lightbox.
 *
 * Every thumbnail is a real `<button>`, so the gallery is fully keyboard
 * operable. Images below the fold are lazy-loaded, and each thumbnail reserves
 * its space through a fixed aspect ratio, so opening the page causes no layout
 * shift.
 */
export function ImageGallery({
  images,
  fit = "cover",
  columns = 3,
  className,
}: ImageGalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (images.length === 0) return null;

  const columnClasses = {
    2: "grid-cols-2",
    3: "grid-cols-2 sm:grid-cols-3",
    4: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",
    5: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5",
  }[columns];

  return (
    <>
      <ul className={cn("grid gap-3 sm:gap-4", columnClasses, className)}>
        {images.map((image, index) => (
          <li key={image.src}>
            <button
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-label={`Enlarge image: ${image.caption}`}
              className={cn(
                "group relative block w-full overflow-hidden rounded-lg border border-steel-200",
                "aspect-4/3 bg-steel-100 transition-colors hover:border-royal-500",
              )}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 300px, (min-width: 640px) 33vw, 50vw"
                className={cn(
                  "transition-transform duration-500 group-hover:scale-[1.04]",
                  fit === "contain" ? "object-contain p-4" : "object-cover",
                )}
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center bg-navy-950/0 transition-colors duration-300 group-hover:bg-navy-950/30"
              >
                <Maximize2 className="size-5 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Lightbox
        items={images}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onNavigate={setOpenIndex}
      />
    </>
  );
}
