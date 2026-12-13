import type { Metadata } from "next";
import Location from "@/components/Location";
import PageHeader from "@/components/PageHeader";
import { pages } from "@/data/clinic";

export const metadata: Metadata = { title: pages.contact.title, description: pages.contact.description };

export default function ContactPage() {
  const { eyebrow, heading, intro } = pages.contact;
  return (
    <>
      <PageHeader eyebrow={eyebrow} heading={heading} intro={intro} />
      <Location />
    </>
  );
}
