import { MessageCircle, MessagesSquare, Phone } from "lucide-react";
import { chatbot, clinic, cta, mobileBar } from "@/data/clinic";
import OpenChatButton from "./OpenChatButton";

const barButton =
  "inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-2 text-[15px] font-semibold transition-colors duration-200";

/**
 * Sticky bottom bar, mobile only (hidden from md: up): Call, WhatsApp and Chat in one slim row.
 * The chat lives here on phones instead of a floating button, so nothing covers the content.
 */
export default function MobileCallBar() {
  return (
    <>
      {/* Spacer so the fixed bar never hides the bottom of the footer. */}
      <div aria-hidden className="h-[calc(var(--spacing-callbar)+env(safe-area-inset-bottom))] md:hidden" />

      <nav
        aria-label={mobileBar.label}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-900/10 bg-white/95 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur md:hidden"
      >
        <div className="grid grid-cols-[1fr_1fr_auto] gap-2">
          <a href={clinic.phone.href} className={`${barButton} bg-primary text-white active:bg-primary-dark`}>
            <Phone className="size-[18px]" aria-hidden />
            {cta.call}
          </a>
          <a
            href={clinic.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${barButton} border border-primary/30 text-primary active:bg-soft`}
          >
            <MessageCircle className="size-[18px]" aria-hidden />
            {cta.whatsapp}
          </a>
          <OpenChatButton className={`${barButton} w-11 cursor-pointer bg-soft px-0 text-primary active:bg-teal-100`}>
            <MessagesSquare className="size-5" aria-hidden />
            <span className="sr-only">{chatbot.openLabel}</span>
          </OpenChatButton>
        </div>
      </nav>
    </>
  );
}
