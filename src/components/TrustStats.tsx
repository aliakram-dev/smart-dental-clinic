import Image from "next/image";
import { trust } from "@/data/clinic";
import Reveal from "./Reveal";
import { Eyebrow } from "./SectionHeading";
import { container, sectionHeading, sectionPadding } from "./ui";

/** About block: serif statement, three figures and the dentist-with-patient photo. */
export default function TrustStats() {
  return (
    <section aria-labelledby="trust-title" className={sectionPadding}>
      <div className={`${container} grid items-center gap-10 lg:grid-cols-12 lg:gap-16`}>
        {/* Text first in the DOM so phones read it before the photo; the photo moves left on desktop. */}
        <Reveal className="lg:order-2 lg:col-span-6">
          <Eyebrow>{trust.eyebrow}</Eyebrow>
          <h2 id="trust-title" className={`mt-4 ${sectionHeading} text-ink`}>
            {trust.title}
          </h2>
          <p className="mt-4 max-w-lg text-base text-muted md:text-lg">{trust.subtitle}</p>

          {/* Serif figures; the clamp keeps "4.9 / 5" on one line even at 320px. */}
          <dl className="mt-10 grid grid-cols-3 border-t border-ink/10">
            {trust.stats.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse pt-6 pr-2">
                <dt className="mt-2 text-sm leading-snug text-muted">{label}</dt>
                <dd className="font-serif text-[clamp(1.5rem,7vw,2.25rem)] leading-none whitespace-nowrap text-ink tabular-nums md:text-5xl">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal className="lg:order-1 lg:col-span-6">
          <Image
            src={trust.image.src}
            width={trust.image.width}
            height={trust.image.height}
            alt={trust.image.alt}
            sizes="(min-width: 1024px) 600px, 100vw"
            className="aspect-[4/3] w-full rounded-3xl object-cover object-[60%_50%] lg:aspect-[5/6]"
          />
        </Reveal>
      </div>
    </section>
  );
}
