import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Chatbot from "@/components/Chatbot";
import Footer from "@/components/Footer";
import MobileCallBar from "@/components/MobileCallBar";
import Navbar from "@/components/Navbar";
import { clinic, pages } from "@/data/clinic";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  // Inner pages set only their own title; the template appends the clinic name.
  title: { default: pages.home.title, template: `%s | ${clinic.name}` },
  description: pages.home.description,
  icons: { icon: clinic.logo.icon.src },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F766E",
  // Lets the mobile call bar respect the iPhone home-indicator safe area.
  viewportFit: "cover",
};

/** Shared shell for every page: navbar, footer, mobile call bar and chatbot. */
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="font-sans">
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <MobileCallBar />
        <Chatbot />
      </body>
    </html>
  );
}
