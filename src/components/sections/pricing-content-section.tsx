import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { externalLinks } from "@/config/external-links";
import { FaqList } from "@/components/sections/faq-list";
import { PageIntro } from "@/components/sections/page-intro";

/** Prices match the plans on the app's Subscription screen. */
const plans = [
  { id: "monthly", price: "TSh 10,000" },
  { id: "quarterly", price: "TSh 30,000" },
  { id: "semiAnnual", price: "TSh 50,000" },
  { id: "annual", price: "TSh 100,000" },
] as const;

export function PricingContentSection() {
  const t = useTranslations("pricing");

  return (
    <>
      <PageIntro title={t("title")} text={t("intro")} />
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map(({ id, price }) => (
            <li key={id} className="rounded-xl border border-[color:var(--border)] bg-white p-6">
              <h2 className="font-semibold">{t(`plans.${id}.name`)}</h2>
              <p className="mt-3 text-2xl font-bold tracking-tight">{price}</p>
              <p className="mt-1 text-sm text-[color:var(--muted-foreground)]">{t(`plans.${id}.note`)}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-2xl leading-7 text-[color:var(--muted-foreground)]">{t("included")}</p>
        <Button href={externalLinks.webApp} className="mt-6">{t("cta")}</Button>
      </section>
      <div className="border-t border-[color:var(--border)]">
        <FaqList title={t("faqTitle")} items={t.raw("faq")} />
      </div>
    </>
  );
}
