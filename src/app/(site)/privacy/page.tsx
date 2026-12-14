import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { container, sectionPadding } from "@/components/ui";
import { pages, privacy, routes } from "@/data/clinic";
import { ogBase } from "@/data/seo";
import { getContact } from "@/lib/site-data";

export const metadata: Metadata = {
  title: pages.privacy.title,
  description: pages.privacy.description,
  alternates: { canonical: routes.privacy },
  openGraph: { ...ogBase, title: pages.privacy.title, description: pages.privacy.description, url: routes.privacy },
};

export default async function PrivacyPage() {
  const contact = await getContact();
  const { eyebrow, heading, intro } = pages.privacy;
  const linkClass = "font-semibold text-primary underline underline-offset-4 hover:text-ink";
  return (
    <>
      <PageHeader eyebrow={eyebrow} heading={heading} intro={intro} />
      <section aria-label={pages.privacy.title} className={sectionPadding}>
        <div className={`${container} max-w-3xl`}>
          <p className="text-sm text-muted">{privacy.updated}</p>
          <p className="mt-4 rounded-2xl bg-sand p-4 text-base text-ink">{privacy.demoNote}</p>

          {privacy.sections.map((section) => (
            <div key={section.title} className="mt-10">
              <h2 className="font-serif text-3xl text-ink">{section.title}</h2>
              <ul className="mt-4 list-disc space-y-3 pl-5 text-base text-ink/85 marker:text-primary">
                {section.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}

          <div className="mt-10">
            <h2 className="font-serif text-3xl text-ink">Contact us</h2>
            <p className="mt-4 text-base text-ink/85">
              Call{" "}
              <a href={contact.phone.href} className={linkClass}>
                {contact.phone.display}
              </a>
              , WhatsApp{" "}
              <a href={contact.whatsapp.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {contact.whatsapp.display}
              </a>{" "}
              or email{" "}
              <a href={contact.email.href} className={`${linkClass} break-all`}>
                {contact.email.display}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
