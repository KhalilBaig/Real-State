import { motion } from "framer-motion";
import Button from "../components/common/Button";

export default function NotFound() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center bg-ink text-stone-100 pt-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-center px-6"
      >
        <p className="font-mono text-brass-light tracking-widest2 text-sm mb-6">ERROR 404</p>
        <h1 className="font-display text-[clamp(2.4rem,6vw,4.5rem)] leading-none">
          This listing has been withdrawn.
        </h1>
        <p className="mt-6 text-stone-100/60 max-w-md mx-auto leading-relaxed">
          The page you're looking for doesn't exist, or the property is no
          longer available. Let's get you back to the current portfolio.
        </p>
        <div className="mt-10 flex justify-center">
          <Button to="/properties" variant="light">Browse Current Listings</Button>
        </div>
      </motion.div>
    </section>
  );
}
