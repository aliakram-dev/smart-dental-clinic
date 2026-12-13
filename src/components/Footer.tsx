import Image from "next/image";
import Link from "next/link";
import { clinic, footer, navLinks, routes } from "@/data/clinic";
import { container } from "./ui";

const linkClass = "inline-flex min-h-11 items-center text-base text-ink transition-colors hover:text-primary";

export default function Footer() {
  return (
    <footer className="border-t border-teal-100 bg-soft">
      <div className={`${container} grid gap-10 py-12 md:grid-cols-3 md:py-16`}>
        <div>
          <Image
            src={clinic.logo.full.src}
            width={clinic.logo.full.width}
            height={clinic.logo.full.height}
            alt={clinic.logo.full.alt}
            sizes="200px"
            className="h-14 w-auto"
          />
          <p className="mt-4 max-w-xs text-base text-muted">{clinic.tagline}</p>
        </div>

        <nav aria-labelledby="footer-links-title">
          <h2 id="footer-links-title" className="text-sm font-semibold uppercase tracking-wider text-primary">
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
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">{footer.contactTitle}</h2>
          <ul className="mt-3">
            <li>
              <a href={clinic.phone.href} className={linkClass}>
                {clinic.phone.display}
              </a>
            </li>
            <li>
              <a href={clinic.email.href} className={`${linkClass} break-all`}>
                {clinic.email.display}
              </a>
            </li>
            <li className="py-2 text-base text-muted">{clinic.address}</li>
          </ul>

          <h2 className="mt-4 text-sm font-semibold uppercase tracking-wider text-primary">{footer.hoursTitle}</h2>
          <ul className="mt-2 space-y-1 text-base text-muted">
            {clinic.timings.map((t) => (
              <li key={t.days}>
                {t.days}: {t.hours}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-teal-100">
        <div
          className={`${container} flex flex-col gap-1 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between`}
        >
          <p>{footer.copyright}</p>
          <p className="font-semibold text-ink">{footer.demoNote}</p>
        </div>
      </div>
    </footer>
  );
}
