import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";

type PageKey = "home" | "features" | "pricing" | "about";

/** Title, description and canonical URL for a translated page. */
export async function pageMetadata(locale: string, page: PageKey): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "metadata" });
  const path = page === "home" ? "" : `/${page}`;
  const url = (locale === routing.defaultLocale ? path : `/${locale}${path}`) || "/";
  const title = page === "home" ? t("title") : t(`${page}.title`);
  const description = page === "home" ? t("description") : t(`${page}.description`);

  return {
    title,
    description,
    alternates: { canonical: url, languages: { sw: path || "/", en: `/en${path}` } },
    openGraph: { title, description, url, siteName: "ProfitFlow", type: "website" },
    twitter: { card: "summary", title, description },
  };
}
