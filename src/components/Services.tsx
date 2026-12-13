import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { routes, services, servicesSection } from "@/data/clinic";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { buttonSecondary, container, sectionPadding } from "./ui";

// Home page preview: only the featured services; the full list lives on /services.
const featured = services.filter((s) => s.featured);

export default function Services() {
  return (
    <section aria-labelledby="services-title" className={`bg-white ${sectionPadding}`}>
      <div className={container}>
        <Reveal>
          <SectionHeading
            id="services-title"
            eyebrow={servicesSection.eyebrow}
            title={servicesSection.title}
            subtitle={servicesSection.subtitle}
          />
        </Reveal>

        {/* 3 featured cards + 1 photo tile = one even row of 4 on desktop, 2x2 on tablet. */}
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
            {featured.map(({ name, description, icon: Icon }) => (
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

        <div className="mt-10 text-center">
          <Link href={routes.services} className={`${buttonSecondary} w-full sm:w-auto`}>
            {servicesSection.viewAll}
            <ArrowRight className="size-5" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
