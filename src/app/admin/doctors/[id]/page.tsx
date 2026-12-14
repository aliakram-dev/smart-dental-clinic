import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BackLink from "@/components/admin/BackLink";
import DoctorForm from "@/components/admin/DoctorForm";
import { requireStaff } from "@/lib/staff";
import { getSupabaseServer } from "@/lib/supabase-server";

export const metadata: Metadata = { title: "Edit doctor" };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const stringList = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);

export default async function EditDoctorPage({ params }: { params: Promise<{ id: string }> }) {
  await requireStaff();
  const { id } = await params;
  if (!UUID.test(id)) notFound();
  const { data: d } = await getSupabaseServer()
    .from("doctors")
    .select("id, slug, name, qualification, specialty, pmdc_number, focus, bio, treats, sort_order, is_active, photo_url, photo_alt")
    .eq("id", id)
    .maybeSingle();
  if (!d) notFound();

  return (
    <div className="max-w-3xl">
      <BackLink href="/admin/doctors" label="All doctors" />
      <h1 className="mt-4 font-serif text-4xl text-ink">{d.name}</h1>
      <p className="mt-1 mb-6 text-sm text-muted">Web name: {d.slug}</p>
      <DoctorForm
        doctor={{
          ...d,
          pmdc_number: d.pmdc_number ?? "",
          focus: d.focus ?? "",
          bio: d.bio ?? "",
          treats: stringList(d.treats),
          photo_alt: d.photo_alt ?? "",
        }}
      />
    </div>
  );
}
