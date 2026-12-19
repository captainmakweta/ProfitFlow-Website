import { useTranslations } from "next-intl";
import { PageIntro } from "@/components/sections/page-intro";
import { Link } from "@/i18n/navigation";

export function AboutContentSection() {
  const t = useTranslations("about");
  const paragraphs = t.raw("paragraphs") as string[];

  return (
    <>
      <PageIntro title={t("title")} text={t("intro")} />
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-5 leading-8 text-slate-700">
          {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <p>
            <Link href="/contact" className="font-semibold text-[color:var(--primary)] underline underline-offset-4">{t("contactLink")}</Link>
          </p>
        </div>
      </div>
    </>
  );
}
