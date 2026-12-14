import { ChevronDown } from "lucide-react";
import { faqSection } from "@/data/clinic";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { container, sectionPadding } from "./ui";

// FAQPage structured data so search engines can read the questions and answers.
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqSection.items.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

/** FAQ accordion built on native <details>, so it works with keyboard and screen readers without JS. */
export default function Faq({ withSchema = false }: { withSchema?: boolean }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className={sectionPadding}>
      {withSchema && (
        <script
          type="application/ld+json"
          // Escape "<" so the JSON can never close the script tag early.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
        />
      )}
      <div className={`${container} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
        <Reveal className="lg:col-span-4">
          <SectionHeading
            id="faq-title"
            eyebrow={faqSection.eyebrow}
            title={faqSection.title}
            subtitle={faqSection.subtitle}
          />
        </Reveal>

        <Reveal className="lg:col-span-8">
          <div className="border-t border-ink/10">
            {faqSection.items.map(({ q, a }) => (
              <details key={q} className="group border-b border-ink/10">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 font-serif text-xl leading-snug text-ink transition-colors hover:text-primary md:text-2xl [&::-webkit-details-marker]:hidden">
                  {q}
                  <span
                    aria-hidden
                    className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-ink/15 transition-[transform,background-color] duration-300 group-open:rotate-180 group-open:bg-sand"
                  >
                    <ChevronDown className="size-5" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 md:pr-16 text-base text-muted md:text-lg">{a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
