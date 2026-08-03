export default function Logo({ dark = false }) {
  const color = dark ? "text-ink" : "text-stone-100";
  return (
    <div className="flex items-center gap-3 select-none">
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
        <path
          d="M15 2 L28 15 L15 28 L2 15 Z"
          stroke="#A9814F"
          strokeWidth="1.2"
        />
        <path d="M15 8 L22 15 L15 22 L8 15 Z" fill="#A9814F" />
      </svg>
      <span className={`font-display text-[1.28rem] leading-none ${color}`}>
        Sterling <span className="italic text-brass">&amp;</span> Rowe
      </span>
    </div>
  );
}
