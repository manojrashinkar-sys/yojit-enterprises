"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";

import { generalWhatsAppHref } from "@/lib/contact-links";
import { cn } from "@/lib/utils";

/**
 * Floating WhatsApp button — desktop and large tablet only.
 *
 * Below `lg` the sticky `MobileContactBar` already provides a full-width
 * WhatsApp target, so a floating circle there would be redundant *and* would
 * overlap page content: at 375px it sits directly on top of the right-hand edge
 * of the contact form's inputs. Hiding it under `lg` keeps both requirements
 * satisfied — a floating action on desktop, a bottom bar on mobile — with
 * nothing ever covering content.
 *
 * Motion: the ring pulses three times shortly after the page settles, then
 * stops for good. It never blinks continuously, and the animation is removed
 * entirely under `prefers-reduced-motion`.
 */
export function WhatsAppButton() {
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const start = setTimeout(() => setPulse(true), 2200);
    // 3 iterations × 2s, plus a little slack.
    const stop = setTimeout(() => setPulse(false), 9000);
    return () => {
      clearTimeout(start);
      clearTimeout(stop);
    };
  }, []);

  return (
    <a
      href={generalWhatsAppHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Discuss your requirement with Yojit Enterprises on WhatsApp"
      className={cn(
        "fixed right-6 bottom-6 z-40 hidden size-14 items-center justify-center rounded-full lg:inline-flex",
        "bg-[#128C4A] text-white shadow-[0_6px_20px_rgb(1_34_69/0.28)]",
        "transition-transform duration-200 hover:scale-105 hover:bg-[#0e7239]",
        pulse && "animate-pulse-once",
      )}
    >
      <MessageCircle className="size-7" aria-hidden="true" />
    </a>
  );
}
