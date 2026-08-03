import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { HiOutlineMagnifyingGlass, HiOutlineArrowLongDown } from "react-icons/hi2";
import { properties, propertyCities, propertyTypes } from "../../data/properties";
import { formatPrice } from "../../utils/format";
import TicketFrame from "../common/TicketFrame";

const heroSlides = properties.filter((p) => p.featured).slice(0, 4);

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const navigate = useNavigate();
  const [city, setCity] = useState("");
  const [type, setType] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setRevealed(true), 150);
    const interval = setInterval(
      () => setIndex((i) => (i + 1) % heroSlides.length),
      6000
    );
    return () => {
      clearTimeout(t);
      clearInterval(interval);
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (city) params.set("city", city);
    if (type) params.set("type", type);
    navigate(`/properties?${params.toString()}`);
  };

  const active = heroSlides[index];

  return (
    <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-ink">
      {/* Rotating background imagery */}
      <AnimatePresence mode="sync">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src={active.coverImage}
            alt={active.title}
            className="h-full w-full object-cover"
          />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-ink/40" />

      {/* Curtain reveal on load */}
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: revealed ? "-100%" : 0 }}
        transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-y-0 left-0 w-1/2 bg-ink z-30"
      />
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: revealed ? "100%" : 0 }}
        transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-y-0 right-0 w-1/2 bg-ink z-30"
      />

      <div className="relative z-20 h-full container-lux flex flex-col justify-between pt-32 pb-14">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 16 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="eyebrow text-brass-light mb-6"
          >
            Est. 2011 &middot; Private Brokerage
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 28 }}
            transition={{ delay: 1.05, duration: 0.8 }}
            className="font-display text-stone-100 text-balance text-[clamp(2.4rem,5.4vw,4.6rem)] leading-[1.05]"
          >
            Extraordinary property.<br />
            <span className="italic text-brass-light">Uncommon</span> discretion.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 20 }}
            transition={{ delay: 1.2, duration: 0.7 }}
            className="mt-6 text-stone-100/75 text-[15px] max-w-lg leading-relaxed"
          >
            Sterling &amp; Rowe represents a small number of exceptional
            estates each year — matched privately with qualified buyers
            long before they reach the open market.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 30 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8"
        >
          {/* Quick search */}
          <form
            onSubmit={handleSearch}
            className="bg-stone-100/95 backdrop-blur rounded-sm p-2 flex flex-col sm:flex-row gap-2 w-full max-w-2xl shadow-ticket"
          >
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="flex-1 bg-transparent text-ink text-sm px-4 py-3 focus:outline-none"
            >
              <option value="">Any market</option>
              {propertyCities.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <div className="hidden sm:block w-px bg-ink/10" />
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="flex-1 bg-transparent text-ink text-sm px-4 py-3 focus:outline-none"
            >
              <option value="">Any property type</option>
              {propertyTypes.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-ink text-stone-100 px-6 py-3 text-[13px] uppercase tracking-wide hover:bg-brass hover:text-ink transition-colors duration-300"
            >
              <HiOutlineMagnifyingGlass /> Search
            </button>
          </form>

          {/* Signature ticket: active listing spec */}
          <TicketFrame className="bg-ink/60 backdrop-blur-md px-6 py-5 w-full lg:w-auto lg:min-w-[280px]">
            <p className="font-mono text-[10px] tracking-widest2 uppercase text-brass-light">
              Currently Showing
            </p>
            <p className="font-display text-stone-100 text-lg mt-2">
              {active.title}
            </p>
            <p className="text-stone-100/60 text-xs mt-1">
              {active.city}, {active.state}
            </p>
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-stone-100/15 font-mono text-xs text-stone-100/80">
              <span>{formatPrice(active.price)}</span>
              <span>{active.beds} bd</span>
              <span>{active.baths} ba</span>
              <span>{active.sqft.toLocaleString()} sf</span>
            </div>
          </TicketFrame>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 text-stone-100/50 hidden md:block"
      >
        <HiOutlineArrowLongDown size={20} />
      </motion.div>
    </section>
  );
}
