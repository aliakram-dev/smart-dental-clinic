import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";
import { cta, ctaBanner, routes } from "@/data/clinic";
import { getContact } from "@/lib/site-data";
import Reveal from "./Reveal";
import { Eyebrow } from "./SectionHeading";
import { buttonPrimary, buttonSecondary, container, sectionHeading, sectionPadding } from "./ui";

/** Sand card with the booking call to action; a lounge photo fills the right half on desktop. */
export default async function CtaBanner() {
  const contact = await getContact();
  return (
    <section aria-labelledby="cta-title" className={sectionPadding}>
      <Reveal className={container}>
        <div className="grid overflow-hidden rounded-[2rem] bg-sand lg:grid-cols-2">
          <div className="px-6 py-12 md:px-12 md:py-16 lg:px-14 lg:py-20">
            <Eyebrow>{ctaBanner.eyebrow}</Eyebrow>
            <h2 id="cta-title" className={`mt-4 ${sectionHeading} text-ink`}>
              {ctaBanner.title}
            </h2>
            <p className="mt-4 max-w-md text-base text-muted md:text-lg">{ctaBanner.text}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={routes.book} className={buttonPrimary}>
                <CalendarCheck className="size-5" aria-hidden />
                {cta.book}
              </Link>
              <a href={contact.phone.href} className={buttonSecondary}>
                <Phone className="size-5" aria-hidden />
                {cta.call}
              </a>
            </div>
          </div>
          <div className="relative hidden min-h-96 lg:block">
            <Image
              src={ctaBanner.image.src}
              alt={ctaBanner.image.alt}
              fill
              sizes="640px"
              className="object-cover object-[50%_55%]"
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
