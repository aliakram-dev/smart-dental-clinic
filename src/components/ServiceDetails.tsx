import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { routes, services, servicesSection } from "@/data/clinic";
import PriceLeader from "./PriceLeader";
import Reveal from "./Reveal";
import { card, container, label, sectionPadding, textLink } from "./ui";

/** Services page: one detailed card per treatment, with price and a booking shortcut. */
export default function ServiceDetails() {
  return (
    <section aria-labelledby="page-title" className={`bg-white ${sectionPadding}`}>
      <ul className={`${container} grid gap-4 md:grid-cols-2 md:gap-6`}>
        {services.map(({ slug, name, details, expect, price, icon: Icon, image }) => (
          <li key={slug} id={slug} className="scroll-mt-24">
            <Reveal className="h-full">
              <article className={`${card} flex h-full flex-col overflow-hidden`}>
                <Image
                  src={image.src}
                  width={image.width}
                  height={image.height}
                  alt={image.alt}
                  sizes="(min-width: 768px) 540px, 100vw"
                  className="aspect-[16/9] w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-5 md:p-8">
                  <div className="flex items-start gap-3">
                    <Icon className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
                    <h2 className="min-w-0 text-lg font-bold text-ink md:text-xl">{name}</h2>
                  </div>
                  <p className="mt-2 flex items-baseline gap-2 text-base">
                    <span className="text-muted">{servicesSection.priceLabel}</span>
                    <PriceLeader />
                    <span className="font-bold text-primary tabular-nums">{price}</span>
                  </p>

                  <p className="mt-3 text-base text-muted">{details}</p>

                  <h3 className={`mt-4 ${label}`}>
                    {servicesSection.expectTitle}
                  </h3>
                  <ul className="mt-2 space-y-2">
                    {expect.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-base text-ink">
                        <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>

                  {/* mt-auto pins the button to the card bottom so buttons line up across a row. */}
                  <div className="mt-auto pt-4">
                    <Link
                      href={`${routes.book}?service=${slug}`}
                      className={textLink}
                      aria-label={`${servicesSection.bookThis}: ${name}`}
                    >
                      {servicesSection.bookThis}
                      <ArrowRight className="size-4" aria-hidden />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
