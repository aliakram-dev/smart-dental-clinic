import Image from "next/image";
import { Clock, Mail, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { clinic, cta, locationSection } from "@/data/clinic";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { buttonSecondary, container, sectionPadding } from "./ui";

const linkClass =
  "flex min-h-11 items-center gap-3 rounded-lg text-base text-ink transition-colors duration-200 hover:text-primary";

export default function Location() {
  return (
    <section id="location" aria-labelledby="location-title" className={`bg-white ${sectionPadding}`}>
      <div className={container}>
        <Reveal>
          <SectionHeading id="location-title" eyebrow={locationSection.eyebrow} title={locationSection.title} />
        </Reveal>

        <Reveal className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
          <div className="flex flex-col gap-6">
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm md:p-8">
              {/* Address */}
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">
                {locationSection.addressLabel}
              </h3>
              <p className="mt-2 flex items-start gap-3 text-lg font-semibold text-ink">
                <MapPin className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
                <span>
                  {clinic.name}
                  <span className="block text-base font-normal text-muted">{clinic.address}</span>
                </span>
              </p>

              {/* Opening hours */}
              <h3 className="mt-6 text-sm font-semibold uppercase tracking-wider text-muted">
                {locationSection.timingsLabel}
              </h3>
              <dl className="mt-2 space-y-2">
                {clinic.timings.map((t) => (
                  <div key={t.days} className="flex items-start gap-3">
                    <Clock className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
                    <div className="flex flex-1 flex-wrap justify-between gap-x-4">
                      <dt className="text-base text-ink">{t.days}</dt>
                      <dd className="text-base font-semibold text-ink">{t.hours}</dd>
                    </div>
                  </div>
                ))}
              </dl>

              {/* Contact */}
              <h3 className="mt-6 text-sm font-semibold uppercase tracking-wider text-muted">
                {locationSection.contactLabel}
              </h3>
              <ul className="mt-1">
                <li>
                  <a href={clinic.phone.href} className={linkClass}>
                    <Phone className="size-5 shrink-0 text-primary" aria-hidden />
                    {clinic.phone.display}
                  </a>
                </li>
                <li>
                  <a href={clinic.whatsapp.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    <MessageCircle className="size-5 shrink-0 text-primary" aria-hidden />
                    {cta.whatsapp}: {clinic.whatsapp.display}
                  </a>
                </li>
                <li>
                  <a href={clinic.email.href} className={`${linkClass} break-all`}>
                    <Mail className="size-5 shrink-0 text-primary" aria-hidden />
                    {clinic.email.display}
                  </a>
                </li>
              </ul>

              <a
                href={locationSection.directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`${buttonSecondary} mt-6 w-full sm:w-auto`}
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
              sizes="(min-width: 1024px) 560px, 100vw"
              className="aspect-video w-full rounded-2xl object-cover"
            />
          </div>

          {/* Map: lazy iframe with a soft-teal background while it loads. */}
          <div className="min-h-80 overflow-hidden rounded-2xl bg-soft shadow-sm ring-1 ring-slate-900/5 lg:min-h-0">
            <iframe
              src={locationSection.mapEmbedSrc}
              title={locationSection.mapTitle}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-80 w-full border-0"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
