import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { AboutContentSection } from "@/components/sections/about-content-section";
import { pageMetadata } from "@/lib/page-metadata";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return pageMetadata((await params).locale, "about");
}

export default async function Page({ params }: PageProps) {
  setRequestLocale((await params).locale);
  return <AboutContentSection />;
}
