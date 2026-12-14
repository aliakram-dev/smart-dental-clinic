import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { routes, servicesSection } from "@/data/clinic";
import { getServices } from "@/lib/site-data";
import PriceLeader from "./PriceLeader";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { cardHeading, container, sectionPadding, textLink } from "./ui";

export default async function Services() {
  const services = await getServices();
  // Home page preview: only the featured services; the full list lives on /services.
  const featured = services.filter((s) => s.featured);

  return (
    <section aria-labelledby="services-title" className={`bg-sand ${sectionPadding}`}>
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

        <Reveal className="mt-10 md:mt-14">
          {/* Phones: a swipe row with the next card peeking in. md and up: three columns. */}
          <ul
            data-scroller
            aria-label={servicesSection.listLabel}
            className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 md:pb-0"
          >
            {featured.map(({ slug, name, description, price, image }) => (
              <li key={slug} className="w-[80%] shrink-0 snap-start sm:w-[60%] md:w-auto">
                <Link href={`${routes.services}#${slug}`} className="group block rounded-3xl">
                  <div className="overflow-hidden rounded-3xl bg-ivory">
                    <Image
                      src={image.src}
                      width={image.width}
                      height={image.height}
                      alt={image.alt}
                      sizes="(min-width: 768px) 400px, 80vw"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <h3 className={`mt-5 ${cardHeading} text-ink transition-colors group-hover:text-primary`}>{name}</h3>
                  <p className="mt-2 text-base text-muted">{description}</p>
                  <p className="mt-4 flex items-baseline gap-2 text-sm">
                    <span className="text-muted">{servicesSection.priceLabel}</span>
                    <PriceLeader />
                    <span className="font-semibold text-ink tabular-nums">{price}</span>
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>

        <Link href={routes.services} className={`${textLink} mt-6 md:hidden`}>
          {servicesSection.viewAll}
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
