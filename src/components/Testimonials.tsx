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

/** Dark ink band: reviews set as large serif quotes, separated by hairlines instead of boxes. */
export default function Testimonials() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className={`on-dark bg-ink ${sectionPadding}`}>
      <div className={container}>
        <Reveal>
          <SectionHeading
            id="reviews-title"
            eyebrow={testimonialsSection.eyebrow}
            title={testimonialsSection.title}
            subtitle={testimonialsSection.subtitle}
            onDark
          />
        </Reveal>

        <Reveal className="mt-12 md:mt-16">
          <ul className="grid gap-12 md:grid-cols-3 md:gap-10">
            {testimonialsSection.reviews.map((review) => (
              <li key={review.name}>
                <figure className="flex h-full flex-col border-t border-ivory/15 pt-6">
                  <span aria-hidden className="font-serif text-6xl leading-none text-accent">
                    &ldquo;
                  </span>
                  <blockquote className="mt-1 flex-1 font-serif text-xl leading-snug text-ivory md:text-2xl">
                    {review.quote}
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-3">
                    <span
                      className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-ivory/10 text-sm font-semibold text-ivory"
                      aria-hidden
                    >
                      {initials(review.name)}
                    </span>
                    <span>
                      <span className="block font-semibold text-ivory">{review.name}</span>
                      <span className="block text-sm text-ivory/65">{review.treatment}</span>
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
