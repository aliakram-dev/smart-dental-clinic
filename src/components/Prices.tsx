import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import { cta, pricesSection, routes, services } from "@/data/clinic";
import PriceLeader from "./PriceLeader";
import Reveal from "./Reveal";
import { buttonPrimary, card, container, sectionPadding } from "./ui";

/**
 * Price list styled like a printed clinic price card:
 * serif treatment name, dotted leader, price. A <dl> keeps each name paired with its price for screen readers.
 */
export default function Prices() {
  return (
    <section aria-label={pricesSection.tableCaption} className={sectionPadding}>
      <div className={`${container} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
        <Reveal className="lg:col-span-7">
          <div className={`${card} px-5 py-4 md:px-10 md:py-8`}>
            {/* Column labels for sighted readers; the <dl> already pairs name and price. */}
            <div aria-hidden className="flex justify-between border-b border-ink/10 pb-4 text-sm font-semibold text-muted">
              <span>{pricesSection.serviceHeader}</span>
              <span>{pricesSection.priceHeader}</span>
            </div>
            <dl>
              {services.map((service) => (
                <div key={service.slug} className="flex items-baseline gap-3 py-4 md:py-5">
                  <dt className="min-w-0 flex-1 font-serif text-lg leading-snug text-ink sm:flex-none md:text-xl">{service.name}</dt>
                  {/* Phones need the width for the name; the leader appears from sm up. */}
                  <PriceLeader className="hidden sm:block" />
                  {/* Each side of a price range stays on one line; a range may only break at the dash. */}
                  <dd className="max-w-[9.5rem] shrink-0 text-right text-base font-semibold text-ink tabular-nums sm:max-w-none">
                    {service.price.split(" – ").map((part, i) => (
                      <Fragment key={part}>
                        {i > 0 && " "}
                        <span className="whitespace-nowrap">{i > 0 ? `– ${part}` : part}</span>
                      </Fragment>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <p className="mt-5 text-sm text-muted">{pricesSection.note}</p>

          <Link href={routes.book} className={`${buttonPrimary} mt-6 w-full sm:w-auto`}>
            <CalendarCheck className="size-5" aria-hidden />
            {cta.book}
          </Link>
        </Reveal>

        {/* Extra photo on desktop only; phones keep the price list short and focused. */}
        <Reveal className="relative hidden overflow-hidden rounded-3xl lg:col-span-5 lg:block">
          <Image
            src={pricesSection.image.src}
            alt={pricesSection.image.alt}
            fill
            sizes="480px"
            className="object-cover object-[60%_50%]"
          />
        </Reveal>
      </div>
    </section>
  );
}
