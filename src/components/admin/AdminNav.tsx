"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/admin", label: "Requests" },
  { href: "/admin/services", label: "Services" },
  { href: "/admin/doctors", label: "Doctors" },
  { href: "/admin/staff", label: "Staff" },
];

/** Admin section menu; scrolls sideways on small phones instead of wrapping. */
export default function AdminNav() {
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));
  return (
    <nav aria-label="Admin" className="no-scrollbar -mb-px flex gap-1 overflow-x-auto">
      {links.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          aria-current={isActive(l.href) ? "page" : undefined}
          className={`inline-flex min-h-12 shrink-0 items-center border-b-2 px-3 text-base font-semibold transition-colors ${
            isActive(l.href) ? "border-primary text-ink" : "border-transparent text-muted hover:text-ink"
          }`}
        >
          {l.label}
        </Link>
      ))}
    </nav>
  );
}
