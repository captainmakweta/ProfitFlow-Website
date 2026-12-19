import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { PricingContentSection } from "@/components/sections/pricing-content-section";
import { pageMetadata } from "@/lib/page-metadata";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return pageMetadata((await params).locale, "pricing");
}

export default async function Page({ params }: PageProps) {
  setRequestLocale((await params).locale);
  return <PricingContentSection />;
}
