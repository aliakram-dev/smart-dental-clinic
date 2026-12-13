/**
 * Single source of truth for all clinic content.
 * Every string shown on the site lives here, so components stay presentation-only.
 * Business details come from brand.md (DEMO – fictional business).
 */
import {
  Award,
  Bandage,
  ClipboardCheck,
  ToothbrushSparkles,
  ShieldPlus,
  Smile,
  Sparkles,
  Star,
  Syringe,
  Users,
  type LucideIcon,
} from "lucide-react";

// ---------- Core business info ----------
const phoneDigits = "923000000000"; // international format, no "+" (used by tel: and wa.me)
const bookingMessage = "Hi, I'd like to book an appointment at Smile Care Dental.";

export const clinic = {
  name: "Smile Care Dental Clinic",
  shortName: "Smile Care Dental",
  tagline: "Healthy smiles, gentle care.",
  address: "Gulberg III, Lahore, Pakistan",
  phone: {
    display: "+92 300 0000000",
    href: `tel:+${phoneDigits}`,
  },
  whatsapp: {
    display: "+92 300 0000000",
    href: `https://wa.me/${phoneDigits}`,
    // "Book Appointment" opens WhatsApp with this message pre-filled (no backend).
    bookingHref: `https://wa.me/${phoneDigits}?text=${encodeURIComponent(bookingMessage)}`,
  },
  email: {
    display: "hello@smilecaredental.demo",
    href: "mailto:hello@smilecaredental.demo",
  },
  timings: [
    { days: "Monday – Saturday", hours: "10:00 AM – 9:00 PM" },
    { days: "Sunday", hours: "Closed" },
  ],
  logo: {
    full: { src: "/assets/logo-full.png", width: 2048, height: 768, alt: "Smile Care Dental logo" },
    icon: { src: "/assets/logo-icon.png", width: 1254, height: 1254, alt: "Smile Care Dental" },
  },
} as const;

// Shared button labels used in several sections.
export const cta = {
  book: "Book Appointment",
  chat: "Chat With Us",
  call: "Call Now",
  whatsapp: "WhatsApp",
} as const;

// ---------- 1. Navbar ----------
export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Doctors", href: "#doctors" },
  { label: "Prices", href: "#prices" },
  { label: "Reviews", href: "#reviews" },
  { label: "Location", href: "#location" },
] as const;

export const navbar = {
  homeLabel: "Smile Care Dental – home",
  openMenu: "Open menu",
  closeMenu: "Close menu",
} as const;

// ---------- 2. Hero ----------
export const hero = {
  eyebrow: "Dental clinic in Gulberg III, Lahore",
  title: "Healthy smiles, gentle care.",
  subtitle:
    "Checkups, fillings, root canals, whitening and braces from experienced dentists who explain every step before they begin.",
  ratingText: "4.9 / 5 rating from 5,000+ patients",
  image: {
    src: "/assets/hero-dentist.jpg",
    width: 1920,
    height: 1280,
    alt: "Dentist gently examining a patient at Smile Care Dental",
  },
} as const;

// ---------- 3. Trust stats ----------
export type Stat = { value: string; label: string; icon: LucideIcon };

export const trust = {
  title: "Trusted by thousands of families in Lahore",
  subtitle:
    "A calm, clean clinic where every treatment is explained clearly and priced upfront.",
  stats: [
    { value: "10+", label: "Years of experience", icon: Award },
    { value: "5,000+", label: "Patients treated", icon: Users },
    { value: "4.9 / 5", label: "Patient rating", icon: Star },
  ] satisfies Stat[],
  image: {
    src: "/assets/clinic-team.jpg",
    width: 5760,
    height: 3840,
    alt: "Smile Care Dental team treating a patient in a modern treatment room",
  },
} as const;

// ---------- 4. Services + 6. Prices (same list, so prices never drift) ----------
export type Service = {
  name: string;
  description: string;
  price: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    name: "Dental checkup & consultation",
    description: "A full exam of your teeth and gums with a clear treatment plan.",
    price: "PKR 1,500",
    icon: ClipboardCheck,
  },
  {
    name: "Scaling & polishing",
    description: "Removes plaque and stains to keep your gums healthy.",
    price: "PKR 4,000",
    icon: ToothbrushSparkles,
  },
  {
    name: "Tooth filling",
    description: "Repairs cavities with tooth-coloured fillings that blend in.",
    price: "PKR 3,500 – 6,000",
    icon: ShieldPlus,
  },
  {
    name: "Root canal treatment",
    description: "Saves an infected tooth and relieves pain, under local anaesthesia.",
    price: "PKR 15,000 – 25,000",
    icon: Syringe,
  },
  {
    name: "Tooth extraction",
    description: "Gentle removal of damaged or wisdom teeth, with aftercare advice.",
    price: "PKR 3,000 – 8,000",
    icon: Bandage,
  },
  {
    name: "Teeth whitening",
    description: "Brightens your smile by several shades in a single visit.",
    price: "PKR 20,000",
    icon: Sparkles,
  },
  {
    name: "Braces",
    description: "Straightens teeth and corrects your bite, planned by our orthodontist.",
    price: "From PKR 80,000",
    icon: Smile,
  },
];

