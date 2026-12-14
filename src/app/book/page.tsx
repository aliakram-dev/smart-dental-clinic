import type { Metadata } from "next";
import BookingForm from "@/components/BookingForm";
import BookingInfo from "@/components/BookingInfo";
import PageHeader from "@/components/PageHeader";
import { ogBase } from "@/data/seo";
import { container, sectionPadding } from "@/components/ui";
import { pages, routes } from "@/data/clinic";

export const metadata: Metadata = {
  title: pages.book.title,
  description: pages.book.description,
  alternates: { canonical: routes.book },
  openGraph: { ...ogBase, title: pages.book.title, description: pages.book.description, url: routes.book },
};

export default function BookPage() {
  const { eyebrow, heading, intro } = pages.book;
  return (
    <>
      <PageHeader eyebrow={eyebrow} heading={heading} intro={intro} />
      <section aria-labelledby="page-title" className={sectionPadding}>
        {/* Form first on mobile; info panel moves to the right on desktop. */}
        <div className={`${container} grid items-start gap-8 lg:grid-cols-12 lg:gap-10`}>
          <div className="lg:col-span-8">
            <BookingForm />
          </div>
          <div className="lg:col-span-4">
            <BookingInfo />
          </div>
        </div>
      </section>
    </>
  );
}
