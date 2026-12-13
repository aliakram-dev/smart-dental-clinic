import Image from "next/image";
import { services, servicesSection } from "@/data/clinic";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { container, sectionPadding } from "./ui";

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className={`bg-white ${sectionPadding}`}>
      <div className={container}>
        <Reveal>
          <SectionHeading
            id="services-title"
            eyebrow={servicesSection.eyebrow}
            title={servicesSection.title}
            subtitle={servicesSection.subtitle}
          />
        </Reveal>

        {/* 7 service cards + 1 photo tile = 8 cells, so desktop shows two even rows of 4. */}
        <Reveal className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          <div className="relative min-h-56 overflow-hidden rounded-2xl">
            <Image
              src={servicesSection.image.src}
              alt={servicesSection.image.alt}
              fill
              sizes="(min-width: 1024px) 270px, (min-width: 640px) 50vw, 100vw"
              className="object-cover object-[50%_30%]"
            />
          </div>

          {/* role="list" keeps list semantics, which some browsers drop with display: contents. */}
          <ul role="list" className="contents">
            {services.map(({ name, description, icon: Icon }) => (
              <li
                key={name}
                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-md"
              >
                <span className="inline-flex size-12 items-center justify-center rounded-xl bg-soft text-primary">
                  <Icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-4 text-lg font-bold text-ink">{name}</h3>
                <p className="mt-2 text-base text-muted">{description}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
