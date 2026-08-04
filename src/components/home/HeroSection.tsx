import Image from "next/image";
import { ArrowRight, MessageCircle, ShieldCheck } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { generalWhatsAppHref } from "@/lib/contact-links";

/** Short, verifiable trust indicators — all brochure-supported. */
const trustIndicators = [
  "SS304 / SS316 Construction",
  "Custom Turnkey Solutions",
  "Installation & Commissioning",
  "After-Sales Support",
];

/**
 * Homepage hero.
 *
 * The background is a still photograph, not a video: no autoplay media anywhere
 * on the site. It is the only image on the page marked `priority`, so it is
 * preloaded and paints early; the fixed `sizes` and intrinsic dimensions mean
 * it reserves its box up front and causes no layout shift.
 *
 * A layered navy scrim keeps the heading and body text comfortably above the
 * WCAG AA contrast threshold over the mid-grey machinery in the photograph.
 */
export function HeroSection() {
  return (
    <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-navy-950">
      {/* Background photograph */}
      <Image
        src="/images/hero/milk-pasteurization-plant-hero.webp"
        alt="Skid-mounted milk pasteurisation plant in stainless steel, with plate heat exchanger and control panel, on a manufacturing floor"
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="-z-10 object-cover object-center"
      />

      {/* Restrained overlay: vertical scrim + a left-weighted wash for the text. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-navy-950/88 via-navy-950/78 to-navy-950/92"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-navy-950/70 via-navy-950/25 to-transparent"
      />

      <Container className="py-20 sm:py-24 lg:py-32">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-accent-400 uppercase sm:text-[0.8rem]">
            Dairy Processing Equipment &amp; Turnkey Solutions
          </p>

          <h1
            id="hero-heading"
            className="mt-5 text-[2.1rem] leading-[1.1] text-white sm:text-5xl lg:text-[3.5rem]"
          >
            Engineering Reliable Dairy Processing Solutions
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-steel-200 sm:text-lg">
            Yojit Enterprises designs and manufactures hygienic, efficient and customised
            dairy-processing equipment for dairy plants across India and overseas.
          </p>

          {/* CTAs */}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="/products" size="lg">
              Explore Our Products
              <ArrowRight className="size-4.5" aria-hidden="true" />
            </Button>

            <Button href="/contact#enquiry" variant="secondary" size="lg">
              Request a Quote
            </Button>

            <Button href={generalWhatsAppHref} variant="whatsapp" size="lg">
              <MessageCircle className="size-4.5" aria-hidden="true" />
              Discuss Your Requirement
            </Button>
          </div>

          {/* Trust indicators */}
          <ul className="mt-11 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
            {trustIndicators.map((indicator) => (
              <li key={indicator} className="flex items-center gap-2.5">
                <ShieldCheck
                  className="size-4.5 shrink-0 text-accent-400"
                  aria-hidden="true"
                />
                <span className="text-sm font-medium text-steel-200">{indicator}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
