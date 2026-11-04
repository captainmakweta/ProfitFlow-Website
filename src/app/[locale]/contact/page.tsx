import type { Metadata } from "next";
import { ContactContent } from "@/components/sections/contact-content";

export const metadata: Metadata = {
  title: "Contact ProfitFlow | Customer Support",
  description: "Need help with ProfitFlow? Contact our support team via WhatsApp or email. We're here to help businesses succeed.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact ProfitFlow | Customer Support",
    description: "Need help with ProfitFlow? Contact our support team via WhatsApp or email. We're here to help businesses succeed.",
    type: "website",
    url: "/contact",
    siteName: "ProfitFlow",
  },
  twitter: {
    card: "summary",
    title: "Contact ProfitFlow | Customer Support",
    description: "Need help with ProfitFlow? Contact our support team via WhatsApp or email. We're here to help businesses succeed.",
  },
};

export default function ContactPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "ProfitFlow",
    url: "https://profitflowafrica.com",
    email: "support@profitflowafrica.com",
    sameAs: [
      "https://instagram.com/officialprofitflow",
      "https://threads.net/@officialprofitflow",
      "https://x.com/ProfitflowApp",
      "https://tiktok.com/@profitflow.app",
      "https://facebook.com/officialprofitflow",
      "https://youtube.com/@OfficialProfitFlow",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "support@profitflowafrica.com",
      telephone: "+255747461440",
      availableLanguage: ["English", "Swahili"],
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:00",
        closes: "18:00",
      },
    },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <ContactContent />
    </>
  );
}
