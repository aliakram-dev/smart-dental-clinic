import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, Check, GraduationCap } from "lucide-react";
import { doctorsSection, routes } from "@/data/clinic";
import Reveal from "./Reveal";
import { buttonPrimary, container, sectionPadding } from "./ui";

/** Doctors page: one large profile per dentist. Photo sits left on desktop, on top on mobile. */
export default function DoctorProfiles() {
  return (
    <section aria-labelledby="page-title" className={`bg-white ${sectionPadding}`}>
      <div className={`${container} flex flex-col gap-8 lg:gap-10`}>
        {doctorsSection.doctors.map((doctor) => (
          <Reveal key={doctor.slug}>
            <article
              id={doctor.slug}
              className="grid scroll-mt-24 grid-cols-1 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm md:grid-cols-5"
            >
              <div className="relative aspect-[4/5] sm:aspect-[4/3] md:col-span-2 md:aspect-auto md:min-h-96">
                <Image
                  src={doctor.image.src}
                  alt={doctor.image.alt}
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover object-[50%_20%]"
                />
              </div>

              <div className="flex flex-col p-6 md:col-span-3 md:p-10">
                <span className="self-start rounded-full bg-soft px-3 py-1 text-sm font-semibold text-primary">
                  {doctor.role}
                </span>
                <h2 className="mt-3 text-2xl font-bold text-ink md:text-3xl">{doctor.name}</h2>
                <p className="mt-2 flex items-center gap-2 text-base font-medium text-muted">
                  <GraduationCap className="size-5 shrink-0 text-primary" aria-hidden />
                  {doctor.credentials}
                </p>

                <p className="mt-5 text-base text-ink md:text-lg">{doctor.bio}</p>

                <h3 className="mt-6 text-sm font-semibold uppercase tracking-wider text-ink">
                  {doctorsSection.treatsTitle}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {doctor.treats.map((t) => (
                    <li
                      key={t}
                      className="inline-flex items-center gap-1.5 rounded-full border border-teal-100 bg-soft px-3 py-1.5 text-sm font-medium text-ink"
                    >
                      <Check className="size-4 text-primary" aria-hidden />
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 md:mt-auto md:pt-8">
                  <Link href={`${routes.book}?doctor=${doctor.slug}`} className={`${buttonPrimary} w-full sm:w-auto`}>
                    <CalendarCheck className="size-5" aria-hidden />
                    {doctorsSection.bookWith(doctor.name)}
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
