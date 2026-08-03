import { motion } from "framer-motion";
import { HiOutlinePhone, HiOutlineEnvelope } from "react-icons/hi2";
import LuxImage from "../common/LuxImage";

export default function AgentCard({ agent, index = 0, compact = false }) {
  if (compact) {
    return (
      <div className="border border-line bg-stone-100 p-6">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 overflow-hidden shrink-0">
            <LuxImage
              src={agent.photo}
              alt={agent.name}
              className="h-full w-full"
              imgClassName="h-full w-full object-cover"
            />
          </div>
          <div>
            <p className="font-display text-lg text-ink leading-tight">{agent.name}</p>
            <p className="text-xs text-charcoal/55 mt-1">{agent.title}</p>
          </div>
        </div>
        <div className="mt-5 pt-5 border-t border-line space-y-2 text-sm">
          <a href={`tel:${agent.phone}`} className="flex items-center gap-2 text-charcoal/70 hover:text-brass-dark transition-colors">
            <HiOutlinePhone className="text-brass" /> {agent.phone}
          </a>
          <a href={`mailto:${agent.email}`} className="flex items-center gap-2 text-charcoal/70 hover:text-brass-dark transition-colors">
            <HiOutlineEnvelope className="text-brass" /> {agent.email}
          </a>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="group"
    >
      <div className="overflow-hidden aspect-[4/5]">
        <LuxImage
          src={agent.photo}
          alt={agent.name}
          className="h-full w-full"
          imgClassName="h-full w-full object-cover grayscale-[20%] transition-transform duration-[1200ms] group-hover:scale-[1.05]"
        />
      </div>
      <div className="pt-5">
        <p className="font-display text-xl text-ink">{agent.name}</p>
        <p className="text-xs eyebrow mt-1">{agent.title}</p>
        <p className="text-sm text-charcoal/60 mt-3">{agent.region}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          {agent.specialties.map((s) => (
            <span key={s} className="text-[10px] font-mono uppercase tracking-wide border border-line px-2 py-1 text-charcoal/60">
              {s}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
