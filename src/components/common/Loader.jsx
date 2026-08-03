export default function Loader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-stone">
      <div className="flex flex-col items-center gap-4">
        <svg width="28" height="28" viewBox="0 0 30 30" className="animate-spin" style={{ animationDuration: "1.4s" }}>
          <path d="M15 2 L28 15 L15 28 L2 15 Z" stroke="#A9814F" strokeWidth="1.4" fill="none" />
        </svg>
        <p className="font-mono text-[10px] uppercase tracking-widest2 text-charcoal/40">
          Loading
        </p>
      </div>
    </div>
  );
}
