import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";
import { clinic, footer, navLinks, routes } from "@/data/clinic";
import { getContact } from "@/lib/site-data";
import { container } from "./ui";

const linkClass = "inline-flex min-h-11 min-w-11 items-center text-base text-ink/80 transition-colors hover:text-primary";

export default async function Footer() {
  const contact = await getContact();
  return (
    <footer className="border-t border-ink/10 bg-sand">
      <div className={container}>
        {/* Sign-off: the tagline set large in the serif. */}
        <div className="flex flex-col gap-6 border-b border-ink/10 py-12 md:flex-row md:items-end md:justify-between md:py-16">
          <p className="max-w-xl font-serif text-4xl leading-[1.08] tracking-[-0.015em] text-ink md:text-5xl">
            {clinic.tagline}
          </p>
          <Image
            src={clinic.logo.full.src}
            width={clinic.logo.full.width}
            height={clinic.logo.full.height}
            alt={clinic.logo.full.alt}
            sizes="200px"
            className="h-14 w-auto self-start md:self-end"
          />
        </div>

        <div className="grid gap-10 py-12 sm:grid-cols-2 md:grid-cols-3">
          <nav aria-labelledby="footer-links-title">
            <h2 id="footer-links-title" className="text-sm font-semibold text-muted">
              {footer.linksTitle}
            </h2>
            <ul className="mt-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={routes.book} className={linkClass}>
                  {footer.bookLabel}
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold text-muted">{footer.contactTitle}</h2>
            <ul className="mt-3">
              <li>
                <a href={contact.phone.href} className={linkClass}>
                  {contact.phone.display}
                </a>
              </li>
              <li>
                <a href={contact.email.href} className={`${linkClass} break-all`}>
                  {contact.email.display}
                </a>
              </li>
              <li className="py-2 text-base text-ink/80">{contact.address}</li>
              <li>
                <a
                  href={clinic.reviewHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${linkClass} gap-2 font-semibold text-primary`}
                >
                  <Star className="size-4 fill-accent text-accent" aria-hidden />
                  {footer.reviewLabel}
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-muted">{footer.hoursTitle}</h2>
            <dl className="mt-4 space-y-3 text-base">
              {contact.timings.map((t) => (
                <div key={t.days}>
                  <dt className="text-ink/80">{t.days}</dt>
                  <dd className="font-semibold text-ink tabular-nums">{t.hours}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="flex flex-col gap-1 border-t border-ink/10 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            {footer.copyright}
            <span aria-hidden> · </span>
            <Link href={routes.privacy} className="inline-flex min-h-11 items-center underline underline-offset-4 transition-colors hover:text-ink">
              {footer.privacyLabel}
            </Link>
          </p>
          <p className="font-semibold text-ink">{footer.demoNote}</p>
        </div>
      </div>
    </footer>
  );
}
