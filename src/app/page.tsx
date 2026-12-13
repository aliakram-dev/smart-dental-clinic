import CtaBanner from "@/components/CtaBanner";
import Doctors from "@/components/Doctors";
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
      <Services />
      <Doctors />
      <Testimonials />
      <CtaBanner />
    </>
  );
}
