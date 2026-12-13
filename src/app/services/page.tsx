import type { Metadata } from "next";
import CtaBanner from "@/components/CtaBanner";
import PageHeader from "@/components/PageHeader";
import ServiceDetails from "@/components/ServiceDetails";
import { pages, servicesSection } from "@/data/clinic";

export const metadata: Metadata = { title: pages.services.title, description: pages.services.description };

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
