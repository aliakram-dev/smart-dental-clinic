import type { Metadata } from "next";
import EmergencyBanner from "@/components/EmergencyBanner";
import Faq from "@/components/Faq";
import Location from "@/components/Location";
import PageHeader from "@/components/PageHeader";
import { ogBase } from "@/data/seo";
import { pages, routes } from "@/data/clinic";

export const metadata: Metadata = {
  title: pages.contact.title,
  description: pages.contact.description,
  alternates: { canonical: routes.contact },
  openGraph: { ...ogBase, title: pages.contact.title, description: pages.contact.description, url: routes.contact },
};

export default function ContactPage() {
  const { eyebrow, heading, intro } = pages.contact;
  return (
    <>
      <PageHeader eyebrow={eyebrow} heading={heading} intro={intro} />
      <Location />
      <EmergencyBanner />
      <Faq />
    </>
  );
}
