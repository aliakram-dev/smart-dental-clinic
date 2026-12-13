import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, MapPin, MessageCircle, Star } from "lucide-react";
import { cta, hero, routes } from "@/data/clinic";
import OpenChatButton from "./OpenChatButton";
import { buttonPrimary, buttonSecondary, container } from "./ui";

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="bg-white">
      <div className={`${container} grid items-center gap-8 pt-8 pb-10 md:py-16 lg:grid-cols-2 lg:gap-14 lg:py-20`}>
        <div>
          <p className="flex items-center gap-1.5 text-sm font-medium text-muted">
            <MapPin className="size-4 text-primary" aria-hidden />
            {hero.eyebrow}
          </p>

          <h1
            id="hero-title"
            className="mt-3 text-[2.5rem] leading-[1.1] font-bold tracking-tight text-ink sm:text-5xl lg:mt-4 lg:text-6xl"
          >
            {hero.title}
          </h1>

          <p className="mt-4 max-w-xl text-base text-muted md:mt-5 md:text-lg">{hero.subtitle}</p>

          <div className="mt-6 grid gap-3 sm:flex md:mt-8">
            <Link href={routes.book} className={buttonPrimary}>
              <CalendarCheck className="size-5" aria-hidden />
              {cta.book}
            </Link>
            <OpenChatButton className={buttonSecondary}>
              <MessageCircle className="size-5" aria-hidden />
              {cta.chat}
            </OpenChatButton>
          </div>
        </div>

        {/* Photo runs edge to edge on phones; the rating sits on it as one quiet card. */}
        <div className="relative -mx-4 sm:mx-0">
          <Image
            src={hero.image.src}
            width={hero.image.width}
            height={hero.image.height}
            alt={hero.image.alt}
            preload // above the fold, so it loads first
            sizes="(min-width: 1024px) 560px, 100vw"
            className="aspect-[4/3] w-full object-cover sm:rounded-2xl"
          />
          <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-xl bg-white/95 px-4 py-3 shadow-sm backdrop-blur">
            <span className="flex" role="img" aria-label={hero.ratingLabel}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-accent text-accent" aria-hidden />
              ))}
            </span>
            <span className="text-sm text-ink" aria-hidden>
              <span className="font-bold tabular-nums">{hero.rating}</span>{" "}
              <span className="text-muted">{hero.ratingNote}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
