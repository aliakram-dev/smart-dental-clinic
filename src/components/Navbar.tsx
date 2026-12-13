"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { clinic, cta, navbar, navLinks } from "@/data/clinic";
import { buttonPrimary, container } from "./ui";

export default function Navbar() {
  const [open, setOpen] = useState(false);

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
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <nav className={`${container} flex h-16 items-center justify-between md:h-20`} aria-label="Main">
        <a href="#top" aria-label={navbar.homeLabel} className="flex shrink-0 items-center">
          <Image
            src={clinic.logo.full.src}
            width={clinic.logo.full.width}
            height={clinic.logo.full.height}
            alt={clinic.logo.full.alt}
            loading="eager" // logo is always visible in the header
            sizes="180px"
            className="h-12 w-auto md:h-14"
          />
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex lg:gap-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-[15px] font-medium text-ink transition-colors duration-200 hover:bg-soft hover:text-primary"
            >
              {link.label}
            </a>
          ))}
          {/* Wrapper controls visibility: buttonPrimary's inline-flex would override a "hidden" on the link itself. */}
          <div className="ml-2 hidden lg:block">
            <a
              href={clinic.whatsapp.bookingHref}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonPrimary}
            >
              {cta.book}
            </a>
          </div>
        </div>

        {/* Mobile hamburger (44px+ touch target) */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? navbar.closeMenu : navbar.openMenu}
          className="inline-flex size-12 cursor-pointer items-center justify-center rounded-xl text-ink transition-colors hover:bg-soft md:hidden"
        >
          {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
        </button>
      </nav>

      {/* Mobile menu panel */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-slate-100 bg-white shadow-lg md:hidden"
      >
        <ul className={`${container} flex flex-col gap-1 py-3`}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center rounded-xl px-3 text-base font-medium text-ink hover:bg-soft hover:text-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href={clinic.whatsapp.bookingHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className={`${buttonPrimary} w-full`}
            >
              {cta.book}
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
