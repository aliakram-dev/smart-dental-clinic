import type { Metadata } from "next";
import BackLink from "@/components/admin/BackLink";
import DoctorForm from "@/components/admin/DoctorForm";
import { requireStaff } from "@/lib/staff";

export const metadata: Metadata = { title: "Add doctor" };

export default async function NewDoctorPage() {
  await requireStaff();
  return (
    <div className="max-w-3xl">
      <BackLink href="/admin/doctors" label="All doctors" />
      <h1 className="mt-4 mb-6 font-serif text-4xl text-ink">Add a doctor</h1>
      <DoctorForm />
    </div>
  );
}
