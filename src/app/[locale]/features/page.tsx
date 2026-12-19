import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { FeaturesListSection } from "@/components/sections/features-list-section";
import { pageMetadata } from "@/lib/page-metadata";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return pageMetadata((await params).locale, "features");
}

export default async function Page({ params }: PageProps) {
  setRequestLocale((await params).locale);
  return <FeaturesListSection />;
}
