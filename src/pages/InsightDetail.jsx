import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { HiArrowLeft } from "react-icons/hi2";
import { getInsightBySlug, insights } from "../data/content";
import LuxImage from "../components/common/LuxImage";
import SectionHeading from "../components/common/SectionHeading";

export default function InsightDetail() {
  const { slug } = useParams();
  const post = getInsightBySlug(slug);

  if (!post) return <Navigate to="/insights" replace />;

  const more = insights.filter((i) => i.id !== post.id).slice(0, 2);

  return (
    <>
      <section className="bg-ink pt-32 pb-16">
        <div className="container-lux max-w-3xl">
          <Link to="/insights" className="inline-flex items-center gap-2 text-stone-100/60 hover:text-brass-light text-sm mb-10 transition-colors">
            <HiArrowLeft /> All Insights
          </Link>
          <p className="eyebrow mb-5">{post.category} &middot; {post.readTime} &middot; {post.date}</p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-display text-stone-100 text-balance text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.1]"
          >
            {post.title}
          </motion.h1>
          <p className="mt-6 text-stone-100/55 text-sm font-mono">By {post.author}, Partner</p>
        </div>
      </section>

      <div className="container-lux max-w-3xl -mt-1">
        <div className="aspect-[16/9] overflow-hidden">
          <LuxImage
            src={post.image}
            alt={post.title}
            className="h-full w-full"
            imgClassName="h-full w-full object-cover"
          />
        </div>
      </div>

      <article className="py-16 md:py-20">
        <div className="container-lux max-w-3xl">
          {post.body.map((para, i) => (
            <p
              key={i}
              className={`text-charcoal/75 leading-relaxed mb-6 ${i === 0 ? "font-display text-xl text-ink leading-relaxed" : "text-[15px]"}`}
            >
              {para}
            </p>
          ))}

          <div className="mt-14 pt-10 border-t border-line flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-ink flex items-center justify-center text-brass-light font-display text-lg">
              {post.author.split(" ").map((n) => n[0]).join("")}
            </div>
            <div>
              <p className="font-display text-ink">{post.author}</p>
              <p className="text-xs text-charcoal/50 font-mono">Partner, Sterling &amp; Rowe</p>
            </div>
          </div>
        </div>
      </article>

      <section className="py-20 bg-stone-100 border-t border-line">
        <div className="container-lux">
          <SectionHeading eyebrow="Continue Reading" title="More from our partners" />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10">
            {more.map((m) => (
              <Link to={`/insights/${m.slug}`} key={m.id} className="group grid grid-cols-[140px_1fr] gap-6 items-start">
                <div className="overflow-hidden aspect-[4/3]">
                  <LuxImage
                    src={m.image}
                    alt={m.title}
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.05]"
                  />
                </div>
                <div>
                  <p className="eyebrow mb-2 text-[10px]">{m.category}</p>
                  <h3 className="font-display text-lg leading-snug text-ink group-hover:text-brass-dark transition-colors">
                    {m.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
