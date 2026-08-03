import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  HiOutlineCheckCircle,
  HiOutlineCalendarDays,
  HiArrowUpRight,
} from "react-icons/hi2";
import { PiBed, PiBathtub, PiRulerLight, PiMapPinLight, PiCalendarLight } from "react-icons/pi";
import { getPropertyBySlug, properties } from "../data/properties";
import { getAgentById } from "../data/agents";
import { formatFullPrice } from "../utils/format";
import PropertyGallery from "../components/properties/PropertyGallery";
import TourRequestForm from "../components/properties/TourRequestForm";
import AgentCard from "../components/agents/AgentCard";
import PropertyCard from "../components/properties/PropertyCard";
import TicketFrame from "../components/common/TicketFrame";
import SectionHeading from "../components/common/SectionHeading";

export default function PropertyDetails() {
  const { slug } = useParams();
  const property = getPropertyBySlug(slug);

  if (!property) return <Navigate to="/properties" replace />;

  const agent = getAgentById(property.agentId);
  const related = properties
    .filter((p) => p.id !== property.id && (p.city === property.city || p.type === property.type))
    .slice(0, 3);

  return (
    <>
      <section className="bg-ink pt-28 pb-8">
        <div className="container-lux">
          <nav className="text-xs text-stone-100/50 font-mono mb-8">
            <Link to="/" className="hover:text-brass-light">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/properties" className="hover:text-brass-light">Properties</Link>
            <span className="mx-2">/</span>
            <span className="text-stone-100/75">{property.title}</span>
          </nav>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="eyebrow mb-4">{property.type} &middot; {property.status}</p>
              <h1 className="font-display text-stone-100 text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.05]">
                {property.title}
              </h1>
              <p className="mt-3 text-stone-100/60 flex items-center gap-2 text-sm">
                <PiMapPinLight /> {property.address}, {property.city}, {property.state}
              </p>
            </div>
            <p className="font-display text-stone-100 text-3xl md:text-4xl shrink-0">
              {formatFullPrice(property.price)}
            </p>
          </div>
        </div>
      </section>

      <section className="container-lux -mt-2 md:-mt-6 relative z-10 pb-4">
        <PropertyGallery images={property.gallery} title={property.title} />
      </section>

      <section className="py-16 md:py-24">
        <div className="container-lux grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-16">
          <div>
            <TicketFrame className="grid grid-cols-2 sm:grid-cols-4 gap-6 border border-line bg-stone-100 p-6 mb-14">
              {[
                { icon: PiBed, label: "Bedrooms", value: property.beds },
                { icon: PiBathtub, label: "Bathrooms", value: property.baths },
                { icon: PiRulerLight, label: "Interior", value: `${property.sqft.toLocaleString()} sf` },
                { icon: PiCalendarLight, label: "Built", value: property.yearBuilt },
              ].map((s) => (
                <div key={s.label}>
                  <s.icon className="text-brass mb-2" size={20} />
                  <p className="font-display text-xl text-ink">{s.value}</p>
                  <p className="text-[11px] font-mono uppercase tracking-wide text-charcoal/50 mt-1">{s.label}</p>
                </div>
              ))}
            </TicketFrame>

            <SectionHeading eyebrow="Overview" title="About this estate" />
            <p className="mt-6 text-charcoal/75 leading-relaxed max-w-2xl">
              {property.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-x-10 gap-y-2 text-sm text-charcoal/60 font-mono">
              <span>Lot size: {property.lot}</span>
              <span>MLS Status: {property.status}</span>
              {property.tourAvailable && <span>Virtual tour available on request</span>}
            </div>

            <div className="mt-16">
              <p className="eyebrow mb-6">Features &amp; Amenities</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                {property.features.map((f) => (
                  <div key={f} className="flex items-start gap-3">
                    <HiOutlineCheckCircle className="text-brass shrink-0 mt-0.5" />
                    <span className="text-sm text-charcoal/75">{f}</span>
                  </div>
                ))}
              </div>
            </div>

            {property.tourAvailable && (
              <motion.a
                href="#"
                onClick={(e) => e.preventDefault()}
                whileHover={{ x: 4 }}
                className="mt-14 inline-flex items-center gap-3 border border-line px-6 py-4 group hover:border-brass transition-colors"
              >
                <HiOutlineCalendarDays className="text-brass" size={20} />
                <span className="text-sm">Watch the cinematic walkthrough</span>
                <HiArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.a>
            )}
          </div>

          <div className="space-y-8">
            {agent && <AgentCard agent={agent} compact />}
            <TourRequestForm propertyTitle={property.title} />
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-20 bg-stone-100 border-t border-line">
          <div className="container-lux">
            <SectionHeading eyebrow="You May Also Consider" title="Similar estates" />
            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
              {related.map((p, i) => (
                <PropertyCard property={p} index={i} key={p.id} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
