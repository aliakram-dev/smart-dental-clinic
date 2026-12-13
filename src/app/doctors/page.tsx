import type { Metadata } from "next";
import CtaBanner from "@/components/CtaBanner";
import DoctorProfiles from "@/components/DoctorProfiles";
import PageHeader from "@/components/PageHeader";
import Testimonials from "@/components/Testimonials";
import { doctorsSection, pages } from "@/data/clinic";

export const metadata: Metadata = { title: pages.doctors.title, description: pages.doctors.description };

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
