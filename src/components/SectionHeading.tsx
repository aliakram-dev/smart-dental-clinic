type Props = {
  id: string; // used for aria-labelledby on the parent <section>
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
};

/** Shared eyebrow + heading + subtitle used at the top of each section. */
export default function SectionHeading({ id, eyebrow, title, subtitle, align = "center" }: Props) {
  const alignment = align === "center" ? "mx-auto text-center" : "text-left";
  return (
    <div className={`max-w-2xl ${alignment}`}>
      <p className="text-sm font-semibold uppercase tracking-wider text-primary">{eyebrow}</p>
      <h2 id={id} className="mt-2 text-3xl font-bold tracking-tight text-ink md:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-base text-muted md:text-lg">{subtitle}</p>}
    </div>
  );
}
