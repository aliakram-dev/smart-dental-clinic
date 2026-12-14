import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BackLink from "@/components/admin/BackLink";
import ServiceForm from "@/components/admin/ServiceForm";
import { requireStaff } from "@/lib/staff";
import { getSupabaseServer } from "@/lib/supabase-server";

export const metadata: Metadata = { title: "Edit service" };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const stringList = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);

export default async function EditServicePage({ params }: { params: Promise<{ id: string }> }) {
  await requireStaff();
  const { id } = await params;
  if (!UUID.test(id)) notFound();
  const { data: s } = await getSupabaseServer()
    .from("services")
    .select("id, slug, name, description, details, expect, price_min, price_max, sort_order, featured, is_active, image_url, image_alt")
    .eq("id", id)
    .maybeSingle();
  if (!s) notFound();

  return (
    <div className="max-w-3xl">
      <BackLink href="/admin/services" label="All services" />
      <h1 className="mt-4 font-serif text-4xl text-ink">{s.name}</h1>
      <p className="mt-1 mb-6 text-sm text-muted">Web name: {s.slug}</p>
      <ServiceForm
        service={{
          ...s,
          details: s.details ?? "",
          expect: stringList(s.expect),
          image_alt: s.image_alt ?? "",
        }}
      />
    </div>
  );
}
