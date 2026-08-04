/**
 * Builders for the site's outbound contact links: WhatsApp (wa.me), tel: and
 * mailto:. Every dynamic value is passed through `encodeURIComponent`.
 *
 * No contact detail entered by a visitor is sent anywhere except the messaging
 * app the visitor chooses to open. There is no backend and no analytics.
 */

import { company, contact } from "@/config/site";

/** `tel:` link for click-to-call. */
export const telHref = `tel:${contact.phoneE164}`;

/** `mailto:` link with no prefilled body. */
export const mailtoHref = `mailto:${contact.email}`;

/**
 * Builds a wa.me deep link with a URL-encoded prefilled message.
 *
 * @example whatsappHref("Hello") // https://wa.me/919637524230?text=Hello
 */
export function whatsappHref(message: string): string {
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Generic "start a conversation" message used by the floating/hero buttons. */
export const generalWhatsAppMessage = `Hello ${company.name},

I would like to discuss my dairy-processing equipment requirement.

Please contact me with further details.`;

/** Ready-made link for the floating WhatsApp button and hero CTA. */
export const generalWhatsAppHref = whatsappHref(generalWhatsAppMessage);

/**
 * Product-specific enquiry message, used by the "Enquire on WhatsApp" buttons
 * on the product cards and product detail pages.
 */
export function productWhatsAppMessage(productName: string): string {
  return `Hello ${company.name},

I would like to enquire about: ${productName}

Name:
Company:
Location:
Required capacity:
Automation preference:

Please contact me with further details.`;
}

/** Ready-made product enquiry link. */
export function productWhatsAppHref(productName: string): string {
  return whatsappHref(productWhatsAppMessage(productName));
}

/** Fields collected by the contact form, in the order they are presented. */
export interface EnquiryDetails {
  name: string;
  company: string;
  phone: string;
  email: string;
  location: string;
  product: string;
  capacity: string;
  automation: string;
  message: string;
}

/**
 * Formats the enquiry form into the plain-text message that is handed to
 * WhatsApp or to the visitor's email client. Empty optional fields are kept as
 * labelled blanks so the recipient can see what was and was not answered.
 */
export function buildEnquiryMessage(details: EnquiryDetails): string {
  const lines = [
    `Hello ${company.name},`,
    "",
    "I would like to enquire about your dairy-processing equipment.",
    "",
    `Name: ${details.name}`,
    `Company: ${details.company}`,
    `Phone: ${details.phone}`,
    `Email: ${details.email}`,
    `Location: ${details.location}`,
    `Product: ${details.product}`,
    `Required capacity: ${details.capacity}`,
    `Automation preference: ${details.automation}`,
    `Message: ${details.message}`,
    "",
    "Please contact me with further details.",
  ];
  return lines.join("\n");
}

/** WhatsApp deep link for a completed enquiry form. */
export function enquiryWhatsAppHref(details: EnquiryDetails): string {
  return whatsappHref(buildEnquiryMessage(details));
}

/**
 * `mailto:` fallback for a completed enquiry form, used when the visitor
 * prefers email or WhatsApp is unavailable on their device.
 */
export function enquiryMailtoHref(details: EnquiryDetails): string {
  const subject = details.product
    ? `Equipment enquiry — ${details.product}`
    : "Equipment enquiry";
  const body = buildEnquiryMessage(details);
  return `mailto:${contact.email}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}
