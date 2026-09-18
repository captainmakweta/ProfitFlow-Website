import type { Metadata } from "next";
import { SupportFaqPage } from "@/components/support/support-faq-page";
import { faqItems } from "@/lib/support-data";

export const metadata: Metadata = {
  title: "FAQs | ProfitFlow Support",
  description: "Answers to frequently asked questions about ProfitFlow.",
  alternates: { canonical: "/support/faq" },
  openGraph: {
    title: "FAQs | ProfitFlow Support",
    description: "Answers to frequently asked questions about ProfitFlow.",
    url: "/support/faq",
    siteName: "ProfitFlow",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "FAQs | ProfitFlow Support",
    description: "Answers to frequently asked questions about ProfitFlow.",
  },
};

export default function FaqPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} /><SupportFaqPage /></>;
}
