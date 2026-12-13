import Image from "next/image";
import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import { cta, pricesSection, routes, services } from "@/data/clinic";
import Reveal from "./Reveal";
import { buttonPrimary, container, sectionPadding } from "./ui";

export default function Prices() {
  return (
    <section aria-label={pricesSection.tableCaption} className={`bg-white ${sectionPadding}`}>
      <div className={container}>
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
              {/* A real table for screen readers; rows wrap nicely on small screens. */}
              <table className="w-full text-left">
                <caption className="sr-only">{pricesSection.tableCaption}</caption>
                <thead className="bg-soft">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-sm font-semibold text-primary md:px-6">
                      {pricesSection.serviceHeader}
                    </th>
                    <th scope="col" className="px-4 py-3 text-right text-sm font-semibold text-primary md:px-6">
                      {pricesSection.priceHeader}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {services.map((service) => (
                    <tr key={service.name} className="transition-colors duration-150 hover:bg-slate-50">
                      <th scope="row" className="px-4 py-4 text-base font-medium text-ink md:px-6">
                        {service.name}
                      </th>
                      <td className="px-4 py-4 text-right text-base font-bold text-primary tabular-nums sm:whitespace-nowrap md:px-6">
                        {service.price}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-4 text-sm text-muted">{pricesSection.note}</p>

            <Link href={routes.book} className={`${buttonPrimary} mt-6 w-full sm:w-auto`}>
              <CalendarCheck className="size-5" aria-hidden />
              {cta.book}
            </Link>
          </div>

          {/* Decorative extra on desktop only; mobile keeps the price list short and focused. */}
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
