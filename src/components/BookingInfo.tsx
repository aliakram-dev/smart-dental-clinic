import { Clock, MessageCircle, Phone } from "lucide-react";
import { bookingForm, cta } from "@/data/clinic";
import { getContact } from "@/lib/site-data";
import { buttonOnDark, buttonOutlineOnDark } from "./ui";

/** Side panel on the Book page: next steps, hours and direct contact options, on a dark ink card. */
export default async function BookingInfo() {
  const contact = await getContact();
  const { aside } = bookingForm;
  return (
    <aside className="on-dark rounded-3xl bg-ink p-6 text-ivory md:p-8 lg:sticky lg:top-28">
      <h2 className="font-serif text-2xl">{aside.title}</h2>
      <ol className="mt-6 space-y-5">
        {aside.steps.map((step, i) => (
          <li key={step} className="flex items-start gap-4 text-base">
            <span className="w-9 shrink-0 font-serif text-2xl leading-none text-accent tabular-nums" aria-hidden>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="text-ivory/85">{step}</span>
          </li>
        ))}
      </ol>

      <div className="mt-8 border-t border-ivory/15 pt-6">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-ivory/70">
          <Clock className="size-4" aria-hidden />
          {aside.hoursTitle}
        </h2>
        <dl className="mt-3 space-y-2">
          {contact.timings.map((t) => (
            <div key={t.days} className="flex flex-wrap justify-between gap-x-4 text-base">
              <dt className="text-ivory/75">{t.days}</dt>
              <dd className="font-semibold tabular-nums">{t.hours}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-8 border-t border-ivory/15 pt-6">
        <h2 className="font-serif text-xl">{aside.preferCall}</h2>
        <div className="mt-4 flex flex-col gap-3">
          <a href={contact.phone.href} className={buttonOnDark}>
            <Phone className="size-5" aria-hidden />
            {cta.call}
          </a>
          <a href={contact.whatsapp.href} target="_blank" rel="noopener noreferrer" className={buttonOutlineOnDark}>
            <MessageCircle className="size-5" aria-hidden />
            {cta.whatsapp}
          </a>
        </div>
      </div>
    </aside>
  );
}
