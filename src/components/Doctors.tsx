import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { doctorsSection, routes } from "@/data/clinic";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { card, container, sectionPadding, textLink } from "./ui";

/** Home page preview: compact side-by-side cards (photo left, details right) linking to full profiles. */
export default function Doctors() {
  return (
    <section aria-labelledby="doctors-title" className={`bg-white ${sectionPadding}`}>
      <div className={container}>
        <Reveal>
          <SectionHeading
            id="doctors-title"
            eyebrow={doctorsSection.eyebrow}
            title={doctorsSection.title}
            subtitle={doctorsSection.subtitle}
            action={{ href: routes.doctors, label: doctorsSection.viewAll }}
          />
        </Reveal>

        <Reveal className="mt-8 grid gap-4 md:mt-12 md:grid-cols-2 md:gap-6">
          {doctorsSection.doctors.map((doctor) => (
            <Link
              key={doctor.slug}
              href={`${routes.doctors}#${doctor.slug}`}
              className={`${card} group flex gap-4 p-3 transition-colors duration-200 hover:border-primary/30 md:gap-5 md:p-4`}
            >
              <Image
                src={doctor.image.src}
                width={doctor.image.width}
                height={doctor.image.height}
                alt={doctor.image.alt}
                sizes="160px"
                // Crop toward the face so heads never get cut off.
                className="aspect-[4/5] w-28 shrink-0 rounded-xl object-cover object-[50%_20%] md:w-36"
              />
              <div className="flex min-w-0 flex-col justify-center py-1">
                <p className="text-sm font-semibold text-primary">{doctor.role}</p>
                <h3 className="mt-1 text-lg font-bold text-ink md:text-xl">{doctor.name}</h3>
                <p className="mt-0.5 text-sm text-muted">{doctor.credentials}</p>
                <p className="mt-2 text-sm text-ink md:text-base">{doctor.focus}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  {doctorsSection.viewProfile}
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
                </span>
              </div>
            </Link>
          ))}
        </Reveal>

        <div className="mt-4 md:hidden">
          <Link href={routes.doctors} className={textLink}>
            {doctorsSection.viewAll}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