export const servicesSection = {
  eyebrow: "Services",
  title: "Complete dental care under one roof",
  subtitle: "From routine checkups to braces, all treatments are done in-house by our own dentists.",
  image: {
    src: "/assets/services-consultation.jpg",
    width: 4480,
    height: 6720,
    alt: "Dentist explaining treatment to a patient using a dental model",
  },
} as const;

// ---------- 5. Doctors ----------
export const doctorsSection = {
  eyebrow: "Our doctors",
  title: "Meet your dentists",
  subtitle: "Qualified, experienced and known for their gentle approach.",
  doctors: [
    {
      name: "Dr. Ayesha Khan",
      credentials: "BDS, FCPS (Orthodontics)",
      role: "Orthodontist",
      focus: "Braces & aligners",
      image: {
        src: "/assets/doctor-ayesha.jpg",
        width: 3897,
        height: 5845,
        alt: "Portrait of Dr. Ayesha Khan, orthodontist",
      },
    },
    {
      name: "Dr. Hamza Raza",
      credentials: "BDS",
      role: "General Dentist",
      focus: "Fillings, root canals & checkups",
      image: {
        src: "/assets/doctor-hamza.jpg",
        width: 4000,
        height: 6000,
        alt: "Portrait of Dr. Hamza Raza, general dentist",
      },
    },
  ],
} as const;

// ---------- 6. Prices ----------
export const pricesSection = {
  eyebrow: "Prices",
  title: "Clear prices, no surprises",
  subtitle: "All prices are in Pakistani Rupees (PKR).",
  tableCaption: "Treatment prices in PKR",
  serviceHeader: "Treatment",
  priceHeader: "Price",
  note: "Final cost depends on your treatment plan, which we confirm after your checkup.",
  image: {
    src: "/assets/treatment-closeup.jpg",
    width: 6000,
    height: 4000,
    alt: "Dentist carefully treating a patient's teeth",
  },
} as const;

// ---------- 7. Testimonials (fictional) ----------
export const testimonialsSection = {
  eyebrow: "Reviews",
  title: "What our patients say",
  subtitle: "Sample reviews for this demo website.",
  ratingLabel: "Rated 5 out of 5",
  reviews: [
    {
      name: "Sana M.",
      treatment: "Braces",
      quote:
        "Dr. Ayesha explained every step of my braces treatment. A few months in and I can already see the difference.",
    },
    {
      name: "Bilal A.",
      treatment: "Root canal treatment",
      quote:
        "I was nervous about my root canal, but Dr. Hamza made it painless. The clinic is spotless.",
    },
    {
      name: "Fatima R.",
      treatment: "Scaling & polishing",
      quote:
        "Booking on WhatsApp took a minute and the price was exactly what the website said. Friendly staff too.",
    },
  ],
  image: {
    src: "/assets/patient-consultation.jpg",
    width: 5469,
    height: 8203,
    alt: "Patient talking with a dental assistant in the clinic lounge",
  },
} as const;

// ---------- 8. Location ----------
export const locationSection = {
  eyebrow: "Visit us",
  title: "Find the clinic",
  addressLabel: "Address",
  timingsLabel: "Opening hours",
  contactLabel: "Contact",
  directionsLabel: "Get directions",
  directionsHref: "https://www.google.com/maps/search/?api=1&query=Gulberg+III+Lahore+Pakistan",
  // Keyless Google Maps embed; loaded lazily so it never slows the first paint.
  mapEmbedSrc: "https://www.google.com/maps?q=Gulberg+III,+Lahore,+Pakistan&output=embed",
  mapTitle: "Map showing Smile Care Dental Clinic in Gulberg III, Lahore",
  image: {
    src: "/assets/clinic-room.jpg",
    width: 6000,
    height: 4000,
    alt: "Bright, clean treatment room at Smile Care Dental",
  },
} as const;

// ---------- 9. Footer ----------
export const footer = {
  linksTitle: "Quick links",
  contactTitle: "Contact",
  hoursTitle: "Hours",
  copyright: `© ${new Date().getFullYear()} Smile Care Dental Clinic`,
  demoNote: "Demo project – fictional business.",
} as const;

// ---------- Chatbot (UI only) ----------
export const chatbot = {
  title: "Smile Care Assistant",
  status: "Usually replies instantly",
  greeting: "Hi! How can we help you today? Ask about treatments, prices or timings.",
  autoReply: "Thanks! Our AI assistant will be connected soon.",
  placeholder: "Type your message…",
  inputLabel: "Your message",
  sendLabel: "Send message",
  openLabel: "Open chat",
  closeLabel: "Close chat",
  typingLabel: "Assistant is typing",
} as const;

// ---------- Mobile sticky bar ----------
export const mobileBar = {
  label: "Quick contact",
} as const;
