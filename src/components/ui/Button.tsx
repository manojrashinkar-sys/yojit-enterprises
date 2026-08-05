import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "whatsapp";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-md font-semibold " +
  "transition-colors duration-200 " +
  // 44px minimum touch target on every variant.
  "min-h-11 " +
  "disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-royal-700 text-white hover:bg-royal-800 active:bg-royal-900",
  secondary:
    "bg-white text-navy-900 border border-steel-300 hover:bg-steel-50 hover:border-steel-400",
  outline:
    "border border-white/45 text-white hover:bg-white/12 hover:border-white/70",
  ghost: "text-navy-800 hover:bg-steel-100",
  whatsapp: "bg-[#128C4A] text-white hover:bg-[#0e7239] active:bg-[#0b5c2e]",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-[0.95rem]",
  lg: "px-6 py-3 text-base",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  /** Stretch to the container width — used inside mobile stacks. */
  block?: boolean;
}

type ButtonAsLink = CommonProps & {
  href: string;
  /** Set for outbound links (WhatsApp, tel:, mailto:, maps). */
  external?: boolean;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;

type ButtonAsButton = CommonProps &
  Omit<ComponentProps<"button">, "className" | "children"> & { href?: undefined };

export type ButtonProps = ButtonAsLink | ButtonAsButton;

/**
 * Renders an `<a>` (via next/link) when `href` is present, otherwise a
 * `<button>`. Outbound links get `rel="noopener noreferrer"`; `tel:`,
 * `mailto:` and `wa.me` links skip the client router.
 *
 * ⚠️  DO NOT pass display utilities (`hidden`, `block`, `flex`, …) via
 * `className`. The `base` classes above already set `inline-flex`, and Tailwind
 * emits `.inline-flex` AFTER `.hidden` in the generated stylesheet — both are
 * plain utilities with equal specificity, so source order decides and `hidden`
 * silently loses. `className="hidden lg:inline-flex"` therefore renders a
 * VISIBLE button on mobile.
 *
 * That is not hypothetical: it shipped, and put a "Request a Quote" button in
 * the mobile header that crowded the company name out of the navbar.
 *
 * To show or hide a Button responsively, wrap it instead:
 *
 *     <div className="hidden lg:block">
 *       <Button href="…">Request a Quote</Button>
 *     </div>
 */
export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    className,
    children,
    block = false,
    ...rest
  } = props;

  const classes = cn(base, variants[variant], sizes[size], block && "w-full", className);

  if ("href" in rest && rest.href !== undefined) {
    const { href, external, ...linkRest } = rest as ButtonAsLink;
    const isProtocolLink = /^(tel:|mailto:|https?:)/.test(href);

    if (external || isProtocolLink) {
      const isHttp = href.startsWith("http");
      return (
        <a
          href={href}
          className={classes}
          {...(isHttp ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          {...(linkRest as ComponentProps<"a">)}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...linkRest}>
        {children}
      </Link>
    );
  }

  const { ...buttonRest } = rest as ButtonAsButton;
  return (
    <button className={classes} {...buttonRest}>
      {children}
    </button>
  );
}
