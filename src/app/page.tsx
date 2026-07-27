import { HeroSection } from "@/components/sections/hero-section";
import { HomepageFeaturesGrid } from "@/components/sections/homepage-features-grid";

export default function Home() {
  return (
    <div className="bg-white">
      <HeroSection />
      <HomepageFeaturesGrid />
    </div>
  );
}
