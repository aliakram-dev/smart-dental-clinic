import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { faqSection, routes } from "@/data/clinic";
import { getFaqs } from "@/lib/site-data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { container, sectionPadding, textLink } from "./ui";

type Item = { q: string; a: string };

/** The accordion itself: native <details>, so it works with keyboard and screen readers without JS. */
export function FaqList({ items }: { items: readonly Item[] }) {
  return (
    <div className="border-t border-ink/10">
      {items.map(({ q, a }) => (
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
          <p className="max-w-2xl pb-6 text-base text-muted md:pr-16 md:text-lg">{a}</p>
        </details>
      ))}
    </div>
  );
}

/** Home page preview: the first few questions and a link to the full FAQ page. */
export default async function FaqPreview() {
  const faqs = await getFaqs();
  return (
    <section aria-labelledby="faq-title" className={sectionPadding}>
      <div className={`${container} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
        <Reveal className="lg:col-span-4">
          <SectionHeading
            id="faq-title"
            eyebrow={faqSection.eyebrow}
            title={faqSection.title}
            subtitle={faqSection.subtitle}
          />
          <Link href={routes.faq} className={`${textLink} mt-6 hidden lg:inline-flex`}>
            {faqSection.viewAll}
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </Reveal>

        <Reveal className="lg:col-span-8">
          <FaqList items={faqs.slice(0, faqSection.previewCount)} />
          {/* Below lg the link sits under the list, where the reader finishes. */}
          <Link href={routes.faq} className={`${textLink} mt-6 lg:hidden`}>
            {faqSection.viewAll}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
