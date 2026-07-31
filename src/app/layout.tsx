import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { AnalyticsReady } from "@/components/analytics/analytics-ready";
import { SITE_NAME, SITE_URL, SOCIAL_URLS, SUPPORT_EMAIL } from "@/constants/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ProfitFlow | Business Management Software",
  description:
    "ProfitFlow is a premium SaaS platform for retail, wholesale, supermarkets, pharmacies, restaurants, and growing businesses across Africa.",
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    title: "ProfitFlow | Business Management Software",
    description: "Manage sales, inventory, expenses, customers, employees, and business insights with ProfitFlow.",
    url: "/",
    siteName: SITE_NAME,
    type: "website",
    images: [{ url: "/assets/logo/profitflow-logo-horizontal-light.png", alt: "ProfitFlow" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ProfitFlow | Business Management Software",
    description: "Manage sales, inventory, expenses, customers, employees, and business insights with ProfitFlow.",
    images: ["/assets/logo/profitflow-logo-horizontal-light.png"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#5b5bd6",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      email: SUPPORT_EMAIL,
      logo: `${SITE_URL}/assets/logo/profitflow-logo-horizontal-light.png`,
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
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white text-slate-950">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
        <a href="#main-content" className="fixed left-4 top-3 z-[100] -translate-y-24 rounded-full bg-[color:var(--primary)] px-5 py-3 text-sm font-bold text-white shadow-lg transition-transform focus:translate-y-0">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1" tabIndex={-1}>{children}</main>
        <SiteFooter />
        <AnalyticsReady />
      </body>
    </html>
  );
}
