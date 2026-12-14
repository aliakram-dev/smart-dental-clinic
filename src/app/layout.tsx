import type { Metadata, Viewport } from "next";
import { Figtree, Fraunces } from "next/font/google";
import Chatbot from "@/components/Chatbot";
import ClinicSchema from "@/components/ClinicSchema";
import Footer from "@/components/Footer";
import MobileCallBar from "@/components/MobileCallBar";
import Navbar from "@/components/Navbar";
import { clinic, pages } from "@/data/clinic";
import { ogBase } from "@/data/seo";
import { getContact } from "@/lib/site-data";
import "./globals.css";

// Body and interface text.
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree", display: "swap" });

// Serif for headlines; the optical-size axis gives large headings a finer cut.
const fraunces = Fraunces({ subsets: ["latin"], axes: ["opsz"], variable: "--font-fraunces", display: "swap" });

export const metadata: Metadata = {
  // Lets relative canonical and Open Graph URLs resolve to the (demo) domain.
  metadataBase: new URL(clinic.siteUrl),
  // Inner pages set only their own title; the template appends the clinic name.
  title: { default: pages.home.title, template: `%s | ${clinic.name}` },
  description: pages.home.description,
  icons: { icon: clinic.logo.icon.src },
  alternates: { canonical: "/" },
  openGraph: { ...ogBase, title: pages.home.title, description: pages.home.description, url: "/" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FBF8F3",
  // Lets the mobile call bar respect the iPhone home-indicator safe area.
  viewportFit: "cover",
};

/** Shared shell for every page: navbar, footer, mobile call bar and chatbot. */
// Rebuild pages with fresh database content at most every 60 seconds (dashboard edits show within a minute).
export const revalidate = 60;

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${figtree.variable} ${fraunces.variable}`}>
      <body className="font-sans">
        <ClinicSchema />
        <Navbar phone={(await getContact()).phone} />
        <main id="main">{children}</main>
        <Footer />
        <MobileCallBar />
        <Chatbot />
      </body>
    </html>
  );
}
