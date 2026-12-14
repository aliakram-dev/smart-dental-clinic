import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, CalendarCheck, Check, GraduationCap } from "lucide-react";
import { doctorsSection, routes } from "@/data/clinic";
import { getDoctors } from "@/lib/site-data";
import Reveal from "./Reveal";
import { Eyebrow } from "./SectionHeading";
import { buttonPrimary, container } from "./ui";

/** Doctors page: one large profile per dentist. Portrait and text swap sides on desktop. */
export default async function DoctorProfiles() {
  const doctors = await getDoctors();
  return (
    <section aria-labelledby="page-title" className="pb-8 md:pb-12">
      <div className={container}>
        {doctors.map((doctor, i) => (
          <article
            key={doctor.slug}
            id={doctor.slug}
            className="scroll-mt-24 border-b border-ink/10 py-12 last:border-b-0 md:py-20"
          >
            <Reveal className="grid items-center gap-8 md:grid-cols-12 lg:gap-16">
              <div className={`overflow-hidden rounded-3xl bg-sand md:col-span-5 ${i % 2 ? "md:order-2" : ""}`}>
                <Image
                  src={doctor.image.src}
                  width={doctor.image.width}
                  height={doctor.image.height}
                  alt={doctor.image.alt}
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="aspect-[4/5] w-full object-cover object-[50%_20%]"
                />
              </div>

              <div className="md:col-span-7">
                <Eyebrow>{doctor.role}</Eyebrow>
                <h2 className="mt-4 font-serif text-4xl leading-tight tracking-[-0.015em] text-ink md:text-5xl">
                  {doctor.name}
                </h2>
                <p className="mt-3 flex items-center gap-2 text-base font-medium text-muted">
                  <GraduationCap className="size-5 shrink-0 text-primary" aria-hidden />
                  {doctor.credentials}
                </p>
                {doctor.pmdc && (
                  <p className="mt-2 flex items-center gap-2 text-base text-muted">
                    <BadgeCheck className="size-5 shrink-0 text-primary" aria-hidden />
                    <span className="tabular-nums">{doctorsSection.pmdcLabel(doctor.pmdc)}</span>
                  </p>
                )}
                {doctor.bio && <p className="mt-6 text-base text-ink/85 md:text-lg">{doctor.bio}</p>}

                {doctor.treats.length > 0 && (
                  <>
                    <h3 className="mt-8 text-sm font-semibold text-ink">{doctorsSection.treatsTitle}</h3>
                    <ul className="mt-3 divide-y divide-ink/10 border-y border-ink/10">
                      {doctor.treats.map((t) => (
                        <li key={t} className="flex min-h-12 items-center gap-3 text-base text-ink">
                          <Check className="size-4 shrink-0 text-primary" aria-hidden />
                          {t}
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                <Link href={`${routes.book}?doctor=${doctor.slug}`} className={`${buttonPrimary} mt-8 w-full sm:w-auto`}>
                  <CalendarCheck className="size-5" aria-hidden />
                  {doctorsSection.bookWith(doctor.name)}
                </Link>
              </div>
            </Reveal>
          </article>
        ))}
      </div>
    </section>
  );
}
