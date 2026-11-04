"use client";

import { BookOpen, ChevronDown, LifeBuoy } from "lucide-react";
import { SupportSection, supportSections, faqItems } from "@/lib/support-data";
import { articlesForCategory } from "@/data/support-articles";
import { SupportPageShell } from "./support-shared";
import { SupportContactCTA } from "./support-home";

function neighbor(section: SupportSection, offset: number) {
  const index = supportSections.findIndex((item) => item.slug === section.slug) + offset;
  const item = supportSections[index];
  return item ? { title: item.title, href: `/support/${item.slug}` } : undefined;
}

const disclosure = "group rounded-2xl border border-[color:var(--border)] bg-white shadow-[var(--shadow-sm)] open:shadow-[var(--shadow-md)]";
const summary = "flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-4 text-left font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)] [&::-webkit-details-marker]:hidden";

export function SupportCategoryPage({ section }: { section: SupportSection }) {
  const articles = articlesForCategory(section.slug);
  const faqs = faqItems.filter((item) => item.categorySlug === section.slug);

  return (
    <SupportPageShell
      title={section.title}
      description={section.description}
      previous={neighbor(section, -1)}
      next={neighbor(section, 1)}
    >
      {articles.length > 0 && (
        <div>
          <div className="flex items-start gap-4 rounded-3xl border border-[color:var(--border)] bg-gradient-to-br from-indigo-50/80 to-white p-6 sm:p-8">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[color:var(--primary)] text-white"><BookOpen size={22} aria-hidden="true" /></span>
            <div>
              <h2 className="text-2xl font-extrabold">Step-by-step guides</h2>
              <p className="mt-2 text-sm leading-6 text-[color:var(--muted-foreground)]">These steps follow the screens and button names in the current ProfitFlow app.</p>
            </div>
          </div>
          <div className="mt-6 space-y-3">
            {articles.map((article) => (
              <details key={article.id} className={disclosure}>
                <summary className={summary}>
                  <span>{article.title}<span className="mt-1 block text-sm font-normal text-[color:var(--muted-foreground)]">{article.description}</span></span>
                  <ChevronDown size={18} aria-hidden="true" className="shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <div className="space-y-5 border-t border-[color:var(--border)] p-5 text-sm leading-7">
                  {article.sections.map((part) => (
                    <div key={part.heading}>
                      <h3 className="font-bold">{part.heading}</h3>
                      {part.body && <p className="mt-1 text-[color:var(--muted-foreground)]">{part.body}</p>}
                      {part.steps && <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-[color:var(--muted-foreground)]">{part.steps.map((step) => <li key={step}>{step}</li>)}</ol>}
                    </div>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </div>
      )}

      {faqs.length > 0 && (
        <div className={articles.length ? "mt-10" : ""}>
          <h2 className="text-2xl font-extrabold">Common questions</h2>
          <div className="mt-4 space-y-3">
            {faqs.map((faq) => (
              <details key={faq.id} className={disclosure}>
                <summary className={summary}>
                  <span>{faq.question}</span>
                  <ChevronDown size={18} aria-hidden="true" className="shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <p className="border-t border-[color:var(--border)] p-5 text-sm leading-7 text-[color:var(--muted-foreground)]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      )}

      {articles.length === 0 && faqs.length === 0 && (
        <div className="rounded-3xl border border-dashed border-[color:var(--border)] p-8 text-center">
          <LifeBuoy className="mx-auto text-[color:var(--primary)]" aria-hidden="true" />
          <p className="mt-3 text-sm text-[color:var(--muted-foreground)]">We do not have a guide for this topic yet. Please contact support.</p>
        </div>
      )}
      <div className="mt-12"><SupportContactCTA /></div>
    </SupportPageShell>
  );
}
