import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/ui/PageHero";
import { ContactInfoCards } from "@/components/contact/ContactInfoCards";
import { ContactForm } from "@/components/contact/ContactForm";
import { StructuredData } from "@/components/seo/StructuredData";
import { contact } from "@/config/site";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Contact", href: "/contact" },
];

export const metadata = pageMetadata({
  title: "Contact — Dairy Equipment Enquiry, Nashik",
  description: `Contact Yojit Enterprises in Nashik, Maharashtra. Speak to ${contact.personName} on ${contact.phoneDisplay}, or send your dairy equipment requirement by WhatsApp or email.`,
  path: "/contact",
  keywords: [
    "contact dairy equipment manufacturer Nashik",
    "dairy machinery enquiry India",
    "Yojit Enterprises contact",
    "milk pasteurisation plant enquiry",
  ],
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title="Discuss Your Dairy Equipment Requirement"
        description="Share your production capacity, product type and automation requirement, and our engineering team will respond with a suitable configuration and a quotation."
        breadcrumbs={breadcrumbs}
      />

      <Section aria-labelledby="contact-heading">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Contact details */}
          <div className="lg:col-span-5">
            <SectionHeading
              id="contact-heading"
              eyebrow="Contact details"
              title="Reach Us Directly"
            />
            <div className="mt-9">
              <ContactInfoCards />
            </div>
          </div>

          {/* Enquiry form */}
          <div id="enquiry" className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </Section>

      <StructuredData schema={breadcrumbSchema(breadcrumbs)} />
    </>
  );
}
