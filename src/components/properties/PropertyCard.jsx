import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { PiBed, PiBathtub, PiRulerLight } from "react-icons/pi";
import LuxImage from "../common/LuxImage";
import { formatPrice } from "../../utils/format";

const statusTone = {
  "For Sale": "bg-ink text-stone-100",
  "New Listing": "bg-brass text-ink",
  "Sale Pending": "bg-stone-100/90 text-ink",
  "Open House": "bg-pine text-stone-100",
};

export default function PropertyCard({ property, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <Link to={`/properties/${property.slug}`} className="block">
        <div className="relative overflow-hidden aspect-[4/5]">
          <LuxImage
            src={property.coverImage}
            alt={property.title}
            className="absolute inset-0"
            imgClassName="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.08]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/0 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />

          <span
            className={`absolute top-4 left-4 text-[10px] font-mono uppercase tracking-widest px-3 py-1.5 ${statusTone[property.status] || "bg-ink text-stone-100"}`}
          >
            {property.status}
          </span>

          <span className="absolute top-4 right-4 font-mono text-[11px] tracking-widest uppercase text-stone-100/80 bg-ink/40 backdrop-blur px-2 py-1">
            {property.type}
          </span>

          <div className="absolute bottom-0 inset-x-0 p-5 translate-y-1 group-hover:translate-y-0 transition-transform duration-500">
            <p className="font-display text-stone-100 text-xl leading-tight">
              {property.title}
            </p>
            <p className="text-stone-100/70 text-xs mt-1">
              {property.city}, {property.state}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4">
          <p className="font-display text-lg text-ink">{formatPrice(property.price)}</p>
          <div className="flex items-center gap-3 text-charcoal/60 font-mono text-xs">
            <span className="flex items-center gap-1"><PiBed /> {property.beds}</span>
            <span className="flex items-center gap-1"><PiBathtub /> {property.baths}</span>
            <span className="flex items-center gap-1"><PiRulerLight /> {(property.sqft / 1000).toFixed(1)}k</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
