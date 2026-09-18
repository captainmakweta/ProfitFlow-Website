"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { useSearchParams } from "next/navigation";

const localeLabels: Record<string, string> = {
  sw: "SW",
  en: "EN",
};

export function LanguageSwitcher({ variant = "desktop" }: { variant?: "desktop" | "mobile" }) {
  const locale = useLocale();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const t = useTranslations("nav");

  function switchTo(nextLocale: string) {
    const query = searchParams.toString();
    const href = query ? `${pathname}?${query}` : pathname;
    router.replace(href, { locale: nextLocale });
  }

  const baseClasses =
    variant === "desktop"
      ? "inline-flex items-center rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] p-1 text-xs font-semibold"
      : "inline-flex items-center rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] p-1 text-xs font-semibold self-start";

  return (
    <div className={baseClasses} role="group" aria-label={t("languageSwitcherLabel")}>
      {routing.locales.map((loc) => (
        <button
          key={loc}
          type="button"
          onClick={() => switchTo(loc)}
          aria-pressed={locale === loc}
          className={`rounded-full px-3 py-1.5 transition-colors ${
            locale === loc
              ? "bg-[color:var(--primary)] text-[color:var(--primary-foreground)]"
              : "text-[color:var(--muted-foreground)] hover:text-[color:var(--primary)]"
          }`}
        >
          {localeLabels[loc]}
        </button>
      ))}
    </div>
  );
}
