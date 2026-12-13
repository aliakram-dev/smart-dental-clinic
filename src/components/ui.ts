// Shared Tailwind class strings so buttons and containers look identical everywhere.

export const container = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";

export const sectionPadding = "py-16 md:py-24";

const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 text-base font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer";

export const buttonPrimary = `${buttonBase} bg-primary text-white shadow-sm hover:bg-primary-dark`;

export const buttonSecondary = `${buttonBase} border-2 border-primary bg-white text-primary hover:bg-soft`;
