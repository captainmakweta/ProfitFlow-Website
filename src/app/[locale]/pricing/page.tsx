import type { Metadata } from "next";
import { PricingContentSection } from "@/components/sections/pricing-content-section";

export const metadata: Metadata = {
  title: "ProfitFlow Pricing",
  description: "Affordable pricing for modern businesses. Start your free 14-day trial and choose the subscription plan that fits your business.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "ProfitFlow Pricing",
    description: "Affordable pricing for modern businesses. Start your free 14-day trial and choose the subscription plan that fits your business.",
    url: "/pricing",
    siteName: "ProfitFlow",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "ProfitFlow Pricing",
    description: "Affordable pricing for modern businesses. Start your free 14-day trial and choose the subscription plan that fits your business.",
  },
};

export default function PricingPage() {
  return <PricingContentSection />;
}
