const press = [
  "The Wall Street Journal",
  "Architectural Digest",
  "Robb Report",
  "Mansion Global",
  "Forbes",
  "Dwell",
];

export default function TrustBar() {
  const doubled = [...press, ...press];
  return (
    <div className="bg-stone-100 border-y border-line py-7 overflow-hidden">
      <div className="flex items-center gap-3 mb-4 container-lux">
        <span className="eyebrow">As Featured In</span>
      </div>
      <div className="relative w-full overflow-hidden">
        <div className="flex w-max animate-marquee gap-16 pr-16">
          {doubled.map((name, i) => (
            <span
              key={i}
              className="font-display italic text-xl text-ink/35 whitespace-nowrap"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
