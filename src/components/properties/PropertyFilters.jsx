import { HiOutlineMagnifyingGlass } from "react-icons/hi2";
import { propertyCities, propertyTypes } from "../../data/properties";

const priceBands = [
  { label: "Any price", min: 0, max: Infinity },
  { label: "Under $8M", min: 0, max: 8000000 },
  { label: "$8M – $15M", min: 8000000, max: 15000000 },
  { label: "$15M – $25M", min: 15000000, max: 25000000 },
  { label: "$25M+", min: 25000000, max: Infinity },
];

export default function PropertyFilters({ filters, setFilters, resultCount }) {
  const update = (key, value) => setFilters((f) => ({ ...f, [key]: value }));

  return (
    <aside className="lg:sticky lg:top-28 h-max space-y-8">
      <div>
        <label className="eyebrow block mb-3">Search</label>
        <div className="relative">
          <HiOutlineMagnifyingGlass className="absolute left-0 top-1/2 -translate-y-1/2 text-ink/40" />
          <input
            type="text"
            value={filters.query}
            onChange={(e) => update("query", e.target.value)}
            placeholder="Address, city, estate name..."
            className="w-full bg-transparent border-b border-line pl-6 pb-3 text-sm focus:outline-none focus:border-brass transition-colors"
          />
        </div>
      </div>

      <div>
        <label className="eyebrow block mb-3">Market</label>
        <select
          value={filters.city}
          onChange={(e) => update("city", e.target.value)}
          className="w-full bg-stone-100 border border-line px-4 py-3 text-sm focus:outline-none focus:border-brass"
        >
          <option value="">All markets</option>
          {propertyCities.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="eyebrow block mb-3">Property Type</label>
        <select
          value={filters.type}
          onChange={(e) => update("type", e.target.value)}
          className="w-full bg-stone-100 border border-line px-4 py-3 text-sm focus:outline-none focus:border-brass"
        >
          <option value="">All types</option>
          {propertyTypes.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="eyebrow block mb-3">Price Range</label>
        <select
          value={filters.priceIndex}
          onChange={(e) => update("priceIndex", Number(e.target.value))}
          className="w-full bg-stone-100 border border-line px-4 py-3 text-sm focus:outline-none focus:border-brass"
        >
          {priceBands.map((p, i) => (
            <option key={p.label} value={i}>{p.label}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="eyebrow block mb-3">Minimum Bedrooms</label>
        <div className="flex gap-2">
          {[0, 3, 4, 5, 6].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => update("beds", n)}
              className={`h-10 w-10 text-xs font-mono border transition-colors ${
                filters.beds === n
                  ? "bg-ink text-stone-100 border-ink"
                  : "border-line text-charcoal/60 hover:border-ink/40"
              }`}
            >
              {n === 0 ? "Any" : `${n}+`}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-2 border-t border-line">
        <p className="text-xs text-charcoal/50 font-mono pt-6">
          {resultCount} {resultCount === 1 ? "estate" : "estates"} match your criteria
        </p>
      </div>
    </aside>
  );
}

export { priceBands };
