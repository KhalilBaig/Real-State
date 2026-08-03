/**
 * The signature motif of the site: a bordered "listing ticket" with
 * brass corner ticks, evoking a museum wall-label / architectural
 * spec tag. Used on the hero overlay, property cards, and the
 * property detail spec panel so the same visual language recurs
 * across the whole product.
 */
export default function TicketFrame({ children, className = "", tone = "light" }) {
  const tick = tone === "light" ? "before:border-brass after:border-brass" : "before:border-brass after:border-brass";
  return (
    <div className={`relative ${className}`}>
      <span className="pointer-events-none absolute -top-[1px] -left-[1px] h-3 w-3 border-t-2 border-l-2 border-brass" />
      <span className="pointer-events-none absolute -top-[1px] -right-[1px] h-3 w-3 border-t-2 border-r-2 border-brass" />
      <span className="pointer-events-none absolute -bottom-[1px] -left-[1px] h-3 w-3 border-b-2 border-l-2 border-brass" />
      <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] h-3 w-3 border-b-2 border-r-2 border-brass" />
      {children}
    </div>
  );
}
