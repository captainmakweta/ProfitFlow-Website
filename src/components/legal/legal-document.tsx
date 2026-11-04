"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, Check, ChevronRight, Clock3, Printer, Search, X } from "lucide-react";
import type { LegalDocumentData, LegalSectionData } from "@/data/legal-documents";

export function LegalLayout({ document }: { document: LegalDocumentData }) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const visibleSections = useMemo(
    () => normalizedQuery ? document.sections.filter((section) => sectionText(section).toLocaleLowerCase().includes(normalizedQuery)) : document.sections,
    [document.sections, normalizedQuery],
  );
  const readingMinutes = Math.max(1, Math.ceil(sectionText({ id: "", title: "", paragraphs: document.sections.flatMap((section) => [section.title, ...(section.paragraphs ?? []), ...(section.bullets ?? []), ...(section.steps ?? [])]) }).split(/\s+/).length / 220));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: document.title,
    description: document.description,
    dateModified: "2026-07-29",
    isPartOf: { "@type": "WebSite", name: "ProfitFlow", url: "https://profitflowafrica.com" },
    publisher: { "@type": "Organization", name: "ProfitFlow", email: "support@profitflowafrica.com" },
  };

  return (
    <div className="legal-page bg-[color:var(--surface-muted)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <header className="relative overflow-hidden border-b border-[color:var(--border)] bg-gradient-to-br from-slate-950 via-indigo-950 to-[color:var(--primary)] px-4 py-14 text-white sm:px-6 sm:py-20 lg:px-8">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="relative mx-auto max-w-[var(--container-xl)]">
          <LegalBreadcrumbs title={document.title} />
          <p className="mt-9 text-xs font-bold uppercase tracking-[.2em] text-indigo-200">{document.eyebrow}</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">{document.title}</h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-indigo-100 sm:text-lg">{document.description}</p>
          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm text-indigo-100">
            <span>Last updated {document.lastUpdated}</span>
            <ReadingTime minutes={readingMinutes} />
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[var(--container-xl)] gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[17rem_minmax(0,1fr)] lg:px-8 lg:py-16">
        <aside className="legal-sidebar lg:sticky lg:top-24 lg:self-start">
          <LegalSearch value={query} onChange={setQuery} resultCount={visibleSections.length} />
          <LegalTableOfContents sections={document.sections} />
          <PrintButton />
          <Link href="/legal" className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-[color:var(--primary)] transition hover:bg-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)]">
            <ArrowLeft size={16} aria-hidden="true" /> Back to Legal Center
          </Link>
        </aside>

        <article id="legal-content" className="min-w-0" tabIndex={-1}>
          {normalizedQuery && (
            <p className="mb-5 rounded-2xl border border-indigo-100 bg-indigo-50 px-4 py-3 text-sm text-indigo-950" role="status">
              {visibleSections.length} {visibleSections.length === 1 ? "section" : "sections"} matching “{query.trim()}”
            </p>
          )}
          <div className="space-y-5">
            {visibleSections.map((section) => <LegalSection key={section.id} section={section} query={query} />)}
          </div>
          {visibleSections.length === 0 && (
            <div className="rounded-3xl border border-[color:var(--border)] bg-white p-8 text-center shadow-[var(--shadow-md)]">
              <Search className="mx-auto text-[color:var(--muted-foreground)]" aria-hidden="true" />
              <h2 className="mt-4 text-xl font-bold">No matching sections</h2>
              <p className="mt-2 text-[color:var(--muted-foreground)]">Try a broader term or clear the search.</p>
              <button type="button" onClick={() => setQuery("")} className="mt-5 rounded-full bg-[color:var(--primary)] px-5 py-2.5 text-sm font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)] focus-visible:ring-offset-2">Clear search</button>
            </div>
          )}
          <div className="mt-8 rounded-3xl bg-slate-950 p-6 text-white shadow-[var(--shadow-lg)] sm:p-8 print:hidden">
            <h2 className="text-2xl font-extrabold">Need help with this document?</h2>
            <p className="mt-2 max-w-2xl leading-7 text-slate-300">Contact ProfitFlow Support for questions about your account, data, or these policies.</p>
            <Link href="/contact" className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-white px-5 text-sm font-bold text-slate-950 transition hover:bg-indigo-50">
              Contact Support
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}

