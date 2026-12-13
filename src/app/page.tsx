import Doctors from "@/components/Doctors";
import Hero from "@/components/Hero";
import Location from "@/components/Location";
import Prices from "@/components/Prices";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import TrustStats from "@/components/TrustStats";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStats />
      <Services />
      <Doctors />
      <Prices />
      <Testimonials />
      <Location />
    </>
  );
}
