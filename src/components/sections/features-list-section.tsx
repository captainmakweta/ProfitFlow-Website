import { useTranslations } from "next-intl";
import { PageIntro } from "@/components/sections/page-intro";

export function FeaturesListSection() {
  const t = useTranslations("features");
  const groups = t.raw("groups") as { title: string; points: string[] }[];

  return (
    <>
      <PageIntro title={t("title")} text={t("intro")} />
      <div className="mx-auto grid max-w-6xl gap-x-12 gap-y-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:px-8">
        {groups.map((group) => (
          <section key={group.title} className="border-t border-[color:var(--border)] pt-5">
            <h2 className="text-xl font-bold">{group.title}</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-slate-600">
              {group.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
