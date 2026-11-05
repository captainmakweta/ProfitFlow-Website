"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, ReactNode, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, ChevronRight, Search, ThumbsDown, ThumbsUp, X } from "lucide-react";
import { supportSections } from "@/lib/support-data";
import { supportArticles } from "@/data/support-articles";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/utils/cn";

export function SupportSearch({ large = false }: { large?: boolean }) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();
  const normalized = query.trim().toLowerCase();
  const results = normalized
    ? supportArticles.filter((article) =>
        [article.title, article.description, article.category, ...article.keywords].join(" ").toLowerCase().includes(normalized),
      ).slice(0, 7)
    : [];

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const result = results[activeIndex] ?? results[0];
    if (result) router.push(`/support/${result.categorySlug}`);
  };
  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") { event.preventDefault(); setActiveIndex((current) => Math.min(current + 1, results.length - 1)); }
    if (event.key === "ArrowUp") { event.preventDefault(); setActiveIndex((current) => Math.max(current - 1, 0)); }
    if (event.key === "Escape") { setQuery(""); setActiveIndex(-1); }
  };
  const highlight = (text: string) => {
    const index = text.toLowerCase().indexOf(normalized);
    if (!normalized || index < 0) return text;
    return <>{text.slice(0, index)}<mark className="rounded bg-indigo-100 text-inherit">{text.slice(index, index + normalized.length)}</mark>{text.slice(index + normalized.length)}</>;
  };

  return (
    <div className={cn("relative w-full", large && "mx-auto max-w-3xl")}>
      <form onSubmit={submit} role="search">
        <label htmlFor={large ? "support-search-large" : "support-search"} className="sr-only">Search help articles</label>
        <Search aria-hidden="true" className={cn("absolute left-4 top-1/2 z-10 -translate-y-1/2 text-[color:var(--muted-foreground)]", large && "left-6")} size={large ? 22 : 18} />
        <input
          ref={inputRef}
          id={large ? "support-search-large" : "support-search"}
          value={query}
          onChange={(event) => { setQuery(event.target.value); setActiveIndex(-1); }}
          onKeyDown={onKeyDown}
          placeholder={large ? "Search for help, guides, or troubleshooting..." : "Search help articles..."}
          autoComplete="off"
          role="combobox"
          aria-expanded={Boolean(normalized)}
          aria-controls={listboxId}
          aria-activedescendant={activeIndex >= 0 ? `${listboxId}-${activeIndex}` : undefined}
          className={cn(
            "w-full rounded-2xl border border-[color:var(--border)] bg-white/90 py-3 pl-11 pr-20 text-sm text-[color:var(--foreground)] shadow-[var(--shadow-sm)] outline-none backdrop-blur-xl transition focus:border-[color:var(--primary)] focus:ring-4 focus:ring-indigo-100",
            large && "rounded-3xl py-5 pl-16 pr-28 text-base shadow-[var(--shadow-lg)]",
          )}
        />
        <span className="absolute right-4 top-1/2 flex -translate-y-1/2 items-center gap-2">
          {query && <button type="button" onClick={() => { setQuery(""); inputRef.current?.focus(); }} aria-label="Clear support search" className="flex h-9 w-9 items-center justify-center rounded-full text-[color:var(--muted-foreground)] hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)]"><X size={17} /></button>}
          {large && !query && <kbd className="hidden rounded-lg border border-[color:var(--border)] bg-slate-50 px-2 py-1 text-xs font-semibold text-[color:var(--muted-foreground)] sm:inline">Ctrl K</kbd>}
        </span>
      </form>
      <AnimatePresence>
      {query.trim() && (
        <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} id={listboxId} role="listbox" className="absolute z-30 mt-2 w-full overflow-hidden rounded-2xl border border-[color:var(--border)] bg-white p-2 shadow-[var(--shadow-lg)]">
          {results.length ? results.map((result, index) => (
            <Link id={`${listboxId}-${index}`} role="option" aria-selected={activeIndex === index} key={result.id} href={`/support/${result.categorySlug}`} className={cn("flex items-center justify-between gap-4 rounded-xl px-4 py-3 text-left hover:bg-[color:var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)]", activeIndex === index && "bg-indigo-50")}>
              <span className="min-w-0"><span className="block text-sm font-semibold">{highlight(result.title)}</span><span className="mt-1 block text-xs font-semibold text-[color:var(--primary)]">{result.category}</span><span className="mt-1 block truncate text-xs text-[color:var(--muted-foreground)]">{highlight(result.description)}</span></span>
              <ChevronRight size={16} className="text-[color:var(--primary)]" />
            </Link>
          )) : <p className="px-4 py-5 text-center text-sm text-[color:var(--muted-foreground)]"><strong className="block text-[color:var(--foreground)]">No results found</strong><span className="mt-1 block">Try a broader term or browse a category below.</span></p>}
        </motion.div>
      )}
      </AnimatePresence>
    </div>
  );
}

