import Image from "next/image";
import { MessageCircle, Phone, TriangleAlert } from "lucide-react";
import { cta, emergency } from "@/data/clinic";
import { getContact } from "@/lib/site-data";
import Reveal from "./Reveal";
import { buttonOnDark, buttonOutlineOnDark, container, sectionHeading } from "./ui";

/** Dark ink card for urgent cases: the phone number is the main action (tel: link). */
export default async function EmergencyBanner({ className = "" }: { className?: string }) {
  const contact = await getContact();
  return (
    <section aria-labelledby="emergency-title" className={className}>
      <Reveal className={container}>
        <div className="on-dark grid overflow-hidden rounded-[2rem] bg-ink text-ivory md:grid-cols-12">
          {/* Photo on the left from md up; hidden on phones so the call button is reached sooner. */}
          <div className="relative hidden md:col-span-5 md:block">
            <Image
              src={emergency.image.src}
              alt={emergency.image.alt}
              fill
              sizes="(min-width: 1280px) 520px, 40vw"
              className="object-cover object-[50%_70%]"
            />
          </div>

          <div className="px-5 py-10 sm:px-6 md:col-span-7 md:px-12 md:py-14 lg:px-14">
            <p className="flex items-center gap-2 text-sm font-semibold text-accent">
              <TriangleAlert className="size-4" aria-hidden />
              {emergency.eyebrow}
            </p>
            <h2 id="emergency-title" className={`mt-4 ${sectionHeading} text-ivory`}>
              {emergency.title}
            </h2>
            <p className="mt-4 max-w-lg text-base text-ivory/80 md:text-lg">{contact.emergencyText}</p>

            <h3 className="mt-6 text-sm font-semibold text-ivory/70">{emergency.signsLabel}</h3>
            <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
              {emergency.signs.map((sign) => (
                <li key={sign} className="flex items-start gap-3 text-base text-ivory/90">
                  <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                  {sign}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 lg:flex-row">
              <a href={contact.phone.href} className={buttonOnDark}>
                <Phone className="size-5" aria-hidden />
                {/* The number never splits; on very narrow screens the line may break before it. */}
                <span className="text-center">
                  {emergency.callLabel}{" "}
                  <span className="whitespace-nowrap">{contact.phone.display}</span>
                </span>
              </a>
              <a href={contact.whatsapp.href} target="_blank" rel="noopener noreferrer" className={buttonOutlineOnDark}>
                <MessageCircle className="size-5" aria-hidden />
                {cta.whatsapp}
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
