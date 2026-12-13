import { MessageCircle, Phone } from "lucide-react";
import { clinic, cta, mobileBar } from "@/data/clinic";
import { buttonPrimary, buttonSecondary } from "./ui";

/** Sticky "Call Now" + "WhatsApp" bar, mobile only (hidden from md: up). */
export default function MobileCallBar() {
  return (
    <>
      {/* Spacer so the fixed bar never hides the bottom of the footer. */}
      <div aria-hidden className="h-[calc(var(--spacing-callbar)+env(safe-area-inset-bottom))] md:hidden" />

      <nav
        aria-label={mobileBar.label}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(15,23,42,0.08)] md:hidden"
      >
        <div className="grid grid-cols-2 gap-3">
          <a href={clinic.phone.href} className={`${buttonPrimary} px-3`}>
            <Phone className="size-5" aria-hidden />
            {cta.call}
          </a>
          <a
            href={clinic.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonSecondary} px-3`}
          >
            <MessageCircle className="size-5" aria-hidden />
            {cta.whatsapp}
          </a>
        </div>
      </nav>
    </>
  );
}
