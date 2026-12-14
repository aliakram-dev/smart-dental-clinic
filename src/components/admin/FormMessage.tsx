import { AlertCircle, CheckCircle2 } from "lucide-react";

/** Success or error line shown at the top of an admin form after saving. */
export default function FormMessage({ state }: { state: { ok?: string; error?: string } | null }) {
  if (state?.error)
    return (
      <div role="alert" className="mb-5 flex items-start gap-3 rounded-2xl bg-red-50 p-4 text-base text-red-800">
        <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden />
        {state.error}
      </div>
    );
  if (state?.ok)
    return (
      <div role="status" className="mb-5 flex items-start gap-3 rounded-2xl bg-primary/10 p-4 text-base text-ink">
        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
        {state.ok}
      </div>
    );
  return null;
}
