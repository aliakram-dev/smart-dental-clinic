import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { routes, services, servicesSection } from "@/data/clinic";
import Reveal from "./Reveal";
import PriceLeader from "./PriceLeader";
import SectionHeading from "./SectionHeading";
import { card, container, sectionPadding, textLink } from "./ui";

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
            action={{ href: routes.services, label: servicesSection.viewAll }}
          />
        </Reveal>

        <Reveal className="mt-8 grid gap-6 md:mt-12 lg:grid-cols-2 lg:items-center lg:gap-10">
          <Image
            src={servicesSection.image.src}
            width={servicesSection.image.width}
            height={servicesSection.image.height}
            alt={servicesSection.image.alt}
            sizes="(min-width: 1024px) 540px, 100vw"
            className="hidden aspect-[4/3] w-full rounded-2xl object-cover object-[50%_30%] lg:block"
          />

          <div>
            {/* Compact tappable rows: icon, name, price, chevron. */}
            <ul className={`${card} divide-y divide-slate-900/[0.08]`}>
              {featured.map(({ slug, name, description, price, image }) => (
                <li key={slug}>
                  <Link
                    href={`${routes.services}#${slug}`}
                    className="flex items-center gap-4 px-4 py-4 transition-colors duration-200 first:rounded-t-2xl hover:bg-soft md:px-6 md:py-5"
                  >
                    <Image
                      src={image.src}
                      width={image.width}
                      height={image.height}
                      alt=""
                      sizes="96px"
                      className="size-16 shrink-0 rounded-xl object-cover md:size-20"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block text-base font-semibold text-ink">{name}</span>
                      <span className="mt-0.5 block text-sm text-muted">{description}</span>
                      <span className="mt-2 flex items-baseline gap-2 text-sm">
                        <span className="text-muted">{servicesSection.priceLabel}</span>
                        <PriceLeader />
                        <span className="font-semibold text-primary tabular-nums">{price}</span>
                      </span>
                    </span>
                    <ChevronRight className="size-5 shrink-0 text-muted" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>

            <Link href={routes.services} className={`${textLink} mt-4 md:hidden`}>
              {servicesSection.viewAll}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
