import type { Metadata } from "next";
import BackLink from "@/components/admin/BackLink";
import ServiceForm from "@/components/admin/ServiceForm";
import { requireStaff } from "@/lib/staff";

export const metadata: Metadata = { title: "Add service" };

export default async function NewServicePage() {
  await requireStaff();
  return (
    <div className="max-w-3xl">
      <BackLink href="/admin/services" label="All services" />
      <h1 className="mt-4 mb-6 font-serif text-4xl text-ink">Add a service</h1>
      <ServiceForm />
    </div>
  );
}
