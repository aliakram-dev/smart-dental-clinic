import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { clinic } from "@/data/clinic";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${clinic.name} | ${clinic.tagline}`,
  description: `${clinic.name} in ${clinic.address}. Checkups, fillings, root canals, whitening and braces. Demo project – fictional business.`,
  icons: { icon: clinic.logo.icon.src },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F766E",
  // Lets the mobile call bar respect the iPhone home-indicator safe area.
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
