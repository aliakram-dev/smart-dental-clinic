import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LogOut } from "lucide-react";
import { signOut } from "@/app/actions/admin";
import AdminNav from "@/components/admin/AdminNav";
import { container } from "@/components/ui";
import { clinic } from "@/data/clinic";
import { getStaff } from "@/lib/staff";

export const metadata: Metadata = {
  title: "Staff",
  robots: { index: false, follow: false }, // keep the admin out of search results
};

/** Staff area shell: logo, who is signed in and a sign-out button. No public menu, chat or call bar. */
export default async function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const staff = await getStaff();
  return (
    <div className="min-h-dvh bg-ivory">
      <header className="border-b border-ink/10 bg-white">
        <div className={`${container} flex min-h-16 items-center justify-between gap-4`}>
          <Link href="/admin" className="flex min-h-11 items-center gap-3 rounded-lg">
            <Image src={clinic.logo.icon.src} width={36} height={36} alt="" className="size-9" />
            <span className="font-serif text-xl text-ink">Staff</span>
          </Link>
          {staff && (
            <div className="flex items-center gap-3">
              <span className="hidden text-sm text-muted sm:inline">{staff.name ?? staff.email}</span>
              <form action={signOut}>
                <button
                  type="submit"
                  className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-semibold text-ink transition-colors hover:bg-ink/5"
                >
                  <LogOut className="size-4" aria-hidden />
                  Sign out
                </button>
              </form>
            </div>
          )}
        </div>
        {staff && (
          <div className={container}>
            <AdminNav />
          </div>
        )}
      </header>
      <main id="main" className={`${container} py-8 md:py-12`}>
        {children}
      </main>
    </div>
  );
}
