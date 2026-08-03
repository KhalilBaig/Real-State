import { agents } from "../data/agents";
import AgentCard from "../components/agents/AgentCard";
import PageHeader from "../components/common/PageHeader";
import Button from "../components/common/Button";

export default function Agents() {
  return (
    <>
      <PageHeader
        eyebrow="Our Partners"
        title="Four brokers. No call centers."
        description="Every listing at Sterling & Rowe is handled personally by one of our senior partners, from first consultation through closing — never handed off to a junior associate."
      />

      <section className="py-20 md:py-28">
        <div className="container-lux">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {agents.map((agent, i) => (
              <AgentCard agent={agent} index={i} key={agent.id} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-ink text-stone-100">
        <div className="container-lux max-w-2xl">
          <p className="eyebrow mb-5">Why So Few Brokers</p>
          <p className="text-stone-100/70 leading-relaxed">
            We deliberately keep the roster small. Each partner carries a
            limited number of active engagements at any time, which is the
            only way we know to guarantee the kind of attention a nine or
            ten-figure transaction deserves.
          </p>
          <div className="mt-10">
            <Button to="/contact" variant="light">Speak With A Partner</Button>
          </div>
        </div>
      </section>
    </>
  );
}
