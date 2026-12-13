import Image from "next/image";
import { trust } from "@/data/clinic";
import Reveal from "./Reveal";
import { container, sectionPadding } from "./ui";

export default function TrustStats() {
  return (
    <section aria-labelledby="trust-title" className={`bg-soft ${sectionPadding}`}>
      <Reveal className={`${container} grid items-center gap-10 lg:grid-cols-2 lg:gap-14`}>
        {/* Text first in the DOM so mobile reads numbers before the photo; photo moves left on desktop. */}
        <div className="lg:order-2">
          <h2 id="trust-title" className="text-3xl font-bold tracking-tight text-ink md:text-4xl">
            {trust.title}
          </h2>
          <p className="mt-4 text-base text-muted md:text-lg">{trust.subtitle}</p>

          <dl className="mt-8 grid gap-4 sm:grid-cols-3">
            {trust.stats.map(({ value, label, icon: Icon }) => (
              <div
                key={label}
                // Mobile: compact row (icon left). sm+: stacked card.
                className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-900/5 sm:block sm:p-5"
              >
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-soft sm:size-auto sm:bg-transparent">
                  <Icon className="size-6 text-primary" aria-hidden />
                </span>
                {/* Label (dt) comes first for valid markup; flex-col-reverse shows the number on top. */}
                <div className="flex flex-col-reverse sm:mt-3">
                  <dt className="mt-1 text-sm font-medium text-muted">{label}</dt>
                  <dd className="text-3xl font-bold text-ink">{value}</dd>
                </div>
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
          className="aspect-[4/3] w-full rounded-2xl object-cover shadow-lg shadow-slate-900/10 lg:order-1"
        />
      </Reveal>
    </section>
  );
}
