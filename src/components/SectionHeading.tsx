import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { sectionHeading, textLink } from "./ui";

/** Eyebrow label with the short amber rule in front: the site's signature detail. */
export function Eyebrow({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-sm font-semibold ${onDark ? "text-ivory/80" : "text-primary"}`}>
      <span aria-hidden className="h-px w-8 bg-accent" />
      {children}
    </p>
  );
}

type Props = {
  id: string; // used for aria-labelledby on the parent <section>
  eyebrow: string;
  title: string;
  subtitle?: string;
  onDark?: boolean;
  // Optional "View all" style link, shown at the right of the heading from md: up.
  action?: { href: string; label: string };
};

/** Shared eyebrow + serif heading + subtitle, left-aligned, with an optional link on the right. */
export default function SectionHeading({ id, eyebrow, title, subtitle, onDark = false, action }: Props) {
  return (
    <div className="md:flex md:items-end md:justify-between md:gap-10">
      <div className="max-w-2xl">
        <Eyebrow onDark={onDark}>{eyebrow}</Eyebrow>
        <h2 id={id} className={`mt-4 ${sectionHeading} ${onDark ? "text-ivory" : "text-ink"}`}>
          {title}
        </h2>
        {subtitle && (
          <p className={`mt-4 text-base md:text-lg ${onDark ? "text-ivory/75" : "text-muted"}`}>{subtitle}</p>
        )}
      </div>
      {action && (
        <Link href={action.href} className={`${textLink} hidden shrink-0 md:inline-flex`}>
          {action.label}
          <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
        </Link>
      )}
    </div>
  );
}
