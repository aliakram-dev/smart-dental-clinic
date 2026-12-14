import type { Metadata } from "next";
import CtaBanner from "@/components/CtaBanner";
import DoctorProfiles from "@/components/DoctorProfiles";
import PageHeader from "@/components/PageHeader";
import Testimonials from "@/components/Testimonials";
import { ogBase } from "@/data/seo";
import { doctorsSection, pages, routes } from "@/data/clinic";

export const metadata: Metadata = {
  title: pages.doctors.title,
  description: pages.doctors.description,
  alternates: { canonical: routes.doctors },
  openGraph: { ...ogBase, title: pages.doctors.title, description: pages.doctors.description, url: routes.doctors },
};

export default function DoctorsPage() {
  const { eyebrow, heading, intro } = pages.doctors;
  return (
    <>
      <PageHeader eyebrow={eyebrow} heading={heading} intro={intro} image={doctorsSection.headerImage} />
      <DoctorProfiles />
      <Testimonials />
      <CtaBanner />
    </>
  );
}