export function SupportBreadcrumbs({ current }: { current?: string }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-[color:var(--muted-foreground)]">
      <Link href="/support" className="transition hover:text-[color:var(--primary)]">Support</Link>
      {current && <><ChevronRight size={14} aria-hidden="true" /><span aria-current="page" className="font-medium text-[color:var(--foreground)]">{current}</span></>}
    </nav>
  );
}

export function SupportSidebar() {
  const pathname = usePathname();
  return (
    <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start">
      <div className="overflow-x-auto pb-2 lg:overflow-visible">
        <nav aria-label="Support categories" className="flex min-w-max gap-2 lg:min-w-0 lg:flex-col">
          {supportSections.map((section) => {
            const active = pathname === `/support/${section.slug}`;
            return (
              <Link key={section.slug} href={`/support/${section.slug}`} aria-current={active ? "page" : undefined} className={cn("rounded-xl px-3 py-2.5 text-sm font-medium transition", active ? "bg-[color:var(--primary)] text-white shadow-md" : "text-[color:var(--muted-foreground)] hover:bg-indigo-50 hover:text-[color:var(--primary)]")}>
                {section.title}
              </Link>
            );
          })}
          <Link href="/support/faq" aria-current={pathname === "/support/faq" ? "page" : undefined} className={cn("rounded-xl px-3 py-2.5 text-sm font-medium transition", pathname === "/support/faq" ? "bg-[color:var(--primary)] text-white shadow-md" : "text-[color:var(--muted-foreground)] hover:bg-indigo-50 hover:text-[color:var(--primary)]")}>FAQs</Link>
        </nav>
      </div>
    </aside>
  );
}

export function Helpful() {
  const [answer, setAnswer] = useState<"yes" | "no" | null>(null);
  return (
    <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface-muted)] p-5">
      {answer ? (
        <p role="status" className="flex items-center gap-2 text-sm font-semibold text-[color:var(--foreground)]"><Check size={17} className="text-[color:var(--success)]" />Thank you for your feedback.</p>
      ) : (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold">Was this page helpful?</p>
          <div className="flex gap-2">
            <button onClick={() => setAnswer("yes")} className="inline-flex items-center gap-2 rounded-full border border-[color:var(--border)] bg-white px-4 py-2 text-sm font-semibold transition hover:border-[color:var(--primary)] hover:text-[color:var(--primary)]"><ThumbsUp size={16} />Yes</button>
            <button onClick={() => setAnswer("no")} className="inline-flex items-center gap-2 rounded-full border border-[color:var(--border)] bg-white px-4 py-2 text-sm font-semibold transition hover:border-[color:var(--primary)] hover:text-[color:var(--primary)]"><ThumbsDown size={16} />No</button>
          </div>
        </div>
      )}
    </div>
  );
}

export function SupportPageShell({ title, description, children, related = [], previous, next }: { title: string; description: string; children: ReactNode; related?: string[]; previous?: { title: string; href: string }; next?: { title: string; href: string } }) {
  const reduced = usePrefersReducedMotion();
  return (
    <div className="bg-[color:var(--background)]">
      <section className="border-b border-[color:var(--border)] bg-gradient-to-b from-indigo-50/80 to-white px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[var(--container-xl)]">
          <SupportBreadcrumbs current={title} />
          <div className="mt-7 grid gap-7 lg:grid-cols-[1fr_25rem] lg:items-end">
            <div><h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">{title}</h1><p className="mt-4 max-w-2xl text-base leading-7 text-[color:var(--muted-foreground)]">{description}</p></div>
            <SupportSearch />
          </div>
        </div>
      </section>
      <motion.div initial={reduced ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45 }} className="mx-auto grid max-w-[var(--container-xl)] gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[13rem_1fr] lg:px-8 lg:py-16">
        <SupportSidebar />
        <div className="min-w-0">
          {children}
          {related.length > 0 && <section className="mt-12 border-t border-[color:var(--border)] pt-8">
            <h2 className="text-lg font-bold">Related articles</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {related.map((item) => <div key={item} className="rounded-2xl border border-[color:var(--border)] bg-white p-4 text-sm font-semibold shadow-[var(--shadow-sm)]">{item}</div>)}
            </div>
          </section>}
          <nav aria-label="Previous and next pages" className="my-8 grid gap-3 sm:grid-cols-2">
            {previous ? <Link href={previous.href} className="rounded-2xl border border-[color:var(--border)] p-4 transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]"><span className="flex items-center gap-2 text-xs text-[color:var(--muted-foreground)]"><ArrowLeft size={14} />Previous</span><span className="mt-1 block font-bold">{previous.title}</span></Link> : <span />}
            {next && <Link href={next.href} className="rounded-2xl border border-[color:var(--border)] p-4 text-right transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]"><span className="flex items-center justify-end gap-2 text-xs text-[color:var(--muted-foreground)]">Next<ArrowRight size={14} /></span><span className="mt-1 block font-bold">{next.title}</span></Link>}
          </nav>
          <Helpful />
        </div>
      </motion.div>
    </div>
  );
}
