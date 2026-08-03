import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiArrowUpRight } from "react-icons/hi2";
import { insights } from "../../data/content";
import SectionHeading from "../common/SectionHeading";
import LuxImage from "../common/LuxImage";

export default function InsightsPreview() {
  return (
    <section className="py-28 md:py-36 bg-stone">
      <div className="container-lux">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <SectionHeading
            eyebrow="From The Desk Of Our Partners"
            title="Market insights"
            description="Occasional, opinionated notes on the segments of the market we know best."
          />
          <Link
            to="/insights"
            className="hidden md:flex items-center gap-2 text-[13px] uppercase tracking-wide border-b border-ink/30 pb-1 hover:border-brass transition-colors shrink-0"
          >
            All Insights <HiArrowUpRight />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {insights.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <Link to={`/insights/${post.slug}`} className="group block">
                <div className="overflow-hidden aspect-[4/3]">
                  <LuxImage
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.06]"
                  />
                </div>
                <p className="eyebrow mt-5">{post.category} &middot; {post.readTime}</p>
                <h3 className="font-display text-xl mt-2 text-ink leading-snug group-hover:text-brass-dark transition-colors">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm text-charcoal/60 leading-relaxed">
                  {post.excerpt}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
