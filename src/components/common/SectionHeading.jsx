import { motion } from "framer-motion";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-xl"}
    >
      {eyebrow && (
        <p className={`eyebrow mb-4 ${light ? "text-brass-light" : ""}`}>{eyebrow}</p>
      )}
      <h2
        className={`font-display text-balance text-[clamp(1.9rem,3.4vw,3.1rem)] leading-[1.08] ${
          light ? "text-stone-100" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-[15px] leading-relaxed ${
            light ? "text-stone-100/70" : "text-charcoal/70"
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
