import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getStaff } from "@/lib/staff";
import LoginForm from "./LoginForm";

export const metadata: Metadata = { title: "Staff login" };

export default async function LoginPage() {
  if (await getStaff()) redirect("/admin"); // already signed in
  return (
    <div className="mx-auto max-w-md py-8 md:py-16">
      <h1 className="font-serif text-4xl text-ink">Staff login</h1>
      <p className="mt-2 text-base text-muted">Sign in to see and manage booking requests and call-backs.</p>
      <LoginForm />
    </div>
  );
}
