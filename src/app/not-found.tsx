import Link from "next/link";
import { ArrowRight, Home, Package, Phone } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { productCategories } from "@/config/site";
import { telHref } from "@/lib/contact-links";

export const metadata = {
  title: "Page Not Found",
  description: "The page you are looking for could not be found.",
  robots: { index: false, follow: true },
};

/** Custom 404. Offers the product categories rather than a dead end. */
export default function NotFound() {
  return (
    <Container className="py-20 sm:py-28 lg:py-32">
      <div className="max-w-2xl">
        <p className="font-heading text-6xl font-extrabold text-steel-300 sm:text-7xl">
          404
        </p>

        <h1 className="mt-6 text-3xl leading-tight sm:text-4xl">Page not found</h1>

        <p className="mt-5 text-base leading-relaxed text-steel-600 sm:text-lg">
          The page you are looking for does not exist, or it may have moved. Try the
          product range below, or contact us and we will point you to the right place.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button href="/" size="lg">
            <Home className="size-4.5" aria-hidden="true" />
            Back to Home
          </Button>
          <Button href="/products" variant="secondary" size="lg">
            <Package className="size-4.5" aria-hidden="true" />
            All Products
          </Button>
          <Button href={telHref} variant="secondary" size="lg">
            <Phone className="size-4.5" aria-hidden="true" />
            Call Us
          </Button>
        </div>
      </div>

      <div className="mt-16 border-t border-steel-200 pt-10">
        <h2 className="font-heading text-lg text-navy-900">Browse product categories</h2>

        <ul className="mt-6 grid gap-x-8 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
          {productCategories.map((category) => (
            <li key={category.slug}>
              <Link
                href={`/products/${category.slug}`}
                className="group flex min-h-11 items-center gap-2 text-[0.95rem] font-medium text-steel-700 transition-colors hover:text-royal-700"
              >
                <ArrowRight
                  className="size-4 shrink-0 text-accent-500 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
                {category.navLabel}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Container>
  );
}
