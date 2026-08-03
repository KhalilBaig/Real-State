import Hero from "../components/home/Hero";
import TrustBar from "../components/home/TrustBar";
import FeaturedProperties from "../components/home/FeaturedProperties";
import StatsBand from "../components/home/StatsBand";
import Process from "../components/home/Process";
import Testimonials from "../components/home/Testimonials";
import InsightsPreview from "../components/home/InsightsPreview";
import CTASection from "../components/home/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <FeaturedProperties />
      <StatsBand />
      <Process />
      <Testimonials />
      <InsightsPreview />
      <CTASection />
    </>
  );
}