export function LegalSection({ section, query }: { section: LegalSectionData; query: string }) {
  return (
    <section id={section.id} className="legal-section scroll-mt-28 rounded-3xl border border-[color:var(--border)] bg-white p-6 shadow-[var(--shadow-md)] sm:p-8" aria-labelledby={`${section.id}-heading`}>
      <h2 id={`${section.id}-heading`} className="text-2xl font-extrabold tracking-tight text-[color:var(--foreground)]">
        <HighlightedText text={section.title} query={query} />
      </h2>
      <div className="mt-4 space-y-4 text-[0.98rem] leading-8 text-[color:var(--muted-foreground)]">
        {section.note && <p className="rounded-2xl border border-amber-200 bg-amber-50 p-4 font-semibold text-amber-950"><HighlightedText text={section.note} query={query} /></p>}
        {section.paragraphs?.map((paragraph) => <p key={paragraph}><HighlightedText text={paragraph} query={query} /></p>)}
        {section.bullets && <ul className="space-y-3">{section.bullets.map((item) => <li key={item} className="flex gap-3"><Check size={18} className="mt-1.5 shrink-0 text-[color:var(--primary)]" aria-hidden="true" /><span><HighlightedText text={item} query={query} /></span></li>)}</ul>}
        {section.steps && <ol className="space-y-4">{section.steps.map((item, index) => <li key={item} className="flex gap-4"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[color:var(--primary)] text-xs font-bold text-white">{index + 1}</span><span><HighlightedText text={item} query={query} /></span></li>)}</ol>}
        {section.faqs && <div className="divide-y divide-[color:var(--border)]">{section.faqs.map((faq) => <div key={faq.question} className="py-5 first:pt-0 last:pb-0"><h3 className="font-bold text-[color:var(--foreground)]"><HighlightedText text={faq.question} query={query} /></h3><p className="mt-2"><HighlightedText text={faq.answer} query={query} /></p></div>)}</div>}
      </div>
    </section>
  );
}

export function LegalTableOfContents({ sections }: { sections: LegalSectionData[] }) {
  return (
    <nav aria-label="Table of contents" className="mt-4 rounded-2xl border border-[color:var(--border)] bg-white p-4 shadow-[var(--shadow-sm)]">
      <p className="px-2 text-xs font-bold uppercase tracking-[.16em] text-[color:var(--muted-foreground)]">On this page</p>
      <ul className="mt-3 max-h-[42vh] space-y-1 overflow-y-auto">
        {sections.map((section) => <li key={section.id}><a href={`#${section.id}`} className="group flex items-center justify-between gap-2 rounded-xl px-2 py-2 text-sm font-medium text-slate-700 transition hover:bg-indigo-50 hover:text-[color:var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)]"><span>{section.title}</span><ChevronRight size={14} className="shrink-0 opacity-40 transition group-hover:translate-x-0.5" aria-hidden="true" /></a></li>)}
      </ul>
    </nav>
  );
}

export function LegalSearch({ value, onChange, resultCount }: { value: string; onChange: (value: string) => void; resultCount: number }) {
  return (
    <div>
      <label htmlFor="legal-search" className="text-sm font-bold text-[color:var(--foreground)]">Search this document</label>
      <div className="relative mt-2">
        <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[color:var(--muted-foreground)]" aria-hidden="true" />
        <input id="legal-search" type="search" value={value} onChange={(event) => onChange(event.target.value)} placeholder="Search headings and text" aria-describedby="legal-search-status" className="h-11 w-full rounded-xl border border-[color:var(--border)] bg-white pl-10 pr-10 text-sm outline-none transition placeholder:text-slate-400 focus:border-[color:var(--primary)] focus:ring-2 focus:ring-[color:var(--primary)]/20" />
        {value && <button type="button" onClick={() => onChange("")} aria-label="Clear legal document search" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)]"><X size={15} aria-hidden="true" /></button>}
      </div>
      <span id="legal-search-status" className="sr-only" aria-live="polite">{value ? `${resultCount} matching sections` : "All sections shown"}</span>
    </div>
  );
}

export function ReadingTime({ minutes }: { minutes: number }) {
  return <span className="inline-flex items-center gap-2"><Clock3 size={16} aria-hidden="true" /> About {minutes} min read</span>;
}

export function PrintButton() {
  return <button type="button" onClick={() => window.print()} className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[color:var(--border)] bg-white px-4 py-3 text-sm font-bold text-[color:var(--foreground)] shadow-[var(--shadow-sm)] transition hover:-translate-y-0.5 hover:border-[color:var(--primary)] hover:text-[color:var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)] focus-visible:ring-offset-2"><Printer size={16} aria-hidden="true" /> Print / Save as PDF</button>;
}

export function LegalBreadcrumbs({ title }: { title: string }) {
  return <nav aria-label="Breadcrumb"><ol className="flex flex-wrap items-center gap-2 text-sm text-indigo-100"><li><Link href="/" className="rounded hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Home</Link></li><li aria-hidden="true">/</li><li><Link href="/legal" className="rounded hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Legal Center</Link></li><li aria-hidden="true">/</li><li aria-current="page" className="font-semibold text-white">{title}</li></ol></nav>;
}

function HighlightedText({ text, query }: { text: string; query: string }) {
  const normalized = query.trim();
  if (!normalized) return text;
  const escaped = normalized.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${escaped})`, "gi"));
  return <>{parts.map((part, index) => part.toLocaleLowerCase() === normalized.toLocaleLowerCase() ? <mark key={`${part}-${index}`} className="rounded bg-amber-200 px-0.5 text-inherit">{part}</mark> : part)}</>;
}

function sectionText(section: LegalSectionData) {
  return [section.title, ...(section.paragraphs ?? []), ...(section.bullets ?? []), ...(section.steps ?? []), section.note ?? "", ...(section.faqs?.flatMap((faq) => [faq.question, faq.answer]) ?? [])].join(" ");
}
