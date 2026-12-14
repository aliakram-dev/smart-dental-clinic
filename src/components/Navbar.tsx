"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { clinic, cta, navbar, navLinks, routes } from "@/data/clinic";
import { buttonPrimary, container } from "./ui";

export default function Navbar({ phone }: { phone: { display: string; href: string } }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => (href === routes.home ? pathname === href : pathname.startsWith(href));

  // Close the mobile menu whenever the page changes (adjusting state during render, not in an effect).
  const [menuPath, setMenuPath] = useState(pathname);
  if (pathname !== menuPath) {
    setMenuPath(pathname);
    setOpen(false);
  }

  // Close the mobile menu with Escape, and when the screen grows to desktop size.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const desktop = window.matchMedia("(min-width: 768px)");
    const onResize = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-ivory/90 backdrop-blur-md">
      <nav className={`${container} flex h-16 items-center justify-between md:h-20`} aria-label={navbar.mainLabel}>
        <Link href={routes.home} aria-label={navbar.homeLabel} className="flex shrink-0 items-center">
          <Image
            src={clinic.logo.full.src}
            width={clinic.logo.full.width}
            height={clinic.logo.full.height}
            alt={clinic.logo.full.alt}
            loading="eager" // logo is always visible in the header
            sizes="180px"
            className="h-11 w-auto md:h-13"
          />
        </Link>

        {/* Desktop links: the active page gets an amber underline. */}
        <div className="hidden items-center gap-1 md:flex lg:gap-3">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-11 items-center px-3 text-[15px] font-medium underline-offset-[10px] transition-colors duration-200 hover:text-ink ${
                  active ? "text-ink underline decoration-accent decoration-2" : "text-ink/70"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          {/* Wrapper controls visibility: buttonPrimary's inline-flex would override a "hidden" on the link itself. */}
          <div className="ml-3 hidden lg:block">
            <Link href={routes.book} className={`${buttonPrimary} min-h-11 px-5 text-[15px]`}>
              {cta.book}
            </Link>
          </div>
        </div>

        {/* Mobile menu button (48px touch target) */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? navbar.closeMenu : navbar.openMenu}
          className="-mr-2 inline-flex size-12 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/5 md:hidden"
        >
          {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
        </button>
      </nav>

      {/* Mobile menu: large serif links, like a printed menu card. */}
      <div id="mobile-menu" hidden={!open} className="border-t border-ink/10 bg-ivory md:hidden">
        <ul className={`${container} flex flex-col py-4`}>
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <li key={link.href} className="border-b border-ink/10 last:border-b-0">
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-14 items-center justify-between font-serif text-2xl ${
                    active ? "text-primary" : "text-ink"
                  }`}
                >
                  {link.label}
                  {active && <span aria-hidden className="size-2 rounded-full bg-accent" />}
                </Link>
              </li>
            );
          })}
          <li className="mt-4 grid gap-3">
            <Link href={routes.book} onClick={() => setOpen(false)} className={`${buttonPrimary} w-full`}>
              {cta.book}
            </Link>
            <a href={phone.href} className="inline-flex min-h-11 items-center justify-center gap-2 text-base font-medium text-muted">
              <Phone className="size-4" aria-hidden />
              {phone.display}
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
