import Image from "next/image";
import { trust } from "@/data/clinic";
import Reveal from "./Reveal";
import { card, container, sectionPadding } from "./ui";

export default function TrustStats() {
  return (
    <section aria-labelledby="trust-title" className={`bg-soft ${sectionPadding}`}>
      <Reveal className={`${container} grid items-center gap-8 lg:grid-cols-2 lg:gap-14`}>
        {/* Text first in the DOM so phones read the numbers before the photo; photo moves left on desktop. */}
        <div className="lg:order-2">
          <h2 id="trust-title" className="text-[1.75rem] leading-tight font-bold tracking-tight text-ink md:text-4xl">
            {trust.title}
          </h2>
          <p className="mt-3 text-base text-muted md:mt-4 md:text-lg">{trust.subtitle}</p>

          {/* Three figures in one row with hairline dividers, instead of three tall cards. */}
          <dl className={`${card} mt-6 grid grid-cols-3 divide-x divide-slate-900/[0.08] md:mt-8`}>
            {trust.stats.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse px-3 py-5 text-center md:px-5 md:py-6">
                <dt className="mt-1 text-sm leading-snug text-muted">{label}</dt>
                <dd className="text-2xl font-bold text-ink tabular-nums md:text-3xl">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Image
          src={trust.image.src}
          width={trust.image.width}
          height={trust.image.height}
          alt={trust.image.alt}
          sizes="(min-width: 1024px) 560px, 100vw"
          className="aspect-[16/10] w-full rounded-2xl object-cover lg:order-1 lg:aspect-[4/3]"
        />
      </Reveal>
    </section>
  );
}
