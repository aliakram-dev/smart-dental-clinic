import { testimonialsSection } from "@/data/clinic";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { card, container, sectionPadding } from "./ui";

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

        <Reveal className="mt-8 md:mt-12">
          <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
            {testimonialsSection.reviews.map((review) => (
              <li key={review.name}>
                <figure className={`${card} flex h-full flex-col p-5 md:p-6`}>
                  <blockquote className=" flex-1 text-base text-ink">“{review.quote}”</blockquote>
                  <figcaption className="mt-4 flex items-center gap-3">
                    <span
                      className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-soft text-sm font-semibold text-primary"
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
