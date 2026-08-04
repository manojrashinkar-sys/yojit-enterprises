"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Mail, Phone } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/layout/Logo";
import { DesktopNav } from "@/components/layout/DesktopNav";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { contact } from "@/config/site";
import { mailtoHref, telHref } from "@/lib/contact-links";
import { cn } from "@/lib/utils";

/**
 * Sticky site header. Compacts slightly once the page is scrolled: the utility
 * strip collapses and the logo and main bar shrink, which gives long product
 * pages more usable viewport without the header ever leaving.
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
      {/* Utility strip — desktop only; on mobile the sticky bottom bar covers it. */}
      <div
        className={cn(
          "hidden overflow-hidden border-b border-navy-800 bg-navy-900 transition-all duration-300 lg:block",
          scrolled ? "max-h-0 opacity-0" : "max-h-12 opacity-100",
        )}
      >
        <Container className="flex h-10 items-center justify-between text-[0.8rem] text-steel-300">
          <p>
            {contact.personName} · {contact.personRole}
          </p>
          <div className="flex items-center gap-6">
            <a
              href={telHref}
              className="inline-flex h-10 items-center gap-1.5 transition-colors hover:text-white"
            >
              <Phone className="size-3.5" aria-hidden="true" />
              {contact.phoneDisplay}
            </a>
            <a
              href={mailtoHref}
              className="inline-flex h-10 items-center gap-1.5 transition-colors hover:text-white"
            >
              <Mail className="size-3.5" aria-hidden="true" />
              {contact.email}
            </a>
          </div>
        </Container>
      </div>

      {/* Main bar */}
      <div className="border-b border-steel-200">
        <Container>
          <div
            className={cn(
              "flex items-center justify-between gap-4 transition-all duration-300",
              scrolled ? "h-16" : "h-20 lg:h-24",
            )}
          >
            <Logo size={scrolled ? 40 : 52} priority />

            <DesktopNav key={pathname} pathname={pathname} compact={scrolled} />

            <div className="flex items-center gap-2">
              <Button
                href="/contact#enquiry"
                size={scrolled ? "sm" : "md"}
                className="hidden lg:inline-flex"
              >
                Request a Quote
              </Button>
              <MobileMenu key={`menu-${pathname}`} pathname={pathname} />
            </div>
          </div>
        </Container>
      </div>
    </header>
  );
}
