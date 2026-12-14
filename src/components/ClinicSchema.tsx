import { clinic } from "@/data/clinic";
import { getContact, getDoctors, getServices } from "@/lib/site-data";

// schema.org Dentist data for search engines (name, address, hours, phone, services, doctors).
// No ratings here: the reviews on this demo site are samples.
async function buildJsonLd() {
  const [contact, services, doctors] = await Promise.all([getContact(), getServices(), getDoctors()]);
  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: clinic.name,
    url: clinic.siteUrl,
    logo: `${clinic.siteUrl}${clinic.logo.full.src}`,
    image: `${clinic.siteUrl}/assets/clinic-room.jpg`,
    telephone: contact.phone.href.replace("tel:", ""),
    email: contact.email.display,
    priceRange: "PKR 1,500 – 80,000+",
    currenciesAccepted: "PKR",
    paymentAccepted: "Cash, Credit Card, Debit Card, JazzCash, Easypaisa, Bank transfer",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lahore",
      addressRegion: "Punjab",
      streetAddress: "Gulberg III",
      addressCountry: "PK",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "21:00",
      },
    ],
    availableService: services.map((s) => ({ "@type": "MedicalProcedure", name: s.name })),
    employee: doctors.map((d) => ({ "@type": "Person", name: d.name, jobTitle: d.role })),
  };
}

/** Renders the clinic's JSON-LD once, from the root layout. */
export default async function ClinicSchema() {
  const jsonLd = await buildJsonLd();
  return (
    <script
      type="application/ld+json"
      // Escape "<" so the JSON can never close the script tag early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
    />
  );
}
