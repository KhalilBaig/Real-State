import { properties } from "../../data/properties";
import PropertyCard from "../properties/PropertyCard";
import SectionHeading from "../common/SectionHeading";
import Button from "../common/Button";

export default function FeaturedProperties() {
  const featured = properties.filter((p) => p.featured).slice(0, 6);

  return (
    <section className="py-28 md:py-36 bg-stone">
      <div className="container-lux">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <SectionHeading
            eyebrow="Current Portfolio"
            title="A small, deliberately curated list"
            description="We represent far fewer listings than a typical brokerage — by design. Every estate below has been personally vetted by a founding partner."
          />
          <Button to="/properties" variant="outline" className="shrink-0">
            View All Properties
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
          {featured.map((property, i) => (
            <PropertyCard property={property} index={i} key={property.id} />
          ))}
        </div>
      </div>
    </section>
  );
}
