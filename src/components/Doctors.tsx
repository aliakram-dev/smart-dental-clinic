import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { doctorsSection, routes } from "@/data/clinic";
import { getDoctors } from "@/lib/site-data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { container, sectionPadding, textLink } from "./ui";

/** Home page preview: heading on the left, two portrait cards on the right (side by side even on phones). */
export default async function Doctors() {
  const doctors = await getDoctors();
  return (
    <section aria-labelledby="doctors-title" className={sectionPadding}>
      <div className={`${container} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
        <Reveal className="lg:col-span-4">
          <SectionHeading
            id="doctors-title"
            eyebrow={doctorsSection.eyebrow}
            title={doctorsSection.title}
            subtitle={doctorsSection.subtitle}
          />
          <Link href={routes.doctors} className={`${textLink} mt-6`}>
            {doctorsSection.viewAll}
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </Reveal>

        <Reveal className="lg:col-span-8">
          <ul className="grid grid-cols-2 gap-4 md:gap-8">
            {doctors.map((doctor) => (
              <li key={doctor.slug}>
                <Link href={`${routes.doctors}#${doctor.slug}`} className="group block rounded-3xl">
                  <div className="overflow-hidden rounded-3xl bg-sand">
                    <Image
                      src={doctor.image.src}
                      width={doctor.image.width}
                      height={doctor.image.height}
                      alt={doctor.image.alt}
                      sizes="(min-width: 1024px) 380px, 50vw"
                      // Crop toward the face so heads never get cut off.
                      className="aspect-[4/5] w-full object-cover object-[50%_20%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-4 text-sm font-semibold text-primary">{doctor.role}</p>
                  <h3 className="mt-1 font-serif text-xl leading-tight text-ink md:text-3xl">{doctor.name}</h3>
                  <p className="mt-1 text-sm text-muted md:text-base">{doctor.credentials}</p>
                  {doctor.pmdc && <p className="mt-1 text-sm text-muted tabular-nums">{doctorsSection.pmdcLabel(doctor.pmdc)}</p>}
                  <p className="mt-3 hidden text-base text-ink/80 md:block">{doctor.focus}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
