import HeroSection from "./components/HeroSection";
import CoinCarousel from "./components/CoinCarousel";
import FeaturesSection from "./components/FeaturesSection";
import ClobSection from "./components/ClobSection";
import ZapCreditsSection from "./components/ZapCreditsSection";
import NodeEarningsSection from "./components/NodeEarningsSection";
import ManageInOnePlace from "./components/ManageInOnePlace";
import ContactFormSection from "./components/ContactFormSection";

export default function Home() {
  return (
    <div className="min-h-screen text-white">
      <HeroSection />
      <CoinCarousel />
      <FeaturesSection />
      <NodeEarningsSection />
      <ZapCreditsSection />
      <ClobSection />
      <ManageInOnePlace />
      <ContactFormSection />
    </div>
  );
}
