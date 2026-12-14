import { CheckCircle2 } from "lucide-react";

/** "Saved" note after a form redirects back to its list (?saved=Name). */
export default function SavedBanner({ name }: { name?: string }) {
  if (!name) return null;
  return (
    <p role="status" className="mt-6 flex items-start gap-3 rounded-2xl bg-primary/10 p-4 text-base text-ink">
      <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
      Saved {name.slice(0, 100)}. The website shows the change straight away.
    </p>
  );
}
