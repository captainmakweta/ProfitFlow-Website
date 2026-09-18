import { AboutContentSection } from "@/components/sections/about-content-section";

export const metadata = {
  title: "About Us | ProfitFlow - Premium Business Management Software",
  description: "Learn how ProfitFlow is modernizing business operations for ambitious teams across inventory, sales, expenses, and reporting.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Us | ProfitFlow - Premium Business Management Software",
    description: "Learn how ProfitFlow is modernizing business operations for ambitious teams across inventory, sales, expenses, and reporting.",
    url: "/about",
    siteName: "ProfitFlow",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "About Us | ProfitFlow - Premium Business Management Software",
    description: "Learn how ProfitFlow is modernizing business operations for ambitious teams across inventory, sales, expenses, and reporting.",
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <AboutContentSection />
    </div>
  );
}
