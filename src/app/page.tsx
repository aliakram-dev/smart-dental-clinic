import Chatbot from "@/components/Chatbot";
import Doctors from "@/components/Doctors";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Location from "@/components/Location";
import MobileCallBar from "@/components/MobileCallBar";
import Navbar from "@/components/Navbar";
import Prices from "@/components/Prices";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import TrustStats from "@/components/TrustStats";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <TrustStats />
        <Services />
        <Doctors />
        <Prices />
        <Testimonials />
        <Location />
      </main>
      <Footer />
      <MobileCallBar />
      <Chatbot />
    </>
  );
}
