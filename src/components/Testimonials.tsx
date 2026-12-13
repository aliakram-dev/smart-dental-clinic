import Image from "next/image";
import { Quote, Star } from "lucide-react";
import { testimonialsSection } from "@/data/clinic";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { container, sectionPadding } from "./ui";

// "Sana M." -> "SM"
const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .replace(/[^A-Z]/gi, "")
    .slice(0, 2);

export default function Testimonials() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className={`bg-soft ${sectionPadding}`}>
      <div className={container}>
        <Reveal>
          <SectionHeading
            id="reviews-title"
            eyebrow={testimonialsSection.eyebrow}
            title={testimonialsSection.title}
            subtitle={testimonialsSection.subtitle}
          />
        </Reveal>

        <Reveal className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Photo shows on desktop only, beside the stacked reviews. */}
          <div className="relative hidden overflow-hidden rounded-2xl lg:col-span-5 lg:block">
            <Image
              src={testimonialsSection.image.src}
              alt={testimonialsSection.image.alt}
              fill
              sizes="460px"
              className="object-cover object-[50%_60%]"
            />
          </div>

          <ul className="grid gap-5 md:grid-cols-3 lg:col-span-7 lg:grid-cols-1">
            {testimonialsSection.reviews.map((review) => (
              <li key={review.name}>
                <figure className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-900/5">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-0.5" role="img" aria-label={testimonialsSection.ratingLabel}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="size-5 fill-accent text-accent" aria-hidden />
                      ))}
                    </div>
                    <Quote className="size-6 text-primary/20" aria-hidden />
                  </div>
                  <blockquote className="mt-4 flex-1 text-base text-ink">“{review.quote}”</blockquote>
                  <figcaption className="mt-5 flex items-center gap-3">
                    <span
                      className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-soft text-sm font-bold text-primary"
                      aria-hidden
                    >
                      {initials(review.name)}
                    </span>
                    <span>
                      <span className="block font-semibold text-ink">{review.name}</span>
                      <span className="block text-sm text-muted">{review.treatment}</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
