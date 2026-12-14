import type { Metadata } from "next";
import { MessageCircle, Phone } from "lucide-react";
import EmergencyBanner from "@/components/EmergencyBanner";
import { FaqList } from "@/components/Faq";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { buttonPrimary, buttonSecondary, container } from "@/components/ui";
import { cta, faqSection, pages, routes } from "@/data/clinic";
import { getContact, getFaqs } from "@/lib/site-data";
import { ogBase } from "@/data/seo";

export const metadata: Metadata = {
  title: pages.faq.title,
  description: pages.faq.description,
  alternates: { canonical: routes.faq },
  openGraph: { ...ogBase, title: pages.faq.title, description: pages.faq.description, url: routes.faq },
};

export default async function FaqPage() {
  const [faqs, contact] = await Promise.all([getFaqs(), getContact()]);
  // FAQPage structured data so search engines can read the questions and answers.
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  const { eyebrow, heading, intro } = pages.faq;
  return (
    <>
      <script
        type="application/ld+json"
        // Escape "<" so the JSON can never close the script tag early.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <PageHeader eyebrow={eyebrow} heading={heading} intro={intro} />

      <section aria-labelledby="page-title" className="py-12 md:py-20">
        <div className={`${container} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
          <Reveal className="lg:col-span-8">
            <FaqList items={faqs} />
          </Reveal>

          {/* Side card: the next step for anyone whose question is not answered. */}
          <Reveal className="lg:col-span-4">
            <aside className="rounded-3xl bg-sand p-6 md:p-8 lg:sticky lg:top-28">
              <h2 className="font-serif text-2xl text-ink">{faqSection.stillTitle}</h2>
              <p className="mt-3 text-base text-muted">{faqSection.stillText}</p>
              <div className="mt-6 flex flex-col gap-3">
                <a href={contact.whatsapp.href} target="_blank" rel="noopener noreferrer" className={buttonPrimary}>
                  <MessageCircle className="size-5" aria-hidden />
                  {cta.whatsapp}
                </a>
                <a href={contact.phone.href} className={buttonSecondary}>
                  <Phone className="size-5" aria-hidden />
                  {cta.call}
                </a>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>

      <EmergencyBanner className="pb-16 md:pb-24" />
    </>
  );
}
