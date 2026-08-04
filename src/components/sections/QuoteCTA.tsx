import { MessageCircle, Phone } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { contact } from "@/config/site";
import { generalWhatsAppHref, telHref } from "@/lib/contact-links";
import { productWhatsAppHref } from "@/lib/contact-links";

interface QuoteCTAProps {
  heading?: string;
  description?: string;
  /** When set, the WhatsApp message is prefilled with this product name. */
  productName?: string;
}

/** Closing call-to-action band: quote, WhatsApp and call. */
export function QuoteCTA({
  heading = "Planning a New Dairy Plant or Equipment Upgrade?",
  description = "Share your production capacity, product type and automation requirement with our engineering team.",
  productName,
}: QuoteCTAProps) {
  const whatsAppLink = productName
    ? productWhatsAppHref(productName)
    : generalWhatsAppHref;

  return (
    <section aria-labelledby="quote-cta-heading" className="bg-navy-900">
      <Container>
        <div className="relative overflow-hidden py-16 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 size-72 rounded-full border border-white/6"
          />

          <div className="relative max-w-3xl">
            <span className="accent-rule mb-6" aria-hidden="true" />

            <h2
              id="quote-cta-heading"
              className="text-3xl leading-[1.15] text-white sm:text-4xl"
            >
              {heading}
            </h2>

            <p className="mt-5 text-base leading-relaxed text-steel-300 sm:text-lg">
              {description}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href="/contact#enquiry" size="lg">
                Request a Quote
              </Button>

              <Button href={whatsAppLink} variant="whatsapp" size="lg">
                <MessageCircle className="size-4.5" aria-hidden="true" />
                WhatsApp Us
              </Button>

              <Button href={telHref} variant="outline" size="lg">
                <Phone className="size-4.5" aria-hidden="true" />
                Call {contact.phoneDisplay}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
