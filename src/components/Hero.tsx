import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Star } from "lucide-react";
import { cta, hero, routes } from "@/data/clinic";
import OpenChatButton from "./OpenChatButton";
import { buttonOnDark, container, displayHeading } from "./ui";

/** Full-width photo hero: the headline sits on the calm, darkened side of the treatment room. */
export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="on-dark relative isolate overflow-hidden bg-ink">
      <Image
        src={hero.image.src}
        alt={hero.image.alt}
        fill
        preload // above the fold, so it loads first
        sizes="100vw"
        className="-z-20 object-cover object-[64%_50%]"
      />
      {/* Ink scrim: from the bottom on phones, from the left on larger screens, so text always has calm dark space. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/75 to-ink/10 md:bg-linear-to-r md:from-ink/95 md:via-ink/70 md:to-ink/0"
      />

      {/* Phones: fills the screen between the navbar and the call bar. */}
      <div
        className={`${container} flex min-h-[calc(100svh-4rem-var(--spacing-callbar))] flex-col justify-end pt-40 pb-10 md:min-h-[min(820px,calc(100svh-5rem))] md:justify-center md:py-28`}
      >
        <div className="max-w-2xl">
          <p className="flex items-center gap-2 text-sm font-medium text-ivory/80">
            <MapPin className="size-4 text-accent" aria-hidden />
            {hero.eyebrow}
          </p>

          <h1 id="hero-title" className={`mt-5 ${displayHeading} text-ivory`}>
            {hero.title}
          </h1>

          <p className="mt-5 max-w-xl text-base text-ivory/80 md:mt-6 md:text-lg">{hero.subtitle}</p>

          <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
            <Link href={routes.book} className={buttonOnDark}>
              {cta.book}
            </Link>
            <OpenChatButton className="group inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 text-base font-semibold text-ivory transition-colors hover:text-accent">
              {cta.chat}
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
            </OpenChatButton>
          </div>

          <div className="mt-8 flex items-center gap-3 border-t border-ivory/15 pt-6 text-sm md:mt-12">
            <span className="flex" role="img" aria-label={hero.ratingLabel}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-accent text-accent" aria-hidden />
              ))}
            </span>
            <span className="text-ivory/80" aria-hidden>
              <span className="font-semibold text-ivory tabular-nums">{hero.rating}</span> {hero.ratingNote}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
