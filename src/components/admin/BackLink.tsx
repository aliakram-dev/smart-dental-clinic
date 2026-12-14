import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="inline-flex min-h-11 items-center gap-2 text-base font-semibold text-primary hover:text-ink">
      <ArrowLeft className="size-4" aria-hidden />
      {label}
    </Link>
  );
}
