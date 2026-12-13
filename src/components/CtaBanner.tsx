import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";
import { clinic, cta, ctaBanner, routes } from "@/data/clinic";
import Reveal from "./Reveal";
import { buttonOnDark, buttonOutlineOnDark, container, sectionPadding } from "./ui";

/** Solid teal "book now" band shown near the bottom of most pages. */
export default function CtaBanner() {
  return (
    <section aria-labelledby="cta-title" className={`bg-white ${sectionPadding}`}>
      <Reveal className={container}>
        <div className="rounded-2xl bg-primary px-5 py-8 text-center text-white md:px-12 md:py-14">
          <h2 id="cta-title" className="text-2xl font-bold tracking-tight md:text-3xl">
            {ctaBanner.title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-teal-50 md:text-lg">{ctaBanner.text}</p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row md:mt-8">
            <Link href={routes.book} className={`${buttonOnDark} w-full sm:w-auto`}>
              <CalendarCheck className="size-5" aria-hidden />
              {cta.book}
            </Link>
            <a href={clinic.phone.href} className={`${buttonOutlineOnDark} w-full sm:w-auto`}>
              <Phone className="size-5" aria-hidden />
              {cta.call}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
