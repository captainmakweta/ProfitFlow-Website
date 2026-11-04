import type { Metadata } from "next";
import type { LegalDocumentData } from "@/data/legal-documents";

const siteUrl = "https://profitflowafrica.com";

export function legalMetadata(document: LegalDocumentData): Metadata {
  const url = `${siteUrl}/${document.slug}`;
  return {
    title: `${document.title} | ProfitFlow`,
    description: document.description,
    alternates: { canonical: url },
    openGraph: {
      title: `${document.title} | ProfitFlow`,
      description: document.description,
      url,
      siteName: "ProfitFlow",
      type: "article",
    },
    twitter: {
      card: "summary",
      title: `${document.title} | ProfitFlow`,
      description: document.description,
    },
  };
}
