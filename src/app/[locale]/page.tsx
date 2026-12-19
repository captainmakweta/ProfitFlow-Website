import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { HeroSection } from "@/components/sections/hero-section";
import { AppScreensSection } from "@/components/sections/app-screens-section";
import { FaqList } from "@/components/sections/faq-list";
import { pageMetadata } from "@/lib/page-metadata";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return pageMetadata((await params).locale, "home");
}

export default async function Home({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");

  return (
    <>
      <HeroSection />
      <AppScreensSection />
      <div className="border-t border-[color:var(--border)]">
        <FaqList title={t("faqTitle")} items={t.raw("faq")} />
      </div>
    </>
  );
}
