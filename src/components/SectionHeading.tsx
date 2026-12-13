import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { label, textLink } from "./ui";

type Props = {
  id: string; // used for aria-labelledby on the parent <section>
  eyebrow: string;
  title: string;
  subtitle?: string;
  // Optional "View all" style link, shown at the right of the heading from md: up.
  action?: { href: string; label: string };
};

/** Shared eyebrow + heading + subtitle, left-aligned, with an optional link on the right. */
export default function SectionHeading({ id, eyebrow, title, subtitle, action }: Props) {
  return (
    <div className="md:flex md:items-end md:justify-between md:gap-8">
      <div className="max-w-2xl">
        <p className={label}>{eyebrow}</p>
        <h2 id={id} className="mt-2 text-[1.75rem] leading-tight font-bold tracking-tight text-ink md:text-4xl">
          {title}
        </h2>
        {subtitle && <p className="mt-3 text-base text-muted md:mt-4 md:text-lg">{subtitle}</p>}
      </div>
      {action && (
        <Link href={action.href} className={`${textLink} hidden shrink-0 md:inline-flex`}>
          {action.label}
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      )}
    </div>
  );
}
