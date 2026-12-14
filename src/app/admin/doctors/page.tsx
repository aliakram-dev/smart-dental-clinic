import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Eye, EyeOff, Pencil, Plus } from "lucide-react";
import { setDoctorActive } from "@/app/actions/content";
import SavedBanner from "@/components/admin/SavedBanner";
import { adminCard, adminSmallButton } from "@/components/admin/styles";
import { buttonPrimary } from "@/components/ui";
import { requireStaff } from "@/lib/staff";
import { getSupabaseServer } from "@/lib/supabase-server";

export const metadata: Metadata = { title: "Doctors" };

export default async function DoctorsAdminPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  await requireStaff();
  const { saved } = await searchParams;
  const { data: doctors, error } = await getSupabaseServer()
    .from("doctors")
    .select("id, name, qualification, specialty, pmdc_number, photo_url, is_active, sort_order")
    .order("sort_order")
    .order("name");

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-4xl text-ink">Doctors</h1>
          <p className="mt-2 text-base text-muted">Dentists shown on the website and offered in the booking form.</p>
        </div>
        <Link href="/admin/doctors/new" className={buttonPrimary}>
          <Plus className="size-5" aria-hidden />
          Add doctor
        </Link>
      </div>
      <SavedBanner name={saved} />
      {error && (
        <p role="alert" className="mt-6 rounded-2xl bg-red-50 p-4 text-base text-red-800">
          Could not load doctors. Please refresh the page.
        </p>
      )}

      <ul className="mt-6 grid gap-3">
        {(doctors ?? []).map((d) => (
          <li key={d.id} className={`${adminCard} flex flex-col gap-4 sm:flex-row sm:items-center ${d.is_active ? "" : "opacity-70"}`}>
            <div className="relative size-20 shrink-0 overflow-hidden rounded-full bg-sand">
              <Image src={d.photo_url ?? "/assets/clinic-team.jpg"} alt="" fill sizes="80px" className="object-cover object-top" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-serif text-2xl text-ink">{d.name}</h2>
                {!d.is_active && <span className="rounded-full bg-ink/5 px-3 py-0.5 text-sm font-semibold text-muted">Hidden</span>}
              </div>
              <p className="mt-1 text-base text-ink">
                {d.specialty} <span className="text-muted">· {d.qualification}</span>
              </p>
              {d.pmdc_number && <p className="mt-1 text-sm text-muted tabular-nums">PMDC {d.pmdc_number}</p>}
            </div>
            <div className="flex shrink-0 gap-2">
              <Link href={`/admin/doctors/${d.id}`} className={adminSmallButton} aria-label={`Edit ${d.name}`}>
                <Pencil className="size-4" aria-hidden />
                Edit
              </Link>
              <form action={setDoctorActive}>
                <input type="hidden" name="id" value={d.id} />
                <input type="hidden" name="active" value={String(!d.is_active)} />
                <button type="submit" className={adminSmallButton} aria-label={`${d.is_active ? "Hide" : "Show"} ${d.name}`}>
                  {d.is_active ? <EyeOff className="size-4" aria-hidden /> : <Eye className="size-4" aria-hidden />}
                  {d.is_active ? "Hide" : "Show"}
                </button>
              </form>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-muted">
        Hidden doctors stay in the system so past bookings keep their doctor&apos;s name.
      </p>
    </>
  );
}
