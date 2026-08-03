import { motion } from "framer-motion";
import PageHeader from "../components/common/PageHeader";
import SectionHeading from "../components/common/SectionHeading";
import StatsBand from "../components/home/StatsBand";
import Button from "../components/common/Button";
import LuxImage from "../components/common/LuxImage";

const timeline = [
  { year: "2011", title: "Founded in Los Angeles", body: "Eleanor Voss opens Sterling & Rowe with a single listing in the Bird Streets and a rule: no more than a handful of active clients per broker." },
  { year: "2015", title: "Expansion to the Northeast", body: "Julian Ashworth joins as founding partner for Manhattan and the East End, bringing three generations of New York relationships with him." },
  { year: "2018", title: "Mountain & desert desk opens", body: "Priya Nandakumar establishes our Aspen and Scottsdale practice, pairing brokerage with architectural due diligence." },
  { year: "2021", title: "$1B in annual volume", body: "The firm crosses $1B in single-year transaction volume for the first time, entirely without a public listing feed." },
  { year: "2026", title: "154 estates, nine markets", body: "Today, four partners represent a tightly curated portfolio across nine markets nationwide." },
];

const values = [
  { title: "Discretion first", body: "Many of our sales never appear publicly. We treat the fact of a listing as confidential by default, not by request." },
  { title: "Principals only", body: "You work directly with a founding partner from the first call to the closing table — never a rotating cast of associates." },
  { title: "Fluency in the asset", body: "Vineyards, waterfront, prewar co-ops: each partner specializes deeply enough to underwrite the property, not just market it." },
];

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="The Firm"
        title="Built for clients who value results over visibility"
        description="Sterling & Rowe is a private real estate brokerage representing a small number of exceptional properties across nine U.S. markets."
      />

      <section className="py-24">
        <div className="container-lux grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="aspect-[4/3] overflow-hidden">
            <LuxImage
              src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80&auto=format&fit=crop"
              alt="Sterling & Rowe office"
              className="h-full w-full"
              imgClassName="h-full w-full object-cover"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="Our Approach"
              title="A brokerage sized to the transaction, not the market"
            />
            <p className="mt-6 text-charcoal/70 leading-relaxed">
              Most brokerages grow by adding agents. We grew by staying small
              enough that every listing still gets a founding partner's full
              attention — from the first walkthrough to the final signature.
              That discipline is the entire reason our clients come back, and
              why so many of our best sales happen before a property is ever
              made public.
            </p>
            <p className="mt-4 text-charcoal/70 leading-relaxed">
              We built our practice around four asset classes we understand
              at an operating level — waterfront estates, mountain and desert
              new construction, vineyard properties, and prewar residences —
              rather than trying to be generalists across every category.
            </p>
          </div>
        </div>
      </section>

      <StatsBand />

      <section className="py-24 md:py-32">
        <div className="container-lux">
          <SectionHeading eyebrow="Since 2011" title="How the firm was built" align="center" />
          <div className="mt-16 max-w-3xl mx-auto">
            {timeline.map((t, i) => (
              <motion.div
                key={t.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.06 }}
                className="flex gap-8 py-8 border-b border-line last:border-0"
              >
                <span className="font-display text-2xl text-brass-dark w-20 shrink-0">{t.year}</span>
                <div>
                  <h3 className="font-display text-lg text-ink">{t.title}</h3>
                  <p className="mt-2 text-sm text-charcoal/65 leading-relaxed max-w-lg">{t.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-ink text-stone-100">
        <div className="container-lux">
          <SectionHeading eyebrow="What Doesn't Change" title="Three commitments, on every engagement" light align="center" />
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10">
            {values.map((v) => (
              <div key={v.title} className="border-t border-stone-100/20 pt-6">
                <h3 className="font-display text-xl">{v.title}</h3>
                <p className="mt-3 text-sm text-stone-100/60 leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 flex justify-center">
            <Button to="/agents" variant="light">Meet The Partners</Button>
          </div>
        </div>
      </section>
    </>
  );
}
