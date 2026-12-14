"use client";

import { useActionState, useRef } from "react";
import { UserPlus } from "lucide-react";
import { addStaff, type FormState } from "@/app/actions/staff";
import FormMessage from "@/components/admin/FormMessage";
import { adminCard, adminField, adminHint, adminLabel } from "@/components/admin/styles";
import { buttonPrimary } from "@/components/ui";

export default function AddStaffForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, action, pending] = useActionState<FormState, FormData>(async (prev, data) => {
    const result = await addStaff(prev, data);
    if (result?.ok) formRef.current?.reset(); // clear the form after a successful add
    return result;
  }, null);

  return (
    <form ref={formRef} action={action} className={adminCard} aria-labelledby="add-staff-title">
      <h2 id="add-staff-title" className="font-serif text-2xl text-ink">
        Add a staff member
      </h2>
      <div className="mt-5">
        <FormMessage state={state} />
      </div>

      <label htmlFor="staff-name" className={adminLabel}>
        Name
      </label>
      <input id="staff-name" name="name" type="text" maxLength={100} autoComplete="off" className={adminField} />

      <label htmlFor="staff-email" className={`${adminLabel} mt-5`}>
        Email <span className="text-red-700">*</span>
      </label>
      <input id="staff-email" name="email" type="email" required autoComplete="off" className={adminField} />

      <label htmlFor="staff-password" className={`${adminLabel} mt-5`}>
        Password <span className="text-red-700">*</span>
      </label>
      <input
        id="staff-password"
        name="password"
        type="password"
        required
        minLength={8}
        maxLength={72}
        autoComplete="new-password"
        aria-describedby="staff-password-hint"
        className={adminField}
      />
      <p id="staff-password-hint" className={adminHint}>
        At least 8 characters. Give it to them in person or by phone.
      </p>

      <button type="submit" disabled={pending} className={`${buttonPrimary} mt-6 w-full disabled:cursor-wait disabled:opacity-80`}>
        <UserPlus className="size-5" aria-hidden />
        {pending ? "Adding…" : "Add staff member"}
      </button>
    </form>
  );
}
