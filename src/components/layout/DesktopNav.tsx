"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

import { mainNav } from "@/config/site";
import { cn } from "@/lib/utils";

interface DesktopNavProps {
  /** Current route — used for the active state. */
  pathname: string;
  /** Underline offset differs between the compact and full header heights. */
  compact?: boolean;
}

/** True when `href` is the current page or an ancestor of it. */
function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Desktop navigation with an accessible Products dropdown.
 *
 * The parent keys this component by `pathname`, so the open/closed dropdown
 * state resets naturally on navigation — no effect that mirrors the route into
 * state, and therefore no cascading render.
 *
 * The disclosure is split into two controls, one action each: the label is a
 * real link to /products (reachable by keyboard and touch), and the adjacent
 * chevron button owns the `aria-expanded` menu.
 */
export function DesktopNav({ pathname, compact = false }: DesktopNavProps) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  /** Small delay on close so the pointer can travel from trigger to panel. */
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 140);
  };

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  const underlineOffset = compact ? "-bottom-2" : "-bottom-2.5";

  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-1">
        {mainNav.map((item) => {
          const active = isActive(pathname, item.href);
          const children = "children" in item ? item.children : undefined;

          if (!children) {
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative flex min-h-11 items-center rounded-md px-3.5 text-[0.95rem] font-semibold transition-colors",
                    active
                      ? "text-royal-700"
                      : "text-navy-900 hover:bg-steel-50 hover:text-royal-700",
                  )}
                >
                  {item.label}
                  {active ? (
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-3.5 h-0.5 rounded-full bg-royal-700",
                        underlineOffset,
                      )}
                    />
                  ) : null}
                </Link>
              </li>
            );
          }

          const isOpen = openDropdown === item.label;

          return (
            <li
              key={item.href}
              className="relative"
              onMouseEnter={() => {
                cancelClose();
                setOpenDropdown(item.label);
              }}
              onMouseLeave={scheduleClose}
            >
              <div
                className={cn(
                  "flex items-center rounded-md transition-colors",
                  !active && !isOpen && "hover:bg-steel-50",
                )}
              >
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={cn(
                    "relative flex min-h-11 items-center pr-1 pl-3.5 text-[0.95rem] font-semibold transition-colors",
                    active ? "text-royal-700" : "text-navy-900 hover:text-royal-700",
                  )}
                >
                  {item.label}
                  {active ? (
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-3.5 h-0.5 rounded-full bg-royal-700",
                        underlineOffset,
                      )}
                    />
                  ) : null}
                </Link>

                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-label={
                    isOpen ? `Hide ${item.label} categories` : `Show ${item.label} categories`
                  }
                  onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                  className={cn(
                    "flex min-h-11 items-center pr-3 pl-1.5 transition-colors",
                    active || isOpen
                      ? "text-royal-700"
                      : "text-navy-900 hover:text-royal-700",
                  )}
                >
                  <ChevronDown
                    className={cn(
                      "size-4 transition-transform duration-200",
                      isOpen && "rotate-180",
                    )}
                    aria-hidden="true"
                  />
                </button>
              </div>

              {isOpen ? (
                <div
                  onMouseEnter={cancelClose}
                  onMouseLeave={scheduleClose}
                  className="absolute top-full left-0 z-50 pt-2"
                >
                  <ul className="w-80 overflow-hidden rounded-lg border border-steel-200 bg-white py-2 shadow-[0_12px_36px_rgb(1_34_69/0.14)]">
                    {children.map((child) => {
                      const childActive = pathname === child.href;
                      return (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            aria-current={childActive ? "page" : undefined}
                            onClick={() => setOpenDropdown(null)}
                            className={cn(
                              "block border-l-2 px-4 py-2.5 text-sm font-medium transition-colors",
                              childActive
                                ? "border-royal-700 bg-steel-50 text-royal-700"
                                : "border-transparent text-steel-700 hover:border-accent-500 hover:bg-steel-50 hover:text-navy-900",
                            )}
                          >
                            {child.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
