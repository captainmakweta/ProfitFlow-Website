import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/hero-section";
import { ProductShowcaseSection } from "@/components/sections/product-showcase-section";
import { HomepageFeaturesGrid } from "@/components/sections/homepage-features-grid";
import { WhyProfitFlowSection } from "@/components/sections/why-profitflow-section";
import { TrustedBusinessesSection } from "@/components/sections/trusted-businesses-section";
import { TrustSecuritySection } from "@/components/sections/trust-security-section";
import { HomepagePricingSection } from "@/components/sections/homepage-pricing-section";
import { HomepageFAQSection } from "@/components/sections/homepage-faq-section";
import { HomepageConversionCTASection } from "@/components/sections/homepage-conversion-cta-section";

export const metadata: Metadata = {
  title: "ProfitFlow | Business Management Software",
  description: "Manage sales, inventory, expenses, customers, employees, and business insights with ProfitFlow.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <div className="bg-white">
      <HeroSection />
      <ProductShowcaseSection />
      <HomepageFeaturesGrid />
      <WhyProfitFlowSection />
      <TrustedBusinessesSection />
      <TrustSecuritySection />
      <HomepagePricingSection />
      <HomepageFAQSection />
      <HomepageConversionCTASection />
    </div>
  );
}
