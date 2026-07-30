"use client";

import { motion } from "framer-motion";
import { ArrowDown, BookOpen, CheckCircle2, ChevronRight, PlayCircle } from "lucide-react";
import { SupportSection, supportSections } from "@/lib/support-data";
import { SupportPageShell } from "./support-shared";
import { SupportContactCTA } from "./support-home";
import { articlesForCategory } from "@/data/support-articles";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

function neighbor(section: SupportSection, offset: number) {
  const index = supportSections.findIndex((item) => item.slug === section.slug) + offset;
  const item = supportSections[index];
  return item ? { title: item.title, href: `/support/${item.slug}` } : undefined;
}

export function SupportCategoryPage({ section }: { section: SupportSection }) {
  const reduced = usePrefersReducedMotion();
  const gettingStarted = section.slug === "getting-started";
  const articles = articlesForCategory(section.slug);

  return (
    <SupportPageShell
      title={section.title}
      description={section.description}
      related={section.topics.slice(0, 4).map((topic) => `${topic}: essential guide`)}
      previous={neighbor(section, -1)}
      next={neighbor(section, 1)}
    >
      {gettingStarted ? (
        <>
          <div className="rounded-3xl border border-[color:var(--border)] bg-gradient-to-br from-indigo-50 to-white p-6 shadow-[var(--shadow-md)] sm:p-8">
            <span className="text-xs font-bold uppercase tracking-[.18em] text-[color:var(--primary)]">Your setup path</span>
            <h2 className="mt-2 text-2xl font-extrabold">From account to insight in six steps</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[color:var(--muted-foreground)]">Complete these milestones in order to create a reliable foundation for your business data.</p>
          </div>
          <ol className="mt-7">
            {section.topics.map((topic, index) => (
              <li key={topic}>
                <motion.div initial={reduced ? false : { opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * .06 }} className="flex items-start gap-4 rounded-2xl border border-[color:var(--border)] bg-white p-5 shadow-[var(--shadow-sm)]">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[color:var(--primary)] text-sm font-bold text-white">{index + 1}</span>
                  <span><span className="block font-bold">{topic}</span><span className="mt-1 block text-sm leading-6 text-[color:var(--muted-foreground)]">{onboardingDescriptions[index]}</span></span>
                </motion.div>
                {index < section.topics.length - 1 && <div className="flex h-9 items-center pl-5 text-[color:var(--primary)]"><ArrowDown size={18} /></div>}
              </li>
            ))}
          </ol>
        </>
      ) : (
        <div>
          <div className="rounded-3xl border border-[color:var(--border)] bg-gradient-to-br from-indigo-50/80 to-white p-6 sm:p-8">
            <div className="flex items-start gap-4"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[color:var(--primary)] text-white"><BookOpen size={22} /></span><div><h2 className="text-2xl font-extrabold">{section.title} guides</h2><p className="mt-2 text-sm leading-6 text-[color:var(--muted-foreground)]">Choose a topic below for practical guidance, important checks, and recommended next steps.</p></div></div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {(articles.length ? articles : section.topics.map((topic, index) => ({ id: `${section.slug}-${index}`, title: topic, description: `Learn how to configure and use ${topic.toLowerCase()} effectively in ProfitFlow.`, readingTime: 4 }))).map((article, index) => (
              <motion.article key={article.id} initial={reduced ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .04 }} whileHover={reduced ? undefined : { y: -4 }} className="group rounded-2xl border border-[color:var(--border)] bg-white p-5 shadow-[var(--shadow-sm)]">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-[color:var(--primary)]"><PlayCircle size={19} /></span>
                <h3 className="mt-4 font-bold group-hover:text-[color:var(--primary)]">{article.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[color:var(--muted-foreground)]">{article.description}</p>
                <span className="mt-4 flex items-center gap-2 text-xs font-bold text-[color:var(--primary)]">Read guide <span className="font-medium text-[color:var(--muted-foreground)]">{article.readingTime} min</span><ChevronRight size={14} /></span>
              </motion.article>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
            <p className="flex items-start gap-3 text-sm leading-6 text-emerald-900"><CheckCircle2 size={19} className="mt-0.5 shrink-0" /><span><strong>Good to know:</strong> ProfitFlow keeps your changes synchronized securely across supported devices whenever you have a stable connection.</span></p>
          </div>
        </div>
      )}
      <div className="mt-12"><SupportContactCTA /></div>
    </SupportPageShell>
  );
}

const onboardingDescriptions = [
  "Register securely and verify the contact details you will use to access ProfitFlow.",
  "Add your business name, currency, tax preferences, and receipt information.",
  "Create categories, add your products, and enter accurate opening stock.",
  "Organize the customer and supplier records your business needs.",
  "Open the point of sale, add items, accept payment, and issue your first receipt.",
  "Review sales, inventory, expenses, and profit to understand business performance.",
];
