// Free, rule-based chat answers (no AI): matches a question to the clinic's own data.
// Pure functions on plain data, so the matching can be tested without a server or database.

import type { SiteContact, SiteDoctor, SiteFaq, SiteService } from "./site-data";

export type ChatLink = { href: string; label: string };
export type ChatAnswer = { text: string; link?: ChatLink; matched: boolean };
export type ChatData = { faqs: SiteFaq[]; services: SiteService[]; doctors: SiteDoctor[]; contact: SiteContact };

// Words people use for each treatment, by service slug. Several words per treatment so
// "cleaning", "RCT" or "remove a tooth" still find the right service.
const SERVICE_WORDS: Record<string, string[]> = {
  checkup: ["checkup", "check up", "check-up", "consultation", "consult", "examination", "exam", "visit fee"],
  scaling: ["scaling", "cleaning", "clean", "polishing", "polish", "tartar", "plaque"],
  filling: ["filling", "fillings", "cavity", "cavities", "hole"],
  "root-canal": ["root canal", "rct", "root-canal", "nerve"],
  extraction: ["extraction", "extract", "pull out", "remove tooth", "remove a tooth", "removal", "wisdom"],
  whitening: ["whitening", "whiten", "bleaching", "white teeth", "yellow teeth"],
  braces: ["braces", "brace", "aligner", "aligners", "orthodontic", "crooked", "straighten"],
};

const STOP = new Set(
  "a an and are at be can do does for from have how i in is it me my of on or the to what when where which who will with you your we our".split(" "),
);

const normalise = (s: string) => s.toLowerCase().replace(/[^a-z0-9\s-]/g, " ").replace(/\s+/g, " ").trim();
// Very small stemmer: "prices" -> "price", "opening" -> "open".
const stem = (w: string) => w.replace(/(ing|es|s)$/, "") || w;
const words = (s: string) => normalise(s).split(" ").filter((w) => w.length > 1 && !STOP.has(w)).map(stem);
const has = (text: string, pattern: RegExp) => pattern.test(text);

function findService(text: string, services: SiteService[]): SiteService | undefined {
  for (const s of services) {
    // Built-in synonyms, plus the name and web name, so services added in /admin are found too.
    const list = [...(SERVICE_WORDS[s.slug] ?? []), normalise(s.name), s.slug.replace(/-/g, " ")].filter((w) => w.length > 2);
    if (list.some((w) => text.includes(w))) return s;
  }
  return undefined;
}

/** Best FAQ by shared words between the message and each question (answers count a little too). */
function bestFaq(message: string, faqs: SiteFaq[], threshold: number): SiteFaq | undefined {
  const asked = new Set(words(message));
  if (asked.size === 0) return undefined;
  let best: { faq: SiteFaq; score: number } | undefined;
  for (const faq of faqs) {
    const q = new Set(words(faq.q));
    const a = new Set(words(faq.a));
    let score = 0;
    for (const w of asked) score += q.has(w) ? 1 : a.has(w) ? 0.3 : 0;
    const normalised = score / Math.sqrt(q.size || 1); // don't favour long questions just for being long
    if (!best || normalised > best.score) best = { faq, score: normalised };
  }
  return best && best.score >= threshold ? best.faq : undefined;
}

const hoursText = (c: SiteContact) => c.timings.map((t) => `${t.days}: ${t.hours}`).join(". ");

/** Answers one chat message from the clinic's data. `matched` is false when it had to fall back. */
export function answerChat(message: string, data: ChatData): ChatAnswer {
  const { faqs, services, doctors, contact } = data;
  const text = ` ${normalise(message)} `;
  const book: ChatLink = { href: "/book", label: "Book an appointment" };

  // Greetings and thanks on their own get a short reply.
  if (has(text, /^ (hi|hello|hey|salam|assalam[a-z ]*|aoa|good (morning|afternoon|evening)) $/))
    return { matched: true, text: "Hello! Ask me about treatments, prices, opening hours, our dentists or how to book." };
  if (has(text, /\b(thanks|thank you|thank u|shukriya|jazakallah)\b/))
    return { matched: true, text: "You're welcome! Anything else I can help with?" };

  // Emergencies first: pain and swelling shouldn't get a price list.
  if (has(text, /\b(emergency|urgent|severe|swell|swelling|swollen|bleed|bleeding|broken|knocked|abscess|unbearable)\b/))
    return {
      matched: true,
      text: `${contact.emergencyText} Please call us now on ${contact.phone.display}.`,
      link: { href: contact.phone.href, label: `Call ${contact.phone.display}` },
    };

  // A question that closely matches an FAQ gets the clinic's own answer.
  const closeFaq = bestFaq(message, faqs, 1.2);
  if (closeFaq) return { matched: true, text: closeFaq.a };

  const service = findService(text, services);
  const asksPrice = has(text, /\b(price|prices|cost|costs|fee|fees|charge|charges|rate|rates|how much|kitne|kitna|pkr|rs)\b/);

  if (service && asksPrice)
    return { matched: true, text: `${service.name}: ${service.price}. Your dentist confirms the final cost before treatment starts.`, link: book };
  if (asksPrice)
    return {
      matched: true,
      text: `Here are our prices: ${services.map((s) => `${s.name} ${s.price}`).join("; ")}.`,
      link: { href: "/prices", label: "See the price list" },
    };
  if (service)
    return { matched: true, text: `${service.name}: ${service.description} Price: ${service.price}.`, link: book };


  if (has(text, /\b(where|address|location|located|direction|directions|map|reach|find you|parking)\b/))
    return { matched: true, text: `We are at ${contact.address}.`, link: { href: "/contact", label: "Map and directions" } };

  if (has(text, /\b(doctor|doctors|dentist|dentists|dr|female|lady|male|specialist|orthodontist)\b/))
    return {
      matched: true,
      text: `Our dentists: ${doctors.map((d) => `${d.name} (${d.role})`).join(" and ")}. You can choose one when you book.`,
      link: { href: "/doctors", label: "Meet the dentists" },
    };

  if (has(text, /\b(book|booking|appointment|appoint|slot|reserve|schedule)\b/))
    return { matched: true, text: "You can request a time slot online in under a minute. We confirm it on WhatsApp.", link: book };

  if (has(text, /\b(time|timing|timings|hour|hours|open|opening|close|closing|closed|sunday|today|tomorrow|when)\b/))
    return { matched: true, text: `We are open ${hoursText(contact)}.` };

  if (has(text, /\b(phone|number|call|contact|whatsapp|email)\b/))
    return {
      matched: true,
      text: `Call us on ${contact.phone.display}, WhatsApp ${contact.whatsapp.display}, or email ${contact.email.display}.`,
      link: { href: contact.whatsapp.href, label: "Message us on WhatsApp" },
    };

  const faq = bestFaq(message, faqs, 0.5);
  if (faq) return { matched: true, text: faq.a };

  return {
    matched: false,
    text: "Sorry, I don't know that one yet. I can help with prices, treatments, opening hours, our dentists, location and booking.",
  };
}
