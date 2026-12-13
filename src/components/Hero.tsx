import Image from "next/image";
import { CalendarCheck, MapPin, MessageCircle, Star } from "lucide-react";
import { clinic, cta, hero } from "@/data/clinic";
import OpenChatButton from "./OpenChatButton";
import { buttonPrimary, buttonSecondary, container } from "./ui";

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="bg-white">
      <div className={`${container} grid items-center gap-10 py-10 md:py-16 lg:grid-cols-2 lg:gap-14 lg:py-20`}>
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-soft px-3 py-1.5 text-sm font-medium text-primary">
            <MapPin className="size-4" aria-hidden />
            {hero.eyebrow}
          </p>

          <h1
            id="hero-title"
            className="mt-5 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl"
          >
            {hero.title}
          </h1>

          <p className="mt-5 max-w-xl text-lg text-muted">{hero.subtitle}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={clinic.whatsapp.bookingHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonPrimary} w-full sm:w-auto`}
            >
              <CalendarCheck className="size-5" aria-hidden />
              {cta.book}
            </a>
            <OpenChatButton className={`${buttonSecondary} w-full sm:w-auto`}>
              <MessageCircle className="size-5" aria-hidden />
              {cta.chat}
            </OpenChatButton>
          </div>

          <p className="mt-6 flex items-center gap-2 text-sm font-medium text-ink">
            <span className="flex" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-accent text-accent" />
              ))}
            </span>
            {hero.ratingText}
          </p>
        </div>

        <div className="relative">
          {/* Hero photo is above the fold, so it loads eagerly for a fast first paint. */}
          <Image
            src={hero.image.src}
            width={hero.image.width}
            height={hero.image.height}
            alt={hero.image.alt}
            preload
            sizes="(min-width: 1024px) 560px, 100vw"
            className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl shadow-slate-900/10"
          />
        </div>
      </div>
    </section>
  );
}
