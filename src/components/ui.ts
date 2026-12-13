// Shared Tailwind class strings so buttons and containers look identical everywhere.

export const container = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";

export const sectionPadding = "py-16 md:py-24";

const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 text-base font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer";

export const buttonPrimary = `${buttonBase} bg-primary text-white shadow-sm hover:bg-primary-dark`;

export const buttonSecondary = `${buttonBase} border-2 border-primary bg-white text-primary hover:bg-soft`;

// For use on the solid teal CTA banner.
export const buttonOnDark = `${buttonBase} bg-white text-primary shadow-sm hover:bg-soft`;

export const buttonOutlineOnDark = `${buttonBase} border-2 border-white text-white hover:bg-primary-dark`;

// Shared form field styles (booking form).
export const fieldBase =
  "block min-h-12 w-full rounded-xl border bg-white px-4 py-3 text-base text-ink placeholder:text-muted transition-colors duration-150 focus:border-primary focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0";
