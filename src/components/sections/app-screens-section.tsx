import { useLocale, useTranslations } from "next-intl";
import { AppScreen } from "@/components/sections/app-screen";
import { Link } from "@/i18n/navigation";

const screens = ["sales", "stock", "expenses", "reports"] as const;

export function AppScreensSection() {
  const t = useTranslations("home");
  const locale = useLocale();

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{t("screensTitle")}</h2>
      <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 lg:grid-cols-4">
        {screens.map((name) => (
          <li key={name}>
            <AppScreen name={name} locale={locale} alt={t(`screens.${name}.alt`)} className="w-full" />
            <h3 className="mt-4 font-semibold">{t(`screens.${name}.title`)}</h3>
            <p className="mt-1 text-sm leading-6 text-[color:var(--muted-foreground)]">{t(`screens.${name}.text`)}</p>
          </li>
        ))}
      </ul>
      <p className="mt-10 leading-7">
        {t("priceLine")}{" "}
        <Link href="/pricing" className="font-semibold text-[color:var(--primary)] underline underline-offset-4">{t("priceLink")}</Link>
      </p>
    </section>
  );
}
