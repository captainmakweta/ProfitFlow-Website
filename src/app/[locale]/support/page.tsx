import type { Metadata } from "next";
import { SupportHome } from "@/components/support/support-home";

export const metadata: Metadata = {
  title: "ProfitFlow Help Center | Support and Guides",
  description: "Find ProfitFlow setup guides, feature documentation, troubleshooting help, billing support, and answers to common questions.",
  alternates: { canonical: "/support" },
  openGraph: {
    title: "ProfitFlow Help Center | Support and Guides",
    description: "Find ProfitFlow setup guides, feature documentation, troubleshooting help, billing support, and answers to common questions.",
    url: "/support",
    type: "website",
    siteName: "ProfitFlow",
  },
  twitter: {
    card: "summary",
    title: "ProfitFlow Help Center | Support and Guides",
    description: "Find ProfitFlow setup guides, feature documentation, troubleshooting help, billing support, and answers to common questions.",
  },
};

export default function SupportPage() {
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://profitflowafrica.com/" },
      { "@type": "ListItem", position: 2, name: "Support", item: "https://profitflowafrica.com/support" },
    ],
  };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c") }} /><SupportHome /></>;
}
