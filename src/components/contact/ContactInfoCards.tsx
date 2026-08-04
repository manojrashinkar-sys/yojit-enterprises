import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  User,
} from "lucide-react";

import { Button } from "@/components/ui/Button";
import { businessHours, contact, featureFlags } from "@/config/site";
import { generalWhatsAppHref, mailtoHref, telHref } from "@/lib/contact-links";

/** Contact information cards with click-to-call, email, WhatsApp and maps. */
export function ContactInfoCards() {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {/* Contact person */}
      <div className="rounded-lg border border-steel-200 bg-white p-6">
        <span className="inline-flex size-11 items-center justify-center rounded-md bg-royal-50 text-royal-700">
          <User className="size-5.5" aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-heading text-base text-navy-900">Contact person</h3>
        <p className="mt-2 text-[0.95rem] font-semibold text-navy-900">
          {contact.personName}
        </p>
        <p className="mt-1 text-sm text-steel-600">{contact.personRole}</p>
      </div>

      {/* Phone */}
      <div className="flex flex-col rounded-lg border border-steel-200 bg-white p-6">
        <span className="inline-flex size-11 items-center justify-center rounded-md bg-royal-50 text-royal-700">
          <Phone className="size-5.5" aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-heading text-base text-navy-900">Phone</h3>
        <a
          href={telHref}
          className="mt-1 inline-flex min-h-10 items-center text-[0.95rem] font-semibold text-royal-700 transition-colors hover:text-royal-800"
        >
          {contact.phoneDisplay}
        </a>
        <Button href={telHref} size="sm" className="mt-5 self-start">
          <Phone className="size-4" aria-hidden="true" />
          Call Now
        </Button>
      </div>

      {/* Email */}
      <div className="flex flex-col rounded-lg border border-steel-200 bg-white p-6">
        <span className="inline-flex size-11 items-center justify-center rounded-md bg-royal-50 text-royal-700">
          <Mail className="size-5.5" aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-heading text-base text-navy-900">Email</h3>
        <a
          href={mailtoHref}
          className="mt-1 inline-flex min-h-10 items-center text-[0.95rem] font-semibold break-all text-royal-700 transition-colors hover:text-royal-800"
        >
          {contact.email}
        </a>
        <Button href={mailtoHref} size="sm" variant="secondary" className="mt-5 self-start">
          <Mail className="size-4" aria-hidden="true" />
          Send Email
        </Button>
      </div>

      {/* WhatsApp */}
      <div className="flex flex-col rounded-lg border border-steel-200 bg-white p-6">
        <span className="inline-flex size-11 items-center justify-center rounded-md bg-[#128C4A]/10 text-[#128C4A]">
          <MessageCircle className="size-5.5" aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-heading text-base text-navy-900">WhatsApp</h3>
        <p className="mt-2 text-sm leading-relaxed text-steel-600">
          Message the engineering team directly with your requirement.
        </p>
        <Button
          href={generalWhatsAppHref}
          size="sm"
          variant="whatsapp"
          className="mt-5 self-start"
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          Open WhatsApp
        </Button>
      </div>

      {/* Address */}
      <div className="flex flex-col rounded-lg border border-steel-200 bg-white p-6 sm:col-span-2">
        <span className="inline-flex size-11 items-center justify-center rounded-md bg-royal-50 text-royal-700">
          <MapPin className="size-5.5" aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-heading text-base text-navy-900">Address</h3>

        <address className="mt-2 text-[0.95rem] leading-relaxed text-steel-600 not-italic">
          {contact.address.line1},<br />
          {contact.address.line2},<br />
          {contact.address.line3},<br />
          {contact.address.city}, {contact.address.state} – {contact.address.postalCode},{" "}
          {contact.address.country}
        </address>

        <Button
          href={contact.googleMapsUrl}
          size="sm"
          variant="secondary"
          className="mt-5 self-start"
        >
          <ExternalLink className="size-4" aria-hidden="true" />
          Open in Google Maps
        </Button>
      </div>

      {/*
        Business hours.
        ⚠️ PLACEHOLDER — the brochure does not state opening hours. Confirm the
        real hours with the client and update `businessHours` in
        `src/config/site.ts`, then set `needsConfirmation` to false to remove the
        "to be confirmed" note. Set featureFlags.showBusinessHours to false to
        hide this card entirely until the hours are known.

        These hours are deliberately NOT published in the LocalBusiness
        structured data, so an unconfirmed value cannot reach search results.
      */}
      {featureFlags.showBusinessHours ? (
        <div className="rounded-lg border border-steel-200 bg-white p-6 sm:col-span-2">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex size-11 items-center justify-center rounded-md bg-royal-50 text-royal-700">
              <Clock className="size-5.5" aria-hidden="true" />
            </span>
            <h3 className="font-heading text-base text-navy-900">Business hours</h3>
            {businessHours.needsConfirmation ? (
              <span className="rounded-sm bg-brand-yellow/20 px-2 py-1 text-[0.75rem] font-semibold tracking-wide text-navy-800 uppercase">
                To be confirmed
              </span>
            ) : null}
          </div>

          <dl className="mt-5 divide-y divide-steel-200 border-y border-steel-200">
            {businessHours.entries.map((entry) => (
              <div
                key={entry.days}
                className="flex flex-wrap items-baseline justify-between gap-2 py-3"
              >
                <dt className="text-sm font-semibold text-navy-900">{entry.days}</dt>
                <dd className="text-sm text-steel-600">{entry.hours}</dd>
              </div>
            ))}
          </dl>

          {businessHours.needsConfirmation ? (
            <p className="mt-4 text-xs leading-relaxed text-steel-500">
              Please call or message before visiting to confirm availability.
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
