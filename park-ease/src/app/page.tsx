import Hero from "@components/landing/Hero";
import HowItWorks from "@components/landing/HowItWorks";
import Benefits from "@components/landing/Benefits";
import PricingTeaser from "@components/landing/PricingTeaser";
import Testimonials from "@components/landing/Testimonials";
import FAQ from "@components/landing/FAQ";
import DemoMapSection from "@components/landing/DemoMapSection";

export default function LandingPage() {
  return (
    <div>
      <Hero />
      <HowItWorks />
      <Benefits />
      <PricingTeaser />
      <Testimonials />
      <DemoMapSection />
      <FAQ />
    </div>
  );
}
