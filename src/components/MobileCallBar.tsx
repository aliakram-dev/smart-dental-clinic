import { MessageCircle, MessagesSquare, Phone } from "lucide-react";
import { chatbot, cta, mobileBar } from "@/data/clinic";
import { getContact } from "@/lib/site-data";
import OpenChatButton from "./OpenChatButton";

const barButton =
  "inline-flex min-h-12 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-2 text-[15px] font-semibold transition-colors duration-200";

/**
 * Sticky bottom bar, mobile only (hidden from md: up): Call, WhatsApp and Chat in one slim row.
 * The chat lives here on phones instead of a floating button, so nothing covers the content.
 */
export default async function MobileCallBar() {
  const contact = await getContact();
  return (
    <>
      {/* Spacer so the fixed bar never hides the bottom of the footer. */}
      <div aria-hidden className="h-[calc(var(--spacing-callbar)+env(safe-area-inset-bottom))] md:hidden" />

      <nav
        aria-label={mobileBar.label}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-ivory/95 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden"
      >
        <div className="grid grid-cols-[1fr_1fr_auto] gap-2">
          <a href={contact.phone.href} className={`${barButton} bg-ink text-ivory active:bg-primary`}>
            <Phone className="size-5" aria-hidden />
            {cta.call}
          </a>
          <a
            href={contact.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${barButton} border border-ink/20 text-ink active:bg-ink/5`}
          >
            <MessageCircle className="size-5" aria-hidden />
            {cta.whatsapp}
          </a>
          <OpenChatButton className={`${barButton} w-12 cursor-pointer bg-sand px-0 text-ink active:bg-ink/10`}>
            <MessagesSquare className="size-5" aria-hidden />
            <span className="sr-only">{chatbot.openLabel}</span>
          </OpenChatButton>
        </div>
      </nav>
    </>
  );
}
