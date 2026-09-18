import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SupportCategoryPage } from "@/components/support/support-category-page";
import { getSupportSection, supportSections } from "@/lib/support-data";

const categorySections = supportSections.filter((section) => section.slug !== "contact");

export function generateStaticParams() {
  return categorySections.map((section) => ({ section: section.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }): Promise<Metadata> {
  const section = getSupportSection((await params).section);
  return section ? { title: `${section.title} | ProfitFlow Support`, description: section.description } : {};
}

export default async function SupportSectionPage({ params }: { params: Promise<{ section: string }> }) {
  const section = getSupportSection((await params).section);
  if (!section || section.slug === "contact") notFound();
  return <SupportCategoryPage section={section} />;
}
