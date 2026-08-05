"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Mail, Phone } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/layout/Logo";
import { DesktopNav } from "@/components/layout/DesktopNav";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { MobileNavStrip } from "@/components/layout/MobileNavStrip";
import { contact } from "@/config/site";
import { mailtoHref, telHref } from "@/lib/contact-links";
import { cn } from "@/lib/utils";

/**
 * Sticky site header.
 *
 * The contact strip is shown at EVERY width — a visitor on a phone should see
 * who they are dealing with and be able to call in one tap, without opening the
 * menu first. It collapses on scroll on desktop only; on mobile it stays put,
 * because that is where it is most useful.
 *
 * `DesktopNav` and `MobileMenu` are keyed by `pathname`, so their open/closed
 * state resets on navigation without an effect mirroring the route into state.
 */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full bg-white transition-shadow duration-300",
        scrolled ? "shadow-[0_1px_16px_rgb(1_34_69/0.10)]" : "shadow-none",
      )}
    >
      {/* Contact strip — all widths. Collapses on scroll from lg upwards only. */}
      <div
        className={cn(
          "overflow-hidden border-b border-navy-800 bg-navy-900 transition-all duration-300",
          scrolled ? "lg:max-h-0 lg:opacity-0" : "lg:max-h-12 lg:opacity-100",
        )}
      >
        <Container>
          <div className="flex h-9 items-center justify-between gap-3 text-[0.75rem] text-steel-300 lg:h-10 lg:text-[0.8rem]">
            <p className="min-w-0 truncate">
              <span className="font-semibold text-white">{contact.personName}</span>
              <span className="hidden sm:inline"> · {contact.personRole}</span>
            </p>

            <div className="flex shrink-0 items-center gap-4 lg:gap-6">
              <a
                href={telHref}
                className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap transition-colors hover:text-white lg:h-10"
              >
                <Phone className="size-3.5 shrink-0" aria-hidden="true" />
                {contact.phoneDisplay}
              </a>
              {/* Email needs more room than a phone screen has to spare. */}
              <a
                href={mailtoHref}
                className="hidden h-10 items-center gap-1.5 transition-colors hover:text-white lg:inline-flex"
              >
                <Mail className="size-3.5 shrink-0" aria-hidden="true" />
                {contact.email}
              </a>
            </div>
          </div>
        </Container>
      </div>

      {/* Main bar */}
      <div className="border-b border-steel-200">
        <Container>
          <div
            className={cn(
              "flex items-center justify-between gap-3 transition-all duration-300",
              scrolled ? "h-16" : "h-[4.5rem] lg:h-24",
            )}
          >
            {/* One logo at all widths — a second, display-toggled copy would put
                two "home" links in the accessibility tree. */}
            <Logo size={scrolled ? 40 : 48} priority />

            <DesktopNav key={pathname} pathname={pathname} compact={scrolled} />

            {/*
              `relative z-10` keeps this group — and the menu button inside it —
              unambiguously above its neighbours in the stacking order, so no
              sibling can ever intercept a tap meant for the menu. Defensive: no
              such interception was ever measured, but the menu button is the one
              control that must not fail.
            */}
            <div className="relative z-10 flex shrink-0 items-center gap-2">
              {/*
                Wrapped in a plain div rather than putting `hidden lg:inline-flex`
                on the Button itself. Button's base classes include `inline-flex`,
                and Tailwind emits `.inline-flex` AFTER `.hidden`, so a `hidden`
                passed through className silently loses the cascade — which is
                exactly how this button ended up visible on phones, crowding the
                company name out of the header. Keep display utilities off Button.
              */}
              <div className="hidden lg:block">
                <Button href="/contact#enquiry" size={scrolled ? "sm" : "md"}>
                  Request a Quote
                </Button>
              </div>

              <MobileMenu key={`menu-${pathname}`} pathname={pathname} />
            </div>
          </div>
        </Container>
      </div>

      {/*
        Plain-link navigation for phones, so reaching a page never depends on the
        hamburger's JavaScript state. See MobileNavStrip for the full reasoning.
      */}
      <MobileNavStrip pathname={pathname} />
    </header>
  );
}
