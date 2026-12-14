import type { Metadata } from "next";
import { UserMinus } from "lucide-react";
import { removeStaff } from "@/app/actions/staff";
import ConfirmButton from "@/components/admin/ConfirmButton";
import { adminCard, adminDangerButton } from "@/components/admin/styles";
import { requireStaff } from "@/lib/staff";
import { getSupabaseServer } from "@/lib/supabase-server";
import AddStaffForm from "./AddStaffForm";

export const metadata: Metadata = { title: "Staff" };

const addedFmt = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Karachi" });

export default async function StaffPage() {
  const me = await requireStaff();
  const { data: staff, error } = await getSupabaseServer().from("staff").select("email, name, created_at").order("created_at");

  return (
    <>
      <h1 className="font-serif text-4xl text-ink">Staff</h1>
      <p className="mt-2 max-w-prose text-base text-muted">
        People on this list can sign in here and manage requests, services and doctors.
      </p>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_380px]">
        <section aria-labelledby="staff-list-title">
          <h2 id="staff-list-title" className="sr-only">
            Current staff
          </h2>
          {error && (
            <p role="alert" className="rounded-2xl bg-red-50 p-4 text-base text-red-800">
              Could not load the staff list. Please refresh the page.
            </p>
          )}
          <ul className="grid gap-3">
            {(staff ?? []).map((s) => (
              <li key={s.email} className={`${adminCard} flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between`}>
                <div className="min-w-0">
                  <p className="font-semibold text-ink">
                    {s.name ?? s.email}
                    {s.email === me.email && <span className="ml-2 text-sm font-normal text-muted">(you)</span>}
                  </p>
                  {s.name && <p className="text-sm break-all text-muted">{s.email}</p>}
                  <p className="text-sm text-muted">Added {addedFmt(s.created_at)}</p>
                </div>
                {s.email !== me.email && (
                  <form action={removeStaff}>
                    <input type="hidden" name="email" value={s.email} />
                    <ConfirmButton
                      message={`Remove ${s.name ?? s.email}? Their login will be deleted and they will lose access straight away.`}
                      label={`Remove ${s.name ?? s.email}`}
                      className={adminDangerButton}
                    >
                      <UserMinus className="size-4" aria-hidden />
                      Remove
                    </ConfirmButton>
                  </form>
                )}
              </li>
            ))}
          </ul>
        </section>

        <AddStaffForm />
      </div>
    </>
  );
}
