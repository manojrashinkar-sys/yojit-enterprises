"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxItem {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

interface LightboxProps {
  items: LightboxItem[];
  /** Index of the open item, or `null` when closed. */
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

/**
 * Accessible image lightbox.
 *
 * Behaviour:
 *  - `role="dialog"` + `aria-modal`, labelled by the current caption.
 *  - Escape closes; Left/Right arrows move between images.
 *  - Focus moves to the dialog on open, is trapped inside it while open, and is
 *    restored to the thumbnail that opened it on close.
 *  - Background scrolling is locked while open.
 *  - Navigation controls are hidden when there is only one image.
 */
export function Lightbox({ items, index, onClose, onNavigate }: LightboxProps) {
  const isOpen = index !== null;
  const dialogRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  const count = items.length;
  const current = isOpen ? items[index] : null;

  const goNext = useCallback(() => {
    if (index === null || count < 2) return;
    onNavigate((index + 1) % count);
  }, [index, count, onNavigate]);

  const goPrevious = useCallback(() => {
    if (index === null || count < 2) return;
    onNavigate((index - 1 + count) % count);
  }, [index, count, onNavigate]);

  /* Remember the trigger, then move focus into the dialog. */
  useEffect(() => {
    if (!isOpen) return;
    restoreFocusRef.current = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();
    return () => restoreFocusRef.current?.focus();
  }, [isOpen]);

  /* Lock background scrolling. */
  useEffect(() => {
    if (!isOpen) return;
    document.body.classList.add("yj-scroll-locked");
    return () => document.body.classList.remove("yj-scroll-locked");
  }, [isOpen]);

  /* Keyboard: Escape, arrows, and a simple focus trap on Tab. */
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrevious();
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>("button");
      if (!focusable || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose, goNext, goPrevious]);

  if (!isOpen || !current) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Image ${index + 1} of ${count}: ${current.caption}`}
      tabIndex={-1}
      className="fixed inset-0 z-60 flex flex-col bg-navy-950/95 p-4 backdrop-blur-sm sm:p-6"
    >
      {/* Click-through backdrop for closing by tapping outside the image. */}
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 flex items-center justify-between gap-4">
        <p className="text-sm font-medium text-steel-300">
          {index + 1} / {count}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image viewer"
          className="inline-flex size-11 items-center justify-center rounded-md text-white transition-colors hover:bg-white/12"
        >
          <X className="size-5.5" aria-hidden="true" />
        </button>
      </div>

      <div className="pointer-events-none relative z-10 flex flex-1 items-center justify-center py-4">
        <figure className="pointer-events-auto flex max-h-full flex-col items-center">
          <Image
            src={current.src}
            alt={current.alt}
            width={current.width}
            height={current.height}
            sizes="(min-width: 1024px) 900px, 92vw"
            className="max-h-[68dvh] w-auto rounded-md bg-white object-contain"
          />
          <figcaption className="mt-4 max-w-2xl px-2 text-center text-sm leading-relaxed text-steel-300">
            {current.caption}
          </figcaption>
        </figure>
      </div>

      {count > 1 ? (
        <div className="relative z-10 flex items-center justify-center gap-3 pb-[env(safe-area-inset-bottom)]">
          <button
            type="button"
            onClick={goPrevious}
            aria-label="Previous image"
            className="inline-flex size-12 items-center justify-center rounded-md border border-white/25 text-white transition-colors hover:bg-white/12"
          >
            <ChevronLeft className="size-5.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next image"
            className="inline-flex size-12 items-center justify-center rounded-md border border-white/25 text-white transition-colors hover:bg-white/12"
          >
            <ChevronRight className="size-5.5" aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
