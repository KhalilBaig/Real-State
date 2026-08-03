import { motion } from "framer-motion";
import SectionHeading from "../common/SectionHeading";

const steps = [
  {
    n: "01",
    title: "Private Consultation",
    body: "A founding partner meets with you directly — never a junior associate — to understand price, timeline, and the degree of discretion required.",
  },
  {
    n: "02",
    title: "Curated Matching",
    body: "Your brief is checked against our off-market inventory and our network of qualified buyers or sellers before anything is scheduled.",
  },
  {
    n: "03",
    title: "Confidential Showing",
    body: "Showings are arranged individually, under NDA where requested, with no public listing, open house, or lockbox involved.",
  },
  {
    n: "04",
    title: "Closing & Beyond",
    body: "We coordinate counsel, inspection, and financing end-to-end, and remain the point of contact well after keys change hands.",
  },
];

export default function Process() {
  return (
    <section className="py-28 md:py-36 bg-ink text-stone-100">
      <div className="container-lux">
        <SectionHeading
          eyebrow="How It Works"
          title="Four steps. No open houses."
          description="A private sale looks different from a retail one — this is the order of operations we follow on every engagement."
          light
        />

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-14">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="flex gap-6 border-t border-stone-100/15 pt-6"
            >
              <span className="font-mono text-brass-light text-sm pt-1">{s.n}</span>
              <div>
                <h3 className="font-display text-xl">{s.title}</h3>
                <p className="mt-3 text-sm text-stone-100/60 leading-relaxed max-w-md">
                  {s.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
