import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import { cta, pricesSection, routes, services } from "@/data/clinic";
import Reveal from "./Reveal";
import { buttonPrimary, card, container, sectionPadding } from "./ui";

/**
 * Price list styled like a printed clinic price card:
 * treatment, dotted leader line, price. A <dl> keeps each name paired with its price for screen readers.
 */
export default function Prices() {
  return (
    <section aria-label={pricesSection.tableCaption} className={`bg-white ${sectionPadding}`}>
      <div className={container}>
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-7">
            <div className={`${card} px-5 py-2 md:px-8 md:py-4`}>
              <dl>
                {services.map((service) => (
                  <div key={service.slug} className="flex items-baseline gap-3 py-3.5 md:py-4">
                    <dt className="min-w-0 text-base text-ink">{service.name}</dt>
                    {/* Dotted leader: the signature detail, decorative only. */}
                    <span aria-hidden className="min-w-6 flex-1 translate-y-[-4px] border-b-2 border-dotted border-slate-300" />
                    {/* Each side of a price range stays on one line; a range may only break at the dash. */}
                    <dd className="max-w-[9.5rem] shrink-0 text-right text-base font-bold text-primary tabular-nums sm:max-w-none">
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

            <p className="mt-4 text-sm text-muted">{pricesSection.note}</p>

            <Link href={routes.book} className={`${buttonPrimary} mt-6 w-full sm:w-auto`}>
              <CalendarCheck className="size-5" aria-hidden />
              {cta.book}
            </Link>
          </div>

          {/* Extra photo on desktop only; phones keep the price list short and focused. */}
          <div className="relative hidden overflow-hidden rounded-2xl lg:col-span-5 lg:block">
            <Image
              src={pricesSection.image.src}
              alt={pricesSection.image.alt}
              fill
              sizes="460px"
              className="object-cover object-[60%_50%]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
