import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Eye, EyeOff, Pencil, Plus } from "lucide-react";
import { setServiceActive } from "@/app/actions/content";
import SavedBanner from "@/components/admin/SavedBanner";
import { adminCard, adminSmallButton } from "@/components/admin/styles";
import { buttonPrimary } from "@/components/ui";
import { formatPrice } from "@/lib/site-data";
import { requireStaff } from "@/lib/staff";
import { getSupabaseServer } from "@/lib/supabase-server";

export const metadata: Metadata = { title: "Services" };

export default async function ServicesAdminPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  await requireStaff();
  const { saved } = await searchParams;
  const { data: services, error } = await getSupabaseServer()
    .from("services")
    .select("id, name, description, price_min, price_max, image_url, image_alt, is_active, featured, sort_order")
    .order("sort_order")
    .order("name");

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-4xl text-ink">Services</h1>
          <p className="mt-2 text-base text-muted">Treatments and prices shown on the website, in the booking form and in the chat.</p>
        </div>
        <Link href="/admin/services/new" className={buttonPrimary}>
          <Plus className="size-5" aria-hidden />
          Add service
        </Link>
      </div>
      <SavedBanner name={saved} />
      {error && (
        <p role="alert" className="mt-6 rounded-2xl bg-red-50 p-4 text-base text-red-800">
          Could not load services. Please refresh the page.
        </p>
      )}

      <ul className="mt-6 grid gap-3">
        {(services ?? []).map((s) => (
          <li key={s.id} className={`${adminCard} flex flex-col gap-4 sm:flex-row sm:items-center ${s.is_active ? "" : "opacity-70"}`}>
            <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-2xl bg-sand sm:w-28">
              <Image
                src={s.image_url ?? "/assets/clinic-room.jpg"}
                alt=""
                fill
                sizes="(min-width: 640px) 112px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-serif text-2xl text-ink">{s.name}</h2>
                {!s.is_active && <span className="rounded-full bg-ink/5 px-3 py-0.5 text-sm font-semibold text-muted">Hidden</span>}
                {s.featured && s.is_active && (
                  <span className="rounded-full bg-primary/10 px-3 py-0.5 text-sm font-semibold text-primary-dark">On Home page</span>
                )}
              </div>
              <p className="mt-1 text-base font-semibold text-ink tabular-nums">{formatPrice(s.price_min, s.price_max)}</p>
              <p className="mt-1 text-sm text-muted">{s.description}</p>
            </div>
            <div className="flex shrink-0 gap-2">
              <Link href={`/admin/services/${s.id}`} className={adminSmallButton} aria-label={`Edit ${s.name}`}>
                <Pencil className="size-4" aria-hidden />
                Edit
              </Link>
              <form action={setServiceActive}>
                <input type="hidden" name="id" value={s.id} />
                <input type="hidden" name="active" value={String(!s.is_active)} />
                <button type="submit" className={adminSmallButton} aria-label={`${s.is_active ? "Hide" : "Show"} ${s.name}`}>
                  {s.is_active ? <EyeOff className="size-4" aria-hidden /> : <Eye className="size-4" aria-hidden />}
                  {s.is_active ? "Hide" : "Show"}
                </button>
              </form>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-muted">
        Hidden services stay in the system so past bookings keep their treatment name.
      </p>
    </>
  );
}
