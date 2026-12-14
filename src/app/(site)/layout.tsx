import Chatbot from "@/components/Chatbot";
import ClinicSchema from "@/components/ClinicSchema";
import Footer from "@/components/Footer";
import MobileCallBar from "@/components/MobileCallBar";
import Navbar from "@/components/Navbar";
import { getContact } from "@/lib/site-data";

// Rebuild public pages with fresh database content at most every 60 seconds (dashboard edits show within a minute).
export const revalidate = 60;

/** Shell for every public page: navbar, footer, mobile call bar and chatbot. */
export default async function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const contact = await getContact();
  return (
    <>
      <ClinicSchema />
      <Navbar phone={contact.phone} />
      <main id="main">{children}</main>
      <Footer />
      <MobileCallBar />
      <Chatbot />
    </>
  );
}
