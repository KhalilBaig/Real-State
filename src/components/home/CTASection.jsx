import { motion } from "framer-motion";
import Button from "../common/Button";
import LuxImage from "../common/LuxImage";

export default function CTASection() {
  return (
    <section className="relative py-28 md:py-36 overflow-hidden bg-ink">
      <div className="absolute inset-0 opacity-25">
        <LuxImage
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1800&q=70&auto=format&fit=crop"
          alt=""
          className="h-full w-full"
          imgClassName="h-full w-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/90 to-ink/70" />

      <div className="relative container-lux text-center max-w-2xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="eyebrow mb-6"
        >
          Considering A Private Sale?
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-stone-100 text-balance text-[clamp(2rem,4vw,3.2rem)] leading-[1.1]"
        >
          Let's talk before your property goes anywhere near the open market.
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 flex justify-center"
        >
          <Button to="/contact" variant="light">Request a Private Consultation</Button>
        </motion.div>
      </div>
    </section>
  );
}
