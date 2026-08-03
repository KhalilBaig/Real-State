import useCountUp from "../../hooks/useCountUp";

const stats = [
  { target: 2.1, decimals: 1, prefix: "$", suffix: "B+", label: "Career sales volume" },
  { target: 154, decimals: 0, suffix: "", label: "Estates represented" },
  { target: 9, decimals: 0, suffix: "", label: "Markets nationwide" },
  { target: 98.6, decimals: 1, suffix: "%", label: "List-to-sale ratio" },
];

function Stat({ s }) {
  const { ref, value } = useCountUp(s.target);
  return (
    <div ref={ref} className="text-center md:text-left">
      <p className="font-display text-[clamp(2rem,4vw,3.2rem)] text-ink">
        {s.prefix}
        {value.toFixed(s.decimals)}
        {s.suffix}
      </p>
      <p className="mt-2 font-mono text-[11px] uppercase tracking-widest2 text-charcoal/50">
        {s.label}
      </p>
    </div>
  );
}

export default function StatsBand() {
  return (
    <section className="bg-stone-100 border-y border-line">
      <div className="container-lux py-16 grid grid-cols-2 md:grid-cols-4 gap-10">
        {stats.map((s) => (
          <Stat s={s} key={s.label} />
        ))}
      </div>
    </section>
  );
}
