/**
 * Single source of truth for all clinic content.
 * Every string shown on the site lives here, so components stay presentation-only.
 * Business details come from brand.md (DEMO – fictional business).
 */
// ---------- Core business info ----------
const phoneDigits = "923000000000"; // international format, no "+" (used by tel: and wa.me)

export const clinic = {
  name: "Smile Care Dental Clinic",
  shortName: "Smile Care Dental",
  tagline: "Healthy smiles, gentle care.",
  address: "Gulberg III, Lahore, Pakistan",
  // Public address, used for SEO (sitemap, robots, canonical links, schema). Read on the server only.
  // SITE_URL wins; on Vercel the production address is filled in automatically; otherwise a placeholder.
  siteUrl: (
    process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
    "https://smilecaredental.demo"
  ).replace(/\/$/, ""),
  // Demo "Review us on Google" link: a Maps search, since the clinic is fictional.
  reviewHref: "https://www.google.com/maps/search/?api=1&query=Smile+Care+Dental+Clinic+Gulberg+III+Lahore",
  phone: {
    display: "+92 300 0000000",
    href: `tel:+${phoneDigits}`,
  },
  whatsapp: {
    display: "+92 300 0000000",
    href: `https://wa.me/${phoneDigits}`,
    // Builds a wa.me link with a pre-filled message (used by the booking form's success screen).
    withMessage: (text: string) => `https://wa.me/${phoneDigits}?text=${encodeURIComponent(text)}`,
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
  book: "Book appointment",
  chat: "Chat with us",
  call: "Call Now",
  whatsapp: "WhatsApp",
} as const;

// ---------- Routes ----------
export const routes = {
  home: "/",
  services: "/services",
  doctors: "/doctors",
  prices: "/prices",
  book: "/book",
  faq: "/faq",
  contact: "/contact",
  privacy: "/privacy",
} as const;

// ---------- Navbar ----------
export const navLinks = [
  { label: "Home", href: routes.home },
  { label: "Services", href: routes.services },
  { label: "Doctors", href: routes.doctors },
  { label: "Prices", href: routes.prices },
  { label: "FAQ", href: routes.faq },
  { label: "Contact", href: routes.contact },
] as const;

export const navbar = {
  homeLabel: "Smile Care Dental – home",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  mainLabel: "Main",
  breadcrumbLabel: "Breadcrumb",
} as const;

// ---------- Page titles (browser tab + search results) and inner-page headers ----------
export const pages = {
  home: {
    title: `${clinic.name} | ${clinic.tagline}`,
    description: `Dental clinic in ${clinic.address}. Checkups, fillings, root canals, whitening and braces. Demo project – fictional business.`,
  },
  services: {
    title: "Dental Services",
    description: "Checkups, scaling, fillings, root canals, extractions, whitening and braces at Smile Care Dental, Gulberg III, Lahore.",
    eyebrow: "Services",
    heading: "Dental treatments we offer",
    intro: "Every treatment starts with a clear explanation and an upfront price. Here is what each one involves.",
  },
  doctors: {
    title: "Our Doctors",
    description: "Meet Dr. Ayesha Khan (Orthodontist) and Dr. Hamza Raza (General Dentist) at Smile Care Dental, Lahore.",
    eyebrow: "Our doctors",
    heading: "The dentists who will look after you",
    intro: "Two qualified dentists, one shared approach: explain everything, rush nothing, and keep you comfortable.",
  },
  prices: {
    title: "Treatment Prices",
    description: "Clear dental treatment prices in PKR at Smile Care Dental, Gulberg III, Lahore.",
    eyebrow: "Prices",
    heading: "Clear prices, no surprises",
    intro: "All prices are in Pakistani Rupees (PKR). Your dentist confirms the final cost before any treatment starts.",
  },
  book: {
    title: "Book an Appointment",
    description: "Request a dental appointment at Smile Care Dental, Gulberg III, Lahore.",
    eyebrow: "Book appointment",
    heading: "Request your appointment",
    intro: "Fill in the form and we will confirm your time slot on WhatsApp. It takes less than a minute.",
  },
  privacy: {
    title: "Privacy Policy",
    description: "How Smile Care Dental uses the name and phone number you send through the booking form or chat, and how to have them deleted.",
    eyebrow: "Privacy",
    heading: "How we use your details",
    intro: "We only ask for what we need to arrange your visit, and we never sell it or use it for marketing.",
  },
  faq: {
    title: "Frequently Asked Questions",
    description: "Answers about booking, opening hours, prices, payment and dental emergencies at Smile Care Dental, Gulberg III, Lahore.",
    eyebrow: "FAQ",
    heading: "Questions patients ask",
    intro: "Short answers about booking, prices, payment and what to expect. If your question is not here, ask us on WhatsApp.",
  },
  contact: {
    title: "Contact & Location",
    description: "Address, opening hours, phone and WhatsApp for Smile Care Dental, Gulberg III, Lahore.",
    eyebrow: "Contact",
    heading: "Visit or contact the clinic",
    intro: "We are open Monday to Saturday. Call, message us on WhatsApp, or drop by the clinic in Gulberg III.",
  },
} as const;

// ---------- 2. Hero ----------
export const hero = {
  eyebrow: "Dental clinic in Gulberg III, Lahore",
  title: "Healthy smiles, gentle care.",
  subtitle:
    "Checkups, fillings, root canals, whitening and braces from experienced dentists who explain every step before they begin.",
  rating: "4.9 / 5",
  ratingNote: "from 5,000+ patients",
  ratingLabel: "Rated 4.9 out of 5 by more than 5,000 patients",
  image: {
    src: "/assets/clinic-room.jpg",
    width: 6000,
    height: 4000,
    alt: "Bright, calm treatment room at Smile Care Dental",
  },
} as const;

// ---------- 3. Trust stats ----------
export type Stat = { value: string; label: string };

export const trust = {
  eyebrow: "About the clinic",
  title: "10 years of gentle dentistry in Gulberg",
  subtitle:
    "A calm, clean clinic where every treatment is explained clearly and priced upfront.",
  stats: [
    { value: "10+", label: "Years of experience" },
    { value: "5,000+", label: "Patients treated" },
    { value: "4.9 / 5", label: "Patient rating" },
  ] satisfies Stat[],
  image: {
    src: "/assets/hero-dentist.jpg",
    width: 1920,
    height: 1280,
    alt: "Dentist gently examining a patient at Smile Care Dental",
  },
} as const;

// ---------- 4. Services + 6. Prices (same list, so prices never drift) ----------
export type Service = {
  slug: string; // used for /book?service=<slug>
  name: string;
  description: string; // one line, for cards
  details: string; // longer text, for the Services page
  expect: string[]; // "What to expect" bullet points
  price: string;
  image: { src: string; width: number; height: number; alt: string }; // photo from public/assets
  featured?: boolean; // shown in the Home page preview
};

export const services: Service[] = [
  {
    slug: "checkup",
    image: { src: "/assets/service-checkup.jpg", width: 1600, height: 1067, alt: "Dentist checking a smiling patient's teeth with a mouth mirror" },
    name: "Dental checkup & consultation",
    description: "A full exam of your teeth and gums with a clear treatment plan.",
    details:
      "Your dentist examines your teeth, gums and bite, checks for cavities and gum problems, and talks you through anything that needs attention. You leave with a clear plan and a written price for any treatment.",
    expect: [
      "Full examination of teeth and gums",
      "Discussion of any pain or concerns",
      "Treatment plan with prices before anything starts",
    ],
    featured: true,
    price: "PKR 1,500",
  },
  {
    slug: "scaling",
    image: { src: "/assets/service-scaling.jpg", width: 1600, height: 1067, alt: "Gloved hand holding a dental scaler used to clean teeth" },
    name: "Scaling & polishing",
    description: "Removes plaque and stains to keep your gums healthy.",
    details:
      "Hardened plaque (tartar) is removed from above and just below the gum line, then your teeth are polished to remove surface stains. Regular cleaning helps prevent gum disease and bad breath.",
    expect: [
      "Removal of tartar and plaque",
      "Polishing to lift surface stains",
      "Advice on brushing and flossing at home",
    ],
    price: "PKR 4,000",
  },
  {
    slug: "filling",
    image: { src: "/assets/service-filling.jpg", width: 1600, height: 1067, alt: "Curing light setting a tooth filling while the patient wears protective glasses" },
    name: "Tooth filling",
    description: "Repairs cavities with tooth-coloured fillings that blend in.",
    details:
      "The decayed part of the tooth is gently removed and the space is filled with tooth-coloured material, so the tooth is strong again and the filling blends in with your smile.",
    expect: [
      "Local anaesthetic so you stay comfortable",
      "Tooth-coloured filling material",
      "Usually completed in one visit",
    ],
    price: "PKR 3,500 – 6,000",
  },
  {
    slug: "root-canal",
    image: { src: "/assets/service-root-canal.jpg", width: 1600, height: 1067, alt: "Dentist showing a patient their dental X-ray on a tablet" },
    name: "Root canal treatment",
    description: "Saves an infected tooth and relieves pain, under local anaesthesia.",
    details:
      "When the nerve inside a tooth is infected, root canal treatment cleans and seals the inside of the tooth. It relieves the pain and lets you keep your natural tooth instead of losing it.",
    expect: [
      "Done under local anaesthesia",
      "Infection cleaned out and the canals sealed",
      "Usually one to two visits, depending on the tooth",
    ],
    featured: true,
    price: "PKR 15,000 – 25,000",
  },
  {
    slug: "extraction",
    image: { src: "/assets/service-extraction.jpg", width: 1600, height: 1067, alt: "Sterile dental instruments and tooth models laid out on a blue cloth" },
    name: "Tooth extraction",
    description: "Gentle removal of damaged or wisdom teeth, with aftercare advice.",
    details:
      "If a tooth is too damaged to save, or a wisdom tooth is causing problems, it can be removed gently under local anaesthesia. You get clear aftercare instructions to help you heal quickly.",
    expect: [
      "Numbing before the procedure",
      "Gentle removal of the tooth",
      "Written aftercare instructions",
    ],
    price: "PKR 3,000 – 8,000",
  },
  {
    slug: "whitening",
    image: { src: "/assets/service-whitening.jpg", width: 1600, height: 1067, alt: "Dentist matching a patient's tooth colour with a shade guide" },
    name: "Teeth whitening",
    description: "Brightens your smile by several shades in a single visit.",
    details:
      "A professional whitening treatment lightens stains from tea, coffee and age. Your dentist checks your teeth first to make sure whitening is safe for you.",
    expect: [
      "Check-up first to confirm whitening is suitable",
      "Gums protected during treatment",
      "Noticeably brighter smile in one session",
    ],
    price: "PKR 20,000",
  },
  {
    slug: "braces",
    image: { src: "/assets/service-braces.jpg", width: 1600, height: 1067, alt: "Dentist adjusting braces on a teeth model" },
    name: "Braces",
    description: "Straightens teeth and corrects your bite, planned by our orthodontist.",
    details:
      "Braces gradually move teeth into the right position to straighten your smile and correct your bite. Our orthodontist plans your treatment and adjusts your braces at regular visits.",
    expect: [
      "Assessment and treatment plan by our orthodontist",
      "Regular adjustment visits",
      "Retainer advice once treatment ends",
    ],
    featured: true,
    price: "From PKR 80,000",
  },
];

export const servicesSection = {
  eyebrow: "Services",
  title: "Complete dental care under one roof",
  subtitle: "From routine checkups to braces, all treatments are done in-house by our own dentists.",
  viewAll: "View all services",
  priceLabel: "Price",
  listLabel: "Featured treatments",
  expectTitle: "What to expect",
  bookThis: "Book this treatment",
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
  viewAll: "View doctor profiles",
  viewProfile: "View profile",
  // Photo for the Doctors page header.
  headerImage: {
    src: "/assets/clinic-team.jpg",
    width: 5760,
    height: 3840,
    alt: "Smile Care Dental team treating a patient in a modern treatment room",
  },
  treatsTitle: "Treats",
  // Pakistan Medical & Dental Council registration; numbers are demo values.
  pmdcLabel: (no: string) => `PMDC reg. no. ${no} (demo)`,
  bookWith: (name: string) => `Book with ${name}`,
  doctors: [
    {
      slug: "ayesha-khan",
      name: "Dr. Ayesha Khan",
      credentials: "BDS, FCPS (Orthodontics)",
      pmdc: "12345-D",
      role: "Orthodontist",
      focus: "Braces & aligners",
      bio: "Dr. Ayesha Khan is our orthodontist. She plans and manages braces and aligner treatment, and takes time at every visit to show you how your teeth are moving and what comes next.",
      treats: ["Braces", "Aligners", "Bite correction"],
      image: {
        src: "/assets/doctor-ayesha.jpg",
        width: 3897,
        height: 5845,
        alt: "Portrait of Dr. Ayesha Khan, orthodontist",
      },
    },
    {
      slug: "hamza-raza",
      name: "Dr. Hamza Raza",
      credentials: "BDS",
      pmdc: "67890-D",
      role: "General Dentist",
      focus: "Fillings, root canals & checkups",
      bio: "Dr. Hamza Raza is our general dentist. He looks after everyday dental care, from routine checkups to fillings and root canal treatment, with a calm, gentle approach for nervous patients.",
      treats: ["Dental checkups", "Fillings", "Root canal treatment"],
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
  tableCaption: "Treatment prices in PKR",
  serviceHeader: "Treatment",
  priceHeader: "Price",
  note: "Final cost depends on your treatment plan, which we confirm after your checkup.",
  payment: {
    title: "Ways to pay",
    methods: [
      { icon: "cash", label: "Cash", detail: "PKR only" },
      { icon: "card", label: "Debit and credit cards", detail: "Visa and Mastercard" },
      { icon: "wallet", label: "JazzCash and Easypaisa", detail: "Pay from your phone at the front desk" },
      { icon: "bank", label: "Bank transfer", detail: "Details shared on WhatsApp" },
    ],
    instalments: "Braces can be paid in monthly instalments, agreed with your dentist before treatment starts.",
    demoNote: "Demo payment details for this sample website.",
  },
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
} as const;

// ---------- 8. Location ----------
export const locationSection = {
  label: "Clinic location and contact details",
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

// ---------- Emergency banner ----------
export const emergency = {
  eyebrow: "Dental emergency",
  title: "Severe toothache or a broken tooth?",
  text: "Call us straight away. During opening hours we keep time free to see emergencies the same day.",
  signsLabel: "Call us for",
  signs: ["Severe or sudden toothache", "A broken or knocked-out tooth", "Swelling in the face or gums", "Bleeding that will not stop"],
  callLabel: "Call",
  image: {
    src: "/assets/emergency-toothache.jpg",
    width: 1600,
    height: 2400,
    alt: "Woman holding her cheek with a toothache in a dental clinic",
  },
} as const;

// ---------- FAQ ----------
export const faqSection = {
  eyebrow: "FAQ",
  title: "Questions patients ask",
  subtitle: "Short answers to what people ask us most. Anything else, just ask on WhatsApp.",
  viewAll: "See all questions",
  // Number of questions shown on the Home page preview.
  previewCount: 4,
  stillTitle: "Still have a question?",
  stillText: "Message us on WhatsApp or call the clinic. We reply during opening hours.",
  items: [
    {
      q: "Do I need to book an appointment?",
      a: "Booking ahead is best. Send a request with the booking form or on WhatsApp and we will confirm your time slot.",
    },
    {
      q: "What are your opening hours?",
      a: "Monday to Saturday, 10:00 AM to 9:00 PM. The clinic is closed on Sundays.",
    },
    {
      q: "How much does a checkup cost?",
      a: "A dental checkup and consultation costs PKR 1,500. Your dentist explains any treatment you need and its price before anything starts.",
    },
    {
      q: "Which payment methods do you accept?",
      a: "Cash, debit and credit cards, JazzCash, Easypaisa and bank transfer. Braces can be paid in monthly instalments. (Demo payment details.)",
    },
    {
      q: "Is root canal treatment painful?",
      a: "It is done under local anaesthetic, so most patients feel pressure rather than pain. Tell your dentist if you feel nervous and they will take it slowly.",
    },
    {
      q: "What should I do in a dental emergency?",
      a: "Call the clinic right away. During opening hours we keep time free to see emergencies the same day.",
    },
    {
      q: "Where is the clinic?",
      a: "We are in Gulberg III, Lahore. The Contact page has the map and a link for directions.",
    },
  ],
} as const;

// ---------- 9. Footer ----------
export const footer = {
  reviewLabel: "Review us on Google",
  linksTitle: "Quick links",
  contactTitle: "Contact",
  hoursTitle: "Hours",
  bookLabel: "Book appointment",
  copyright: `© ${new Date().getFullYear()} Smile Care Dental Clinic`,
  demoNote: "Demo project – fictional business.",
  privacyLabel: "Privacy policy",
} as const;

// ---------- Privacy policy (/privacy) ----------
export const privacy = {
  updated: "Last updated 14 December 2026",
  demoNote: "This is a demo website for a fictional clinic, but the policy describes what the site really does with the details you send.",
  sections: [
    {
      title: "What we collect",
      points: [
        "Booking form: your name, phone number, the treatment and doctor you choose, your preferred date and time, and any notes.",
        "Chat: your questions are answered automatically and are not stored. If you type a phone number, we save it together with the messages you sent so far, so our team can call you back.",
        "To stop spam, we keep a scrambled code made from your internet address (never the address itself) for up to one day.",
        "We don't use advertising or tracking cookies, and we don't run analytics on this site.",
      ],
    },
    {
      title: "Why we use it",
      points: [
        "Only to contact you about your appointment or call-back request, usually on WhatsApp or by phone.",
        "We never sell your details, share them with advertisers or send you marketing messages.",
      ],
    },
    {
      title: "Where it is kept",
      points: [
        "Requests are stored in a secure database run by Supabase. Only clinic staff can see them, after signing in.",
        "When a request arrives, the front desk gets an email alert with its details, sent through Resend.",
      ],
    },
    {
      title: "How long we keep it",
      points: [
        "Only as long as we need it to arrange your visit. You can ask us to delete your details at any time.",
      ],
    },
    {
      title: "Your choices",
      points: [
        "Call, WhatsApp or email us to see, correct or delete the details we hold about you. We will do it within 7 days.",
      ],
    },
  ],
} as const;

// ---------- Chatbot (answers from the FAQs, prices and hours in the database) ----------
export const chatbot = {
  title: "Smile Care Assistant",
  status: "Usually replies instantly",
  greeting: "Hi, how can we help today? Ask about treatments, prices or timings",
  error: "Sorry, I could not answer just now. Please try again, or call or WhatsApp us.",
  tooMany: "You are sending messages very quickly. Please wait a few minutes, or call or WhatsApp us.",
  fallbackEmpty: "Please type a question.",
  placeholder: "Type your message…",
  inputLabel: "Your message",
  sendLabel: "Send message",
  openLabel: "Open chat",
  closeLabel: "Close chat",
  typingLabel: "Assistant is typing",
  // Lead capture: asked once, after the first question the bot can't answer. A message containing a phone number is saved as a lead.
  askPhone: "Would you like a call back? Type your phone number and our team will contact you during opening hours.",
  leadSaved: (phone: string) => `Thanks, we have saved ${phone}. Our team will call you during opening hours. (Demo clinic: nobody will actually call.)`,
  leadError: "Sorry, we could not save your number. Please call us or send a WhatsApp message instead.",
} as const;

// ---------- Mobile sticky bar ----------
export const mobileBar = {
  label: "Quick contact",
} as const;

// ---------- Call-to-action banner (bottom of most pages) ----------
export const ctaBanner = {
  eyebrow: "Book a visit",
  title: "Ready for a healthier smile?",
  text: "Book a checkup for PKR 1,500. We will confirm your time on WhatsApp.",
  image: {
    src: "/assets/patient-consultation.jpg",
    width: 5469,
    height: 8203,
    alt: "Patient talking with a dental assistant in the clinic lounge",
  },
} as const;

// ---------- Booking form (UI only – nothing is sent or stored) ----------
export const bookingForm = {
  formTitle: "Your details",
  requiredNote: "Fields marked * are required.",
  demoNote: "Demo website: your request is saved to the clinic's demo database, but this clinic is fictional, so nobody will contact you.",
  privacyLink: "How we use your details",
  sendError: "Sorry, we could not send your request. Please try again, or call or WhatsApp the clinic.",
  fields: {
    name: { label: "Full name", placeholder: "e.g. Sara Ahmed", autoComplete: "name" },
    phone: { label: "Phone / WhatsApp number", placeholder: "03XX XXXXXXX", autoComplete: "tel", hint: "We will confirm your slot on this number." },
    service: { label: "Treatment", placeholder: "Choose a treatment" },
    doctor: { label: "Preferred doctor", noPreference: "No preference" },
    date: { label: "Preferred date", hint: "Monday to Saturday. We are closed on Sundays." },
    time: { label: "Preferred time" },
    notes: { label: "Anything we should know?", placeholder: "Optional: pain, sensitivity, previous treatment…" },
  },
  timeSlots: ["Morning (10 AM – 1 PM)", "Afternoon (1 PM – 5 PM)", "Evening (5 PM – 9 PM)"],
  errors: {
    name: "Please enter your name.",
    phone: "Please enter a valid mobile number, like 0300 1234567 (11 digits).",
    service: "Please choose a treatment.",
    date: "Please choose a date.",
    datePast: "Please choose today or a later date.",
    dateSunday: "We are closed on Sundays. Please choose Monday to Saturday.",
    time: "Please choose a time.",
    summary: "Please fix the highlighted fields.",
  },
  submit: "Request appointment",
  submitting: "Sending request…",
  success: {
    title: "Request sent",
    text: "Thank you. Your request has been sent to the clinic. We will confirm your time slot on WhatsApp during opening hours.",
    summaryTitle: "Your request",
    whatsapp: "Also send on WhatsApp",
    again: "Make another request",
  },
  // Message pre-filled into WhatsApp from the form values.
  whatsappMessage: (d: { name: string; phone: string; service: string; doctor: string; date: string; time: string; notes: string }) =>
    [
      "Hi, I'd like to book an appointment at Smile Care Dental.",
      `Name: ${d.name}`,
      `Phone: ${d.phone}`,
      `Treatment: ${d.service}`,
      `Doctor: ${d.doctor}`,
      `Date: ${d.date}`,
      `Time: ${d.time}`,
      d.notes ? `Notes: ${d.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n"),
  aside: {
    title: "What happens next",
    steps: [
      "Send your request using this form.",
      "We confirm your time slot on WhatsApp.",
      "Visit the clinic in Gulberg III at your chosen time.",
    ],
    preferCall: "Prefer to talk to us?",
    hoursTitle: "Opening hours",
  },
} as const;
