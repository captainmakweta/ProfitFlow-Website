import { AboutContentSection } from "@/components/sections/about-content-section";

export const metadata = {
  title: "About Us | ProfitFlow - Premium Business Management Software",
  description: "Learn how ProfitFlow is modernizing business operations for ambitious teams across inventory, sales, expenses, and reporting.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <AboutContentSection />
    </main>
  );
}
