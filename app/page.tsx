import BeforeAfter from "@/components/shared/BeforeAfter";
import Benefits from "@/components/home/Benefits";
import FAQ from "@/components/shared/FAQ";
import Hero from "@/components/home/Hero";
import Modes from "@/components/home/Modes";
import Oils from "@/components/home/Oils";
import Science from "@/components/home/Science";
import Reviews from "@/components/shared/Reviews";
import Technology from "@/components/home/Technology";
import TripleEfficacy from "@/components/home/TripleEfficacy";
import TrustBenefits from "@/components/shared/TrustBenefits";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <TrustBenefits />
      <BeforeAfter />
      <Benefits />
      <Science />
      <TripleEfficacy />
      <Oils />
      <Technology />
      <Modes />
      <Reviews />
      <FAQ />
    </main>
  );
}
