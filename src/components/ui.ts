// Shared Tailwind class strings so buttons, cards and labels look identical everywhere.

export const container = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";

export const sectionPadding = "py-12 md:py-20 lg:py-24";

const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-base text-center font-semibold transition-colors duration-200 cursor-pointer";

export const buttonPrimary = `${buttonBase} bg-primary text-white hover:bg-primary-dark`;

// Hairline outline instead of a heavy 2px border.
export const buttonSecondary = `${buttonBase} border border-primary/30 bg-white text-primary hover:border-primary/60 hover:bg-soft`;

// For use on the solid teal CTA banner.
export const buttonOnDark = `${buttonBase} bg-white text-primary hover:bg-soft`;

export const buttonOutlineOnDark = `${buttonBase} border border-white/50 text-white hover:border-white hover:bg-primary-dark`;

// Quiet inline link with an arrow, used for "View all" style actions.
export const textLink =
  "inline-flex min-h-11 items-center gap-1.5 text-base font-semibold text-primary transition-colors duration-200 hover:text-primary-dark";

// Plain card: white surface with a hairline border, no shadow stack.
export const card = "rounded-2xl border border-slate-900/[0.08] bg-white";

// Small sentence-case label above headings and groups (no uppercase, no wide tracking).
export const label = "text-sm font-semibold text-primary";

// Shared form field styles (booking form).
export const fieldBase =
  "block min-h-12 w-full rounded-xl border bg-white px-4 py-3 text-base text-ink placeholder:text-muted transition-colors duration-150 focus:border-primary focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0";
