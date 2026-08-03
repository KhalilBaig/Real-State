import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { properties } from "../data/properties";
import PropertyCard from "../components/properties/PropertyCard";
import PropertyFilters, { priceBands } from "../components/properties/PropertyFilters";
import PageHeader from "../components/common/PageHeader";

export default function Properties() {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    query: "",
    city: searchParams.get("city") || "",
    type: searchParams.get("type") || "",
    priceIndex: 0,
    beds: 0,
  });
  const [sort, setSort] = useState("featured");

  useEffect(() => {
    const city = searchParams.get("city");
    const type = searchParams.get("type");
    if (city || type) {
      setFilters((f) => ({ ...f, city: city || "", type: type || "" }));
    }
  }, [searchParams]);

  const filtered = useMemo(() => {
    const band = priceBands[filters.priceIndex];
    let list = properties.filter((p) => {
      const matchesQuery =
        !filters.query ||
        [p.title, p.city, p.address, p.type]
          .join(" ")
          .toLowerCase()
          .includes(filters.query.toLowerCase());
      const matchesCity = !filters.city || p.city === filters.city;
      const matchesType = !filters.type || p.type === filters.type;
      const matchesPrice = p.price >= band.min && p.price <= band.max;
      const matchesBeds = p.beds >= filters.beds;
      return matchesQuery && matchesCity && matchesType && matchesPrice && matchesBeds;
    });

    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "newest") list = [...list].sort((a, b) => b.yearBuilt - a.yearBuilt);
    if (sort === "featured") list = [...list].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));

    return list;
  }, [filters, sort]);

  return (
    <>
      <PageHeader
        eyebrow="The Portfolio"
        title="Every estate we currently represent"
        description="Filter by market, type, or price band. Off-market listings are shared privately with qualified buyers on request — contact a partner directly."
      />

      <section className="py-20">
        <div className="container-lux grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-14">
          <PropertyFilters filters={filters} setFilters={setFilters} resultCount={filtered.length} />

          <div>
            <div className="flex items-center justify-between mb-10 pb-6 border-b border-line">
              <p className="text-sm text-charcoal/60 font-mono">
                Showing {filtered.length} of {properties.length}
              </p>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="bg-transparent text-sm font-mono focus:outline-none border-b border-line pb-1"
              >
                <option value="featured">Featured</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="newest">Newest Construction</option>
              </select>
            </div>

            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-14">
                {filtered.map((property, i) => (
                  <PropertyCard property={property} index={i} key={property.id} />
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-24 text-center border border-dashed border-line"
              >
                <p className="font-display text-2xl text-ink mb-3">No estates match those filters</p>
                <p className="text-sm text-charcoal/60">
                  Try widening your price range, or contact a partner — many of our
                  best listings never appear here at all.
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
