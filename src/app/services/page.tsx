import type { Metadata } from "next";
import CtaBanner from "@/components/CtaBanner";
import PageHeader from "@/components/PageHeader";
import ServiceDetails from "@/components/ServiceDetails";
import { ogBase } from "@/data/seo";
import { pages, routes, servicesSection } from "@/data/clinic";

export const metadata: Metadata = {
  title: pages.services.title,
  description: pages.services.description,
  alternates: { canonical: routes.services },
  openGraph: { ...ogBase, title: pages.services.title, description: pages.services.description, url: routes.services },
};

export default function ServicesPage() {
  const { eyebrow, heading, intro } = pages.services;
  return (
    <>
      <PageHeader eyebrow={eyebrow} heading={heading} intro={intro} image={servicesSection.image} />
      <ServiceDetails />
      <CtaBanner />
    </>
  );
}
