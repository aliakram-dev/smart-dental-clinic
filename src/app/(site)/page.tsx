import CtaBanner from "@/components/CtaBanner";
import Doctors from "@/components/Doctors";
import EmergencyBanner from "@/components/EmergencyBanner";
import FaqPreview from "@/components/Faq";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import TrustStats from "@/components/TrustStats";

/** Home: an overview that previews each area and links to its full page. */
export default function Home() {
  return (
    <>
      <Hero />
      <TrustStats />
      <EmergencyBanner className="pb-16 md:pb-24 lg:pb-28" />
      <Services />
      <Doctors />
      <Testimonials />
      <FaqPreview />
      <CtaBanner />
    </>
  );
}
