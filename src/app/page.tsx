import Doctors from "@/components/Doctors";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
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
      </main>
    </>
  );
}
