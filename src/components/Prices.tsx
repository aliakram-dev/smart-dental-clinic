import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { Banknote, CalendarCheck, CreditCard, Landmark, Smartphone } from "lucide-react";

// Icon for each payment method key in clinic data.
const paymentIcons = { cash: Banknote, card: CreditCard, wallet: Smartphone, bank: Landmark } as const;
import { cta, pricesSection, routes } from "@/data/clinic";
import { getServices } from "@/lib/site-data";
import PriceLeader from "./PriceLeader";
import Reveal from "./Reveal";
import { buttonPrimary, card, container, sectionPadding } from "./ui";

/**
 * Price list styled like a printed clinic price card:
 * serif treatment name, dotted leader, price. A <dl> keeps each name paired with its price for screen readers.
 */
export default async function Prices() {
  const services = await getServices();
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

          {/* Payment info: methods in a two-column list, then instalments and the demo label. */}
          <div className="mt-10 border-t border-ink/10 pt-8">
            <h2 className="font-serif text-2xl text-ink md:text-3xl">{pricesSection.payment.title}</h2>
            <ul className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {pricesSection.payment.methods.map(({ icon, label, detail }) => {
                const Icon = paymentIcons[icon];
                return (
                  <li key={label} className="flex items-start gap-4">
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-sand text-primary">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span>
                      <span className="block font-semibold text-ink">{label}</span>
                      <span className="block text-sm text-muted">{detail}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-6 text-base text-ink/85">{pricesSection.payment.instalments}</p>
            <p className="mt-2 text-sm text-muted">{pricesSection.payment.demoNote}</p>
          </div>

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
