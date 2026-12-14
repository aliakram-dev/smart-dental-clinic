"use client";

import { startTransition, useActionState, type FormEvent } from "react";
import type { FormState } from "@/app/actions/staff";

/**
 * Runs a save action without React's automatic form reset, so typed text stays in place
 * when the server sends back an error. On success the action redirects to the list.
 */
export function useSaveForm(save: (prev: FormState, data: FormData) => Promise<FormState>) {
  const [state, action, pending] = useActionState<FormState, FormData>(save, null);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(() => action(data));
    window.scrollTo({ top: 0, behavior: "smooth" }); // the result message shows at the top
  };
  return { state, pending, onSubmit };
}
