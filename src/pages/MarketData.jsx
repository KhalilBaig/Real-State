import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { motion } from "framer-motion";
import PageHeader from "../components/common/PageHeader";
import SectionHeading from "../components/common/SectionHeading";
import {
  priceHistoryData,
  inventoryByType,
  daysOnMarketByCity,
  marketStats,
} from "../data/content";

const PIE_COLORS = ["#A9814F", "#1E3A32", "#16273D", "#C9A874", "#2C4F45", "#8A6739"];

function ChartCard({ eyebrow, title, children, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      className={`bg-stone-100 border border-line p-7 md:p-9 ${className}`}
    >
      <p className="eyebrow mb-2">{eyebrow}</p>
      <h3 className="font-display text-xl text-ink mb-8">{title}</h3>
      {children}
    </motion.div>
  );
}

function CustomTooltip({ active, payload, label, unit = "" }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="bg-ink text-stone-100 px-4 py-3 text-xs font-mono shadow-ticket">
      <p className="text-brass-light mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i}>{p.name}: {p.value}{unit}</p>
      ))}
    </div>
  );
}

export default function MarketData() {
  return (
    <>
      <PageHeader
        eyebrow="Internal Reference &middot; Updated Quarterly"
        title="Market data dashboard"
        description="A working view of the segments we track most closely — the same figures our partners reference in client briefings. Figures shown are illustrative."
      />

      <section className="py-16">
        <div className="container-lux">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-20">
            {marketStats.map((s) => (
              <div key={s.label} className="border-t-2 border-brass pt-5">
                <p className="font-display text-3xl text-ink">
                  {s.prefix || ""}{s.value.toLocaleString()}{s.suffix || ""}
                </p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-widest2 text-charcoal/50">
                  {s.label}
                </p>
              </div>
            ))}
          </div>

          <SectionHeading
            eyebrow="Firmwide"
            title="Trend lines we watch"
            description="Pricing, mix, and velocity across the nine markets Sterling & Rowe actively represents."
          />

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ChartCard eyebrow="Pricing" title="Median sale price, by year ($M)" className="lg:col-span-2">
              <ResponsiveContainer width="100%" height={320}>
                <LineChart data={priceHistoryData} margin={{ top: 5, right: 20, left: -10, bottom: 0 }}>
                  <CartesianGrid stroke="rgba(15,27,45,0.08)" vertical={false} />
                  <XAxis
                    dataKey="year"
                    tick={{ fill: "#24211D", fontSize: 12, fontFamily: "Space Mono" }}
                    axisLine={{ stroke: "rgba(15,27,45,0.15)" }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: "#24211D", fontSize: 12, fontFamily: "Space Mono" }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `$${v}M`}
                  />
                  <Tooltip content={<CustomTooltip unit="M" />} />
                  <Line
                    type="monotone"
                    dataKey="medianPrice"
                    name="Median Price"
                    stroke="#A9814F"
                    strokeWidth={2.5}
                    dot={{ fill: "#0F1B2D", r: 4, strokeWidth: 0 }}
                    activeDot={{ r: 6, fill: "#A9814F" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard eyebrow="Composition" title="Active inventory by property type">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={inventoryByType}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={65}
                    outerRadius={105}
                    paddingAngle={2}
                  >
                    {inventoryByType.map((entry, i) => (
                      <Cell key={entry.name} fill={PIE_COLORS[i % PIE_COLORS.length]} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip unit="%" />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-4">
                {inventoryByType.map((entry, i) => (
                  <div key={entry.name} className="flex items-center gap-2 text-xs text-charcoal/60">
                    <span className="h-2 w-2 shrink-0" style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }} />
                    {entry.name}
                  </div>
                ))}
              </div>
            </ChartCard>

            <ChartCard eyebrow="Velocity" title="Median days on market, by city">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={daysOnMarketByCity} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid stroke="rgba(15,27,45,0.08)" vertical={false} />
                  <XAxis
                    dataKey="city"
                    tick={{ fill: "#24211D", fontSize: 11, fontFamily: "Space Mono" }}
                    axisLine={{ stroke: "rgba(15,27,45,0.15)" }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: "#24211D", fontSize: 12, fontFamily: "Space Mono" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip content={<CustomTooltip unit=" days" />} />
                  <Bar dataKey="days" name="Days on Market" fill="#1E3A32" radius={[3, 3, 0, 0]} maxBarSize={44} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>

          <p className="mt-10 text-xs text-charcoal/40 font-mono max-w-2xl">
            Figures shown are illustrative sample data for demonstration
            purposes and do not represent live MLS or transaction records.
          </p>
        </div>
      </section>
    </>
  );
}
