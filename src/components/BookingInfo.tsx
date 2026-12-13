import { Clock, MessageCircle, Phone } from "lucide-react";
import { bookingForm, clinic, cta } from "@/data/clinic";
import { buttonPrimary, buttonSecondary } from "./ui";

/** Side panel on the Book page: next steps, hours and direct contact options. */
export default function BookingInfo() {
  const { aside } = bookingForm;
  return (
    <aside className="flex flex-col gap-4 md:gap-6">
      <div className="rounded-2xl bg-soft p-5 md:p-8">
        <h2 className="text-lg font-bold text-ink">{aside.title}</h2>
        <ol className="mt-4 space-y-4">
          {aside.steps.map((step, i) => (
            <li key={step} className="flex items-start gap-3 text-base text-ink">
              <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                {i + 1}
              </span>
              <span className="pt-1">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="rounded-2xl border border-slate-900/[0.08] bg-white p-5 md:p-8">
        <h2 className="flex items-center gap-2 text-lg font-bold text-ink">
          <Clock className="size-5 text-primary" aria-hidden />
          {aside.hoursTitle}
        </h2>
        <dl className="mt-3 space-y-2">
          {clinic.timings.map((t) => (
            <div key={t.days} className="flex flex-wrap justify-between gap-x-4 text-base">
              <dt className="text-muted">{t.days}</dt>
              <dd className="font-semibold text-ink">{t.hours}</dd>
            </div>
          ))}
        </dl>

        <h2 className="mt-6 text-lg font-bold text-ink">{aside.preferCall}</h2>
        <div className="mt-3 flex flex-col gap-3">
          <a href={clinic.phone.href} className={buttonPrimary}>
            <Phone className="size-5" aria-hidden />
            {cta.call}
          </a>
          <a href={clinic.whatsapp.href} target="_blank" rel="noopener noreferrer" className={buttonSecondary}>
            <MessageCircle className="size-5" aria-hidden />
            {cta.whatsapp}
          </a>
        </div>
      </div>
    </aside>
  );
}
