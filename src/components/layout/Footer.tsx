import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/layout/Logo";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
} from "@/components/layout/SocialIcons";
import {
  company,
  contact,
  developerCredit,
  featureFlags,
  footerCompanyLinks,
  footerDisclaimer,
  productCategories,
  socialLinks,
} from "@/config/site";
import { generalWhatsAppHref, mailtoHref, telHref } from "@/lib/contact-links";

const socialIcons = {
  linkedin: LinkedinIcon,
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  youtube: YoutubeIcon,
} as const;

export function Footer() {
  // Rendered at build/request time on the server — always the real current year.
  const year = new Date().getFullYear();

  const activeSocials = featureFlags.showSocialLinks
    ? (Object.entries(socialLinks) as [keyof typeof socialLinks, string][]).filter(
        ([key, url]) => url !== "" && key in socialIcons,
      )
    : [];

  return (
    <footer className="bg-navy-900 text-steel-300">
      <Container>
        <div className="grid gap-12 py-14 sm:py-16 lg:grid-cols-12 lg:gap-8">
          {/* Brand + description */}
          <div className="lg:col-span-4">
            <Logo size={56} tone="light" />

            <p className="mt-6 max-w-sm text-sm leading-relaxed text-steel-400">
              {company.shortDescription}
            </p>

            <p className="mt-4 text-sm font-medium text-accent-400">{company.tagline}</p>

            {featureFlags.showCertifications ? (
              /*
                ⚠️ Verify the ISO 9001:2015 certificate is current, and that the
                certificate number and certifying body can be produced on
                request, before publishing. Set featureFlags.showCertifications
                to false in src/config/site.ts to hide these marks.
              */
              <div className="mt-7 flex items-center gap-5">
                <Image
                  src="/images/certifications/iso-9001-2015.webp"
                  alt="ISO 9001:2015 certified company mark"
                  width={226}
                  height={228}
                  loading="lazy"
                  sizes="56px"
                  className="h-14 w-auto rounded-full bg-white p-1"
                />
                <Image
                  src="/images/certifications/make-in-india.webp"
                  alt="Make in India mark"
                  width={340}
                  height={158}
                  loading="lazy"
                  sizes="88px"
                  className="h-9 w-auto"
                />
              </div>
            ) : null}

            {activeSocials.length > 0 ? (
              <ul className="mt-7 flex items-center gap-2">
                {activeSocials.map(([key, url]) => {
                  const Icon = socialIcons[key as keyof typeof socialIcons];
                  return (
                    <li key={key}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${company.name} on ${key}`}
                        className="inline-flex size-11 items-center justify-center rounded-md border border-navy-700 text-steel-300 transition-colors hover:border-accent-500 hover:text-white"
                      >
                        <Icon className="size-4.5" aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </div>

          {/* Products */}
          <nav aria-labelledby="footer-products" className="lg:col-span-3">
            <h2
              id="footer-products"
              className="text-xs font-semibold tracking-[0.14em] text-white uppercase"
            >
              Products
            </h2>
            <ul className="mt-4 space-y-0.5 text-sm">
              {productCategories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/products/${category.slug}`}
                    className="inline-flex min-h-10 items-center text-steel-400 transition-colors hover:text-white"
                  >
                    {category.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-labelledby="footer-company" className="lg:col-span-2">
            <h2
              id="footer-company"
              className="text-xs font-semibold tracking-[0.14em] text-white uppercase"
            >
              Company
            </h2>
            <ul className="mt-4 space-y-0.5 text-sm">
              {footerCompanyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-10 items-center text-steel-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-white uppercase">
              Contact
            </h2>

            <address className="mt-4 space-y-2 text-sm not-italic">
              <p className="font-semibold text-white">{contact.personName}</p>

              <a
                href={telHref}
                className="flex min-h-10 items-start gap-2.5 py-1 text-steel-400 transition-colors hover:text-white"
              >
                <Phone className="mt-0.5 size-4 shrink-0 text-accent-400" aria-hidden="true" />
                {contact.phoneDisplay}
              </a>

              <a
                href={mailtoHref}
                className="flex min-h-10 items-start gap-2.5 py-1 break-all text-steel-400 transition-colors hover:text-white"
              >
                <Mail className="mt-0.5 size-4 shrink-0 text-accent-400" aria-hidden="true" />
                {contact.email}
              </a>

              <a
                href={generalWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-10 items-start gap-2.5 py-1 text-steel-400 transition-colors hover:text-white"
              >
                <MessageCircle
                  className="mt-0.5 size-4 shrink-0 text-accent-400"
                  aria-hidden="true"
                />
                WhatsApp
              </a>

              <p className="flex items-start gap-2.5 text-steel-400">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent-400" aria-hidden="true" />
                <span>
                  {contact.address.line1},<br />
                  {contact.address.line2},<br />
                  {contact.address.line3},<br />
                  {contact.address.city}, {contact.address.state} –{" "}
                  {contact.address.postalCode}
                </span>
              </p>
            </address>

            <Button href="/contact#enquiry" size="sm" className="mt-6">
              Request a Quote
            </Button>
          </div>
        </div>

        {/* Bottom bar */}
        {/*
          The sticky mobile action bar is `position: fixed` and sat on top of the
          last ~60px of this footer, clipping the copyright line. Reserving that
          height here — rather than on <main> — keeps the navy background running
          all the way down behind the bar while lifting the text clear of it.
          `env(safe-area-inset-bottom)` covers the iOS home indicator too.
          The extra height (9rem mobile, 6rem desktop) also clears the floating
          chat launcher at the bottom-left, so it never sits on the credit line.
        */}
        <div className="border-t border-navy-800 pt-7 pb-[calc(9rem+env(safe-area-inset-bottom))] lg:pb-24">
          <p className="text-xs leading-relaxed text-steel-500">{footerDisclaimer}</p>
          <div className="mt-4 flex flex-col gap-2 text-xs text-steel-500 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {year} {company.legalName}. All rights reserved.
            </p>
            <p>
              {company.descriptor} · {contact.address.city}, {contact.address.state}
            </p>
          </div>

          <p className="mt-6 border-t border-navy-800 pt-5 text-center text-sm font-semibold text-steel-500">
            {developerCredit.prefix}{" "}
            <a
              href={developerCredit.href}
              target="_blank"
              rel="noopener"
              className="text-steel-200 underline decoration-white/35 underline-offset-4 transition-colors hover:text-accent-400 hover:decoration-accent-400"
            >
              {developerCredit.label}
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
