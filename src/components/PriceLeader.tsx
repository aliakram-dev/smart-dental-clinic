/** Dotted leader line between a label and a price, like a printed clinic price card. Decorative only. */
export default function PriceLeader({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`min-w-6 flex-1 -translate-y-1 border-b-2 border-dotted border-ink/20 ${className}`} />;
}
