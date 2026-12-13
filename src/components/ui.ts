// Shared Tailwind class strings so buttons, cards and type look identical everywhere.

export const container = "mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10";

export const sectionPadding = "py-16 md:py-24 lg:py-28";

// ---- Type ----
// Serif display for page and hero headlines.
export const displayHeading =
  "font-serif text-[2.75rem] leading-[1.04] font-normal tracking-[-0.02em] sm:text-6xl lg:text-7xl";
// Section headings.
export const sectionHeading = "font-serif text-[2.125rem] leading-[1.08] font-normal tracking-[-0.015em] md:text-5xl";
// Card and row titles.
export const cardHeading = "font-serif text-2xl leading-tight font-normal tracking-[-0.01em]";

// ---- Buttons (rounded-full, 48px tall) ----
const buttonBase =
  "inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-center text-base font-semibold transition-colors duration-200";

export const buttonPrimary = `${buttonBase} bg-ink text-ivory hover:bg-primary`;

export const buttonSecondary = `${buttonBase} border border-ink/20 text-ink hover:border-ink/40 hover:bg-ink/5`;

// For dark bands and photos.
export const buttonOnDark = `${buttonBase} bg-ivory text-ink hover:bg-white`;

export const buttonOutlineOnDark = `${buttonBase} border border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory/10`;

// Quiet inline link with an arrow, used for "View all" style actions.
export const textLink =
  "group inline-flex min-h-11 items-center gap-2 text-base font-semibold text-primary transition-colors duration-200 hover:text-ink";

// ---- Surfaces ----
// White card with a hairline: no shadow stacks.
export const card = "rounded-3xl border border-ink/10 bg-white";

// Small sentence-case label above headings and groups.
export const label = "text-sm font-semibold text-primary";

// Shared form field styles (booking form).
export const fieldBase =
  "block min-h-12 w-full rounded-2xl border bg-ivory px-4 py-3 text-base text-ink placeholder:text-muted/80 transition-colors duration-150 focus:border-primary focus:bg-white focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0";
