import Link from "next/link";
import { CalendarCheck, Check } from "lucide-react";
import { routes, services, servicesSection } from "@/data/clinic";
import Reveal from "./Reveal";
import { buttonSecondary, container, sectionPadding } from "./ui";

/** Services page: one detailed card per treatment, with price and a booking shortcut. */
export default function ServiceDetails() {
  return (
    <section aria-labelledby="page-title" className={`bg-white ${sectionPadding}`}>
      <ul className={`${container} grid gap-6 md:grid-cols-2`}>
        {services.map(({ slug, name, details, expect, price, icon: Icon }) => (
          <li key={slug} id={slug} className="scroll-mt-24">
            <Reveal className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-sm md:p-8">
                <div className="flex items-start gap-4">
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-soft text-primary">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-xl font-bold text-ink">{name}</h2>
                    <p className="mt-1 text-base font-bold text-primary">{price}</p>
                  </div>
                </div>

                <p className="mt-4 text-base text-muted">{details}</p>

                <h3 className="mt-5 text-sm font-semibold uppercase tracking-wider text-ink">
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
                <div className="mt-auto pt-6">
                  <Link
                    href={`${routes.book}?service=${slug}`}
                    className={`${buttonSecondary} w-full sm:w-auto`}
                    aria-label={`${servicesSection.bookThis}: ${name}`}
                  >
                    <CalendarCheck className="size-5" aria-hidden />
                    {servicesSection.bookThis}
                  </Link>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
