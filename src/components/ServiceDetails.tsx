import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, Check } from "lucide-react";
import { routes, servicesSection } from "@/data/clinic";
import { getServices } from "@/lib/site-data";
import PriceLeader from "./PriceLeader";
import Reveal from "./Reveal";
import { buttonSecondary, container } from "./ui";

/** Services page: one editorial row per treatment; photos alternate sides on desktop. */
export default async function ServiceDetails() {
  const services = await getServices();
  return (
    <section aria-labelledby="page-title" className="pb-8 md:pb-12">
      <ol className={container}>
        {services.map(({ slug, name, details, expect, price, image }, i) => (
          <li key={slug} id={slug} className="scroll-mt-24 border-b border-ink/10 py-12 last:border-b-0 md:py-20">
            <Reveal className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <div className={`overflow-hidden rounded-3xl bg-sand ${i % 2 ? "lg:order-2" : ""}`}>
                <Image
                  src={image.src}
                  width={image.width}
                  height={image.height}
                  alt={image.alt}
                  sizes="(min-width: 1024px) 600px, 100vw"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              <div>
                {/* Two-digit index, like an entry in a printed treatment guide. */}
                <p className="font-serif text-lg text-primary tabular-nums" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-2 font-serif text-3xl leading-tight tracking-[-0.01em] text-ink md:text-4xl">{name}</h2>
                <p className="mt-4 flex items-baseline gap-3 text-base">
                  <span className="text-muted">{servicesSection.priceLabel}</span>
                  <PriceLeader />
                  <span className="font-semibold text-ink tabular-nums">{price}</span>
                </p>
                <p className="mt-5 text-base text-muted md:text-lg">{details}</p>

                {expect.length > 0 && (
                  <>
                    <h3 className="mt-6 text-sm font-semibold text-ink">{servicesSection.expectTitle}</h3>
                    <ul className="mt-3 space-y-2">
                      {expect.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-base text-ink">
                          <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                <Link
                  href={`${routes.book}?service=${slug}`}
                  className={`${buttonSecondary} mt-8 w-full sm:w-auto`}
                  aria-label={`${servicesSection.bookThis}: ${name}`}
                >
                  <CalendarCheck className="size-5" aria-hidden />
                  {servicesSection.bookThis}
                </Link>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
