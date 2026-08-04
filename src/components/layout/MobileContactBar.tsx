import Link from "next/link";
import { FileText, MessageCircle, Phone } from "lucide-react";

import { generalWhatsAppHref, telHref } from "@/lib/contact-links";
import { contact } from "@/config/site";

/**
 * Sticky bottom action bar, mobile and tablet only.
 *
 * The matching `pb-*` spacer lives in the root layout so the bar sits below the
 * page content rather than on top of it, and `env(safe-area-inset-bottom)`
 * keeps the targets clear of the iOS home indicator.
 */
export function MobileContactBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-navy-800 bg-navy-900/97 backdrop-blur-sm lg:hidden">
      <nav aria-label="Quick contact" className="pb-[env(safe-area-inset-bottom)]">
        <ul className="grid grid-cols-3">
          <li>
            <a
              href={telHref}
              aria-label={`Call Yojit Enterprises on ${contact.phoneDisplay}`}
              className="flex min-h-14 flex-col items-center justify-center gap-1 py-2.5 text-[0.75rem] font-semibold text-white transition-colors active:bg-navy-800"
            >
              <Phone className="size-5 text-accent-400" aria-hidden="true" />
              Call Now
            </a>
          </li>
          <li className="border-x border-navy-800">
            <a
              href={generalWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message Yojit Enterprises on WhatsApp"
              className="flex min-h-14 flex-col items-center justify-center gap-1 py-2.5 text-[0.75rem] font-semibold text-white transition-colors active:bg-navy-800"
            >
              <MessageCircle className="size-5 text-[#4ade80]" aria-hidden="true" />
              WhatsApp
            </a>
          </li>
          <li>
            <Link
              href="/contact#enquiry"
              className="flex min-h-14 flex-col items-center justify-center gap-1 py-2.5 text-[0.75rem] font-semibold text-white transition-colors active:bg-navy-800"
            >
              <FileText className="size-5 text-accent-400" aria-hidden="true" />
              Get a Quote
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
