import { label } from "./ui";

type Props = {
  id: string; // used for aria-labelledby on the parent <section>
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
};

/** Shared eyebrow + heading + subtitle. Centered sections still read left-aligned on phones. */
export default function SectionHeading({ id, eyebrow, title, subtitle, align = "center" }: Props) {
  const alignment = align === "center" ? "md:mx-auto md:text-center" : "";
  return (
    <div className={`max-w-2xl ${alignment}`}>
      <p className={label}>{eyebrow}</p>
      <h2 id={id} className="mt-2 text-[1.75rem] leading-tight font-bold tracking-tight text-ink md:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-base text-muted md:mt-4 md:text-lg">{subtitle}</p>}
    </div>
  );
}
