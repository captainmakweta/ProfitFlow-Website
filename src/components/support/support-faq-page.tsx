"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Search } from "lucide-react";
import { faqItems } from "@/lib/support-data";
import { SupportPageShell } from "./support-shared";

const categories = ["All", ...Array.from(new Set(faqItems.map((item) => item.category)))];

export function SupportFaqPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [open, setOpen] = useState<number | null>(0);
  const visible = useMemo(() => faqItems.filter((item) => (category === "All" || item.category === category) && `${item.question} ${item.answer}`.toLowerCase().includes(query.toLowerCase())), [category, query]);

  return (
    <SupportPageShell title="Frequently Asked Questions" description="Fast, clear answers to the questions ProfitFlow customers ask most." related={["Getting started with ProfitFlow", "Keeping your account secure", "Contacting the support team"]} previous={{ title: "Troubleshooting", href: "/support/troubleshooting" }} next={{ title: "Contact Support", href: "/support/contact" }}>
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[color:var(--muted-foreground)]" size={18} />
        <label htmlFor="faq-search" className="sr-only">Search frequently asked questions</label>
        <input id="faq-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search FAQs..." className="w-full rounded-2xl border border-[color:var(--border)] bg-white py-3.5 pl-11 pr-4 text-sm outline-none focus:border-[color:var(--primary)] focus:ring-4 focus:ring-indigo-100" />
      </div>
      <div className="mt-4 flex flex-wrap gap-2" aria-label="FAQ categories">
        {categories.map((item) => <button key={item} onClick={() => setCategory(item)} aria-pressed={category === item} className={`rounded-full px-4 py-2 text-xs font-bold transition ${category === item ? "bg-[color:var(--primary)] text-white" : "border border-[color:var(--border)] bg-white text-[color:var(--muted-foreground)] hover:text-[color:var(--primary)]"}`}>{item}</button>)}
      </div>
      <div className="mt-7 space-y-3">
        {visible.map((item) => {
          const originalIndex = faqItems.indexOf(item);
          const isOpen = open === originalIndex;
          return <div key={item.question} className="overflow-hidden rounded-2xl border border-[color:var(--border)] bg-white shadow-[var(--shadow-sm)]"><button onClick={() => setOpen(isOpen ? null : originalIndex)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-4 p-5 text-left font-bold"><span><span className="mb-1 block text-xs font-semibold text-[color:var(--primary)]">{item.category}</span>{item.question}</span><ChevronDown size={18} className={`shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} /></button><AnimatePresence initial={false}>{isOpen && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}><p className="border-t border-[color:var(--border)] px-5 pb-5 pt-4 text-sm leading-7 text-[color:var(--muted-foreground)]">{item.answer}</p></motion.div>}</AnimatePresence></div>;
        })}
        {!visible.length && <p className="rounded-2xl border border-dashed border-[color:var(--border)] p-8 text-center text-sm text-[color:var(--muted-foreground)]">No matching questions found.</p>}
      </div>
    </SupportPageShell>
  );
}
