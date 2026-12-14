"use client";

import { useActionState } from "react";
import { AlertCircle, Loader2 } from "lucide-react";
import { signIn, type LoginState } from "@/app/actions/admin";
import { buttonPrimary, fieldBase } from "@/components/ui";

export default function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(signIn, null);
  return (
    <form action={action} className="mt-8 rounded-3xl border border-ink/10 bg-white p-6 md:p-8">
      {state?.error && (
        <div role="alert" className="mb-5 flex items-start gap-3 rounded-2xl bg-red-50 p-4 text-base text-red-800">
          <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden />
          {state.error}
        </div>
      )}
      <label htmlFor="email" className="block text-sm font-semibold text-ink">
        Email
      </label>
      <input id="email" name="email" type="email" autoComplete="username" required className={`${fieldBase} mt-2 border-ink/15`} />

      <label htmlFor="password" className="mt-5 block text-sm font-semibold text-ink">
        Password
      </label>
      <input
        id="password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        className={`${fieldBase} mt-2 border-ink/15`}
      />

      <button type="submit" disabled={pending} className={`${buttonPrimary} mt-6 w-full disabled:cursor-wait disabled:opacity-80`}>
        {pending && <Loader2 className="size-5 motion-safe:animate-spin" aria-hidden />}
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
