import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { AnalyticsReady } from "@/components/analytics/analytics-ready";
import { SITE_NAME, SITE_URL, SOCIAL_URLS, SUPPORT_EMAIL } from "@/constants/site";
import { routing, type Locale } from "@/i18n/routing";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    title: t("title"),
    description: t("description"),
    metadataBase: new URL(SITE_URL),
    applicationName: SITE_NAME,
    alternates: {
      canonical: "/",
      languages: {
        sw: "/",
        en: "/en",
      },
    },
    openGraph: {
      title: t("title"),
      description: t("ogDescription"),
      url: "/",
      siteName: SITE_NAME,
      type: "website",
      locale: locale === "sw" ? "sw_TZ" : "en_US",
      images: [{ url: "/assets/logo/profitflow-og-image.png", alt: "ProfitFlow" }],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("ogDescription"),
      images: ["/assets/logo/profitflow-og-image.png"],
    },
    icons: {
      icon: "/favicon.ico",
      apple: "/apple-icon.png",
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#5b5bd6",
  colorScheme: "light",
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale as Locale);
  const t = await getTranslations({ locale, namespace: "layout" });

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      email: SUPPORT_EMAIL,
      logo: `${SITE_URL}/assets/logo/profitflow-icon-mark.png`,
      sameAs: SOCIAL_URLS,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
  ];

  return (
    <html lang={locale} className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white text-slate-950">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
        <NextIntlClientProvider>
          <a href="#main-content" className="fixed left-4 top-3 z-[100] -translate-y-24 rounded-full bg-[color:var(--primary)] px-5 py-3 text-sm font-bold text-white shadow-lg transition-transform focus:translate-y-0">
            {t("skipToContent")}
          </a>
          <SiteHeader />
          <main id="main-content" className="flex-1" tabIndex={-1}>{children}</main>
          <SiteFooter />
          <AnalyticsReady />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
