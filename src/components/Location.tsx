import Image from "next/image";
import { Mail, MessageCircle, Navigation, Phone } from "lucide-react";
import { clinic, cta, locationSection } from "@/data/clinic";
import { getContact } from "@/lib/site-data";
import Reveal from "./Reveal";
import { buttonPrimary, card, container, sectionPadding } from "./ui";

const linkClass =
  "flex min-h-12 items-center gap-3 text-base text-ink transition-colors duration-200 hover:text-primary";

/** Contact page: details card and photo on the left, the map on the right. */
export default async function Location() {
  const contact = await getContact();
  return (
    <section aria-label={locationSection.label} className={sectionPadding}>
      <Reveal className={`${container} grid gap-6 lg:grid-cols-12 lg:gap-8`}>
        <div className="flex flex-col gap-6 lg:col-span-5">
          <div className={`${card} p-6 md:p-8`}>
            {/* Address */}
            <h2 className="text-sm font-semibold text-muted">{locationSection.addressLabel}</h2>
            <p className="mt-2 font-serif text-2xl leading-tight text-ink">{clinic.name}</p>
            <p className="mt-1 text-base text-muted">{contact.address}</p>

            {/* Opening hours */}
            <h2 className="mt-8 text-sm font-semibold text-muted">{locationSection.timingsLabel}</h2>
            <dl className="mt-2">
              {contact.timings.map((t) => (
                <div
                  key={t.days}
                  className="flex min-h-12 flex-wrap items-center justify-between gap-x-4 border-b border-ink/10 py-2 last:border-b-0"
                >
                  <dt className="text-base text-ink">{t.days}</dt>
                  <dd className="text-base font-semibold text-ink tabular-nums">{t.hours}</dd>
                </div>
              ))}
            </dl>

            {/* Contact */}
            <h2 className="mt-8 text-sm font-semibold text-muted">{locationSection.contactLabel}</h2>
            <ul className="mt-1 divide-y divide-ink/10">
              <li>
                <a href={contact.phone.href} className={linkClass}>
                  <Phone className="size-4 shrink-0 text-primary" aria-hidden />
                  {contact.phone.display}
                </a>
              </li>
              <li>
                <a href={contact.whatsapp.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <MessageCircle className="size-4 shrink-0 text-primary" aria-hidden />
                  {cta.whatsapp}: {contact.whatsapp.display}
                </a>
              </li>
              <li>
                <a href={contact.email.href} className={`${linkClass} break-all`}>
                  <Mail className="size-4 shrink-0 text-primary" aria-hidden />
                  {contact.email.display}
                </a>
              </li>
            </ul>

            <a
              href={locationSection.directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonPrimary} mt-8 w-full sm:w-auto`}
            >
              <Navigation className="size-5" aria-hidden />
              {locationSection.directionsLabel}
            </a>
          </div>

          <Image
            src={locationSection.image.src}
            width={locationSection.image.width}
            height={locationSection.image.height}
            alt={locationSection.image.alt}
            sizes="(min-width: 1024px) 480px, 100vw"
            className="aspect-[16/10] w-full rounded-3xl object-cover"
          />
        </div>

        {/* Map: lazy iframe with a sand background while it loads. */}
        <div className="min-h-96 overflow-hidden rounded-3xl border border-ink/10 bg-sand lg:col-span-7 lg:min-h-0">
          <iframe
            src={locationSection.mapEmbedSrc}
            title={locationSection.mapTitle}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full min-h-96 w-full border-0"
            allowFullScreen
          />
        </div>
      </Reveal>
    </section>
  );
}
