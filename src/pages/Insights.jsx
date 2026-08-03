import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiArrowUpRight } from "react-icons/hi2";
import { insights } from "../data/content";
import PageHeader from "../components/common/PageHeader";
import LuxImage from "../components/common/LuxImage";
import Button from "../components/common/Button";

export default function Insights() {
  const [lead, ...rest] = insights;

  return (
    <>
      <PageHeader
        eyebrow="From The Desk Of Our Partners"
        title="Market insights"
        description="Occasional, opinionated notes on the segments of the market we know best — written by the partners who close in them."
      />

      <section className="py-20">
        <div className="container-lux">
          <Link to={`/insights/${lead.slug}`} className="group grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-20 pb-20 border-b border-line">
            <div className="overflow-hidden aspect-[16/11] order-2 lg:order-1">
              <LuxImage
                src={lead.image}
                alt={lead.title}
                className="h-full w-full"
                imgClassName="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.05]"
              />
            </div>
            <div className="order-1 lg:order-2">
              <p className="eyebrow mb-4">{lead.category} &middot; {lead.readTime} &middot; {lead.date}</p>
              <h2 className="font-display text-[clamp(1.8rem,3.4vw,2.6rem)] leading-[1.1] text-ink group-hover:text-brass-dark transition-colors">
                {lead.title}
              </h2>
              <p className="mt-5 text-charcoal/65 leading-relaxed max-w-lg">{lead.excerpt}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-[13px] uppercase tracking-wide border-b border-ink/30 pb-1 group-hover:border-brass transition-colors">
                Read the note <HiArrowUpRight />
              </span>
            </div>
          </Link>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
            {rest.map((post, i) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
              >
                <Link to={`/insights/${post.slug}`} className="group grid grid-cols-[140px_1fr] sm:grid-cols-[200px_1fr] gap-6 items-start">
                  <div className="overflow-hidden aspect-[4/3]">
                    <LuxImage
                      src={post.image}
                      alt={post.title}
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.05]"
                    />
                  </div>
                  <div>
                    <p className="eyebrow mb-3 text-[10px]">{post.category} &middot; {post.readTime}</p>
                    <h3 className="font-display text-lg leading-snug text-ink group-hover:text-brass-dark transition-colors">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm text-charcoal/60 leading-relaxed hidden sm:block">
                      {post.excerpt}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-ink text-stone-100">
        <div className="container-lux flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="max-w-xl text-center lg:text-left">
            <p className="eyebrow mb-4">Live Reference</p>
            <h2 className="font-display text-[clamp(1.7rem,3vw,2.4rem)] leading-tight">
              Prefer the numbers on their own? Explore our market data dashboard.
            </h2>
            <p className="mt-4 text-stone-100/60 text-sm leading-relaxed">
              Median pricing trends, inventory mix, and days-on-market by
              region — the same data our partners use in client briefings.
            </p>
          </div>
          <Button to="/market-data" variant="light" className="shrink-0">View Market Data</Button>
        </div>
      </section>
    </>
  );
}
