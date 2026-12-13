import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { doctorsSection, routes } from "@/data/clinic";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { buttonSecondary, container, sectionPadding } from "./ui";

export default function Doctors() {
  return (
    <section aria-labelledby="doctors-title" className={`bg-soft ${sectionPadding}`}>
      <div className={container}>
        <Reveal>
          <SectionHeading
            id="doctors-title"
            eyebrow={doctorsSection.eyebrow}
            title={doctorsSection.title}
            subtitle={doctorsSection.subtitle}
          />
        </Reveal>

        <Reveal className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2 lg:gap-8">
          {doctorsSection.doctors.map((doctor) => (
            <article
              key={doctor.name}
              className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-900/5"
            >
              <Image
                src={doctor.image.src}
                width={doctor.image.width}
                height={doctor.image.height}
                alt={doctor.image.alt}
                sizes="(min-width: 768px) 440px, 100vw"
                // Crop toward the face so heads never get cut off.
                className="aspect-[4/5] w-full object-cover object-[50%_20%] sm:aspect-square"
              />
              <div className="p-6">
                <span className="inline-block rounded-full bg-soft px-3 py-1 text-sm font-semibold text-primary">
                  {doctor.role}
                </span>
                <h3 className="mt-3 text-xl font-bold text-ink">{doctor.name}</h3>
                <p className="mt-1 text-sm font-medium text-muted">{doctor.credentials}</p>
                <p className="mt-3 text-base text-ink">{doctor.focus}</p>
              </div>
            </article>
          ))}
        </Reveal>

        <div className="mt-10 text-center">
          <Link href={routes.doctors} className={`${buttonSecondary} w-full sm:w-auto`}>
            {doctorsSection.viewAll}
            <ArrowRight className="size-5" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
