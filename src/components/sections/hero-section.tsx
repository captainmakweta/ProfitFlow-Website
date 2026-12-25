import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { externalLinks } from "@/config/external-links";
import { AppScreen } from "@/components/sections/app-screen";

export function HeroSection() {
  const t = useTranslations("hero");
  const locale = useLocale();

  return (
    <section className="border-b border-[color:var(--border)] bg-[color:var(--surface-muted)]">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 md:grid-cols-[1.3fr_0.7fr] lg:px-8 lg:py-20">
        <div className="max-w-xl">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{t("title")}</h1>
          <p className="mt-5 text-lg leading-8 text-[color:var(--muted-foreground)]">{t("subtitle")}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={externalLinks.webApp}>{t("ctaTrial")}</Button>
            <a
              href={externalLinks.androidApk}
              download={externalLinks.androidApkFileName}
              className="inline-flex items-center justify-center rounded-lg border border-[color:var(--border)] bg-white px-5 py-3 text-sm font-semibold transition-colors hover:border-[color:var(--primary)] hover:text-[color:var(--primary)]"
            >
              <Download size={16} className="mr-2" aria-hidden="true" />
              {t("ctaApk")}
            </a>
          </div>
          {/* Official Google badge. The English picture has clear space built in, the Swahili one does not. */}
          <a
            href={externalLinks.googlePlay}
            target="_blank"
            rel="noopener noreferrer"
            className={locale === "sw" ? "mt-3 inline-block" : "-ml-3 mt-2 inline-block"}
          >
            <Image
              src={`/assets/google-play-badge-${locale === "sw" ? "sw" : "en"}.png`}
              alt={t("ctaGooglePlay")}
              width={646}
              height={250}
              className={locale === "sw" ? "h-auto w-[176px]" : "h-auto w-[200px]"}
            />
          </a>
          <p className="mt-2 text-sm text-[color:var(--muted-foreground)]">
            {t("apkNote", { version: externalLinks.androidApkVersion, size: externalLinks.androidApkSizeLabel })}
          </p>
        </div>
        <AppScreen name="home" locale={locale} alt={t("screenAlt")} priority className="mx-auto w-full max-w-[260px]" />
      </div>
    </section>
  );
}
