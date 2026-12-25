"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown, Mail, MapPin, Menu, MessageCircle, Phone, X } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/layout/Logo";
import { addressOneLine, contact, mainNav } from "@/config/site";
import { generalWhatsAppHref, mailtoHref, telHref } from "@/lib/contact-links";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  /** Current route — used for the active state. */
  pathname: string;
}

/**
 * Slide-in mobile navigation.
 *
 * Accessibility:
 *  - `role="dialog"` + `aria-modal`, focus moved into the panel on open.
 *  - Escape closes and returns focus to the toggle button.
 *  - `inert` while closed, so nothing inside is tabbable or exposed to
 *    assistive technology.
 *  - Background scrolling is locked while open.
 *  - Every target is at least 44px tall, and the sticky action block respects
 *    the iOS safe area.
 *
 * The parent keys this component by `pathname`, so it always mounts closed on a
 * new route. Links additionally call `close()`, which lets the panel animate out
 * before the new page settles.
 */
export function MobileMenu({ pathname }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  // Products starts expanded when the visitor is already inside /products.
  const [productsExpanded, setProductsExpanded] = useState(() =>
    pathname.startsWith("/products"),
  );
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);

  /* Lock background scrolling while the panel is open. */
  useEffect(() => {
    if (!open) return;
    const { documentElement } = document;
    documentElement.classList.add("yj-scroll-locked");
    document.body.classList.add("yj-scroll-locked");
    return () => {
      documentElement.classList.remove("yj-scroll-locked");
      document.body.classList.remove("yj-scroll-locked");
    };
  }, [open]);

  /* Escape closes the panel and returns focus to the toggle. */
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, close]);

  /*
   * Move focus into the panel when it opens.
   *
   * `preventScroll` is essential. A plain focus() scrolls the focused element
   * into view, and at this moment the panel is still parked off-screen at
   * translate-x-full. The browser therefore scrolled the clipping container
   * sideways in the middle of the slide-in, and the panel visibly jittered as
   * the scroll and the transition fought. (The container also uses
   * `overflow: clip`, which cannot be scrolled programmatically at all.)
   */
  useEffect(() => {
    if (open) panelRef.current?.focus({ preventScroll: true });
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-menu-panel"
        aria-label="Open navigation menu"
        /*
         * 48px target, with `-mr-1` moving it further from the screen edge. On
         * Android with gesture navigation the outer band of the screen can belong
         * to the system back gesture, so a control sitting right on the edge is
         * worth pulling inward.
         *
         * `touch-action: manipulation` removes the double-tap-to-zoom delay, so
         * the first tap acts immediately.
         *
         * Both are hypotheses for a reported unresponsive button on a real device
         * that was never reproduced remotely — a nine-point hit test across the
         * button's face passed at every text scale. They are the right shape
         * regardless. Navigation no longer depends on this button either way:
         * see MobileNavStrip.
         */
        className="-mr-1 inline-flex size-12 touch-manipulation items-center justify-center rounded-md border border-steel-300 text-navy-900 transition-colors hover:bg-steel-50 active:bg-steel-100 lg:hidden"
      >
        <Menu className="size-6" aria-hidden="true" />
      </button>

      {/*
        Viewport-sized clipping container.
        ---------------------------------------------------------------------
        The panel below is parked off-screen to the right when closed. As a
        `position: fixed` element it is laid out against the viewport, which
        means `overflow-x` on `body` — or even on `html` — does NOT stop it
        extending the document's scroll width. Raising Chrome for Android's
        text-scaling setting made that visible: the whole page scrolled sideways.

        Clipping it here, inside a `fixed inset-0 overflow-hidden` box that is
        exactly the viewport, contains the panel at every text scale while
        keeping the slide-in transition. `pointer-events-none` while closed so
        this never intercepts a tap meant for the page.
      */}
      <div
        className={cn(
          "fixed inset-0 z-50 overflow-hidden supports-[overflow:clip]:overflow-clip lg:hidden",
          open ? "" : "pointer-events-none",
        )}
      >
        {/* Scrim */}
        <div
          onClick={close}
          aria-hidden="true"
          className={cn(
            "absolute inset-0 bg-navy-950/55 transition-opacity duration-300",
            open ? "opacity-100" : "pointer-events-none opacity-0",
          )}
        />

        {/* Panel */}
        <div
          id="mobile-menu-panel"
          ref={panelRef}
          role="dialog"
          aria-modal={open}
          aria-label="Site navigation"
          tabIndex={-1}
          className={cn(
            "absolute inset-y-0 right-0 flex w-[min(22rem,90vw)] flex-col bg-white shadow-2xl",
            "transition-transform duration-300 ease-out will-change-transform backface-hidden",
            open ? "translate-x-0" : "translate-x-full",
          )}
          {...(open ? {} : { inert: true })}
        >
        <div className="flex h-20 shrink-0 items-center justify-between border-b border-steel-200 px-5">
          <Logo size={40} markOnly />
          <button
            type="button"
            onClick={close}
            aria-label="Close navigation menu"
            className="inline-flex size-11 items-center justify-center rounded-md text-navy-900 transition-colors hover:bg-steel-100"
          >
            <X className="size-5.5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable nav area */}
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto overscroll-contain px-3 py-4">
          <ul className="space-y-1">
            {mainNav.map((item) => {
              const children = "children" in item ? item.children : undefined;
              const active = isActive(item.href);

              if (!children) {
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-h-12 items-center rounded-md px-3 text-base font-semibold transition-colors",
                        active ? "bg-steel-50 text-royal-700" : "text-navy-900 hover:bg-steel-50",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }

              return (
                <li key={item.href}>
                  <div className="flex items-stretch gap-1">
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className={cn(
                        "flex min-h-12 flex-1 items-center rounded-md px-3 text-base font-semibold transition-colors",
                        active ? "bg-steel-50 text-royal-700" : "text-navy-900 hover:bg-steel-50",
                      )}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setProductsExpanded((value) => !value)}
                      aria-expanded={productsExpanded}
                      aria-controls="mobile-products-submenu"
                      aria-label={
                        productsExpanded
                          ? `Collapse ${item.label} categories`
                          : `Expand ${item.label} categories`
                      }
                      className="inline-flex size-12 shrink-0 items-center justify-center rounded-md text-navy-900 transition-colors hover:bg-steel-100"
                    >
                      <ChevronDown
                        className={cn(
                          "size-5 transition-transform duration-200",
                          productsExpanded && "rotate-180",
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {productsExpanded ? (
                    <ul
                      id="mobile-products-submenu"
                      className="mt-1 mb-2 ml-3 space-y-0.5 border-l border-steel-200 pl-2"
                    >
                      {children.map((child) => {
                        const childActive = pathname === child.href;
                        return (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={close}
                              aria-current={childActive ? "page" : undefined}
                              className={cn(
                                "flex min-h-11 items-center rounded-md px-3 text-[0.925rem] font-medium transition-colors",
                                childActive
                                  ? "bg-steel-50 text-royal-700"
                                  : "text-steel-700 hover:bg-steel-50 hover:text-navy-900",
                              )}
                            >
                              {child.label}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  ) : null}
                </li>
              );
            })}
          </ul>

          {/* Contact details */}
          <div className="mt-6 space-y-1 border-t border-steel-200 px-3 pt-5 text-sm">
            <a
              href={telHref}
              className="flex min-h-11 items-center gap-2.5 text-steel-700 transition-colors hover:text-royal-700"
            >
              <Phone className="size-4 shrink-0 text-accent-600" aria-hidden="true" />
              {contact.phoneDisplay}
            </a>
            <a
              href={mailtoHref}
              className="flex min-h-11 items-center gap-2.5 break-all text-steel-700 transition-colors hover:text-royal-700"
            >
              <Mail className="size-4 shrink-0 text-accent-600" aria-hidden="true" />
              {contact.email}
            </a>
            <p className="flex items-start gap-2.5 pt-2 pb-1 text-steel-600">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent-600" aria-hidden="true" />
              <span>{addressOneLine}</span>
            </p>
          </div>
        </nav>

          {/* Sticky actions, kept clear of the iOS home indicator. */}
          <div className="shrink-0 space-y-2 border-t border-steel-200 bg-steel-50 px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <Button href="/contact#enquiry" block size="lg" onClick={close}>
              Request a Quote
            </Button>
            <Button href={generalWhatsAppHref} variant="whatsapp" block size="lg">
              <MessageCircle className="size-4.5" aria-hidden="true" />
              WhatsApp Us
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
