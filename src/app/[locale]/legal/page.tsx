import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Cookie, FileCheck2, FileText, ShieldCheck, Trash2, UserCheck } from "lucide-react";
import { legalCards } from "@/data/legal-documents";

export const metadata: Metadata = {
  title: "Legal & Trust Center | ProfitFlow",
  description: "Learn how ProfitFlow protects your data, respects your privacy, and operates transparently.",
  alternates: { canonical: "https://profitflowafrica.com/legal" },
  openGraph: {
    title: "Legal & Trust Center | ProfitFlow",
    description: "Learn how ProfitFlow protects your data, respects your privacy, and operates transparently.",
    url: "https://profitflowafrica.com/legal",
    siteName: "ProfitFlow",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Legal & Trust Center | ProfitFlow",
    description: "ProfitFlow policies, privacy information, security principles, and data controls.",
  },
};

const icons = {
  privacy: UserCheck,
  terms: FileText,
  cookies: Cookie,
  security: ShieldCheck,
  "data-deletion": Trash2,
  "acceptable-use": FileCheck2,
};

export default function LegalCenterPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "ProfitFlow Legal & Trust Center",
    description: "ProfitFlow policies, privacy information, security principles, and data controls.",
    url: "https://profitflowafrica.com/legal",
    isPartOf: { "@type": "WebSite", name: "ProfitFlow", url: "https://profitflowafrica.com" },
  };

  return (
    <div className="bg-[color:var(--surface-muted)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-[color:var(--primary)] px-4 py-20 text-white sm:px-6 sm:py-28 lg:px-8">
        <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
        <div className="relative mx-auto max-w-[var(--container-xl)]">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-indigo-200">ProfitFlow policies</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-6xl">Legal & Trust Center</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-indigo-100">Learn how ProfitFlow protects your data, respects your privacy, and operates transparently.</p>
        </div>
      </section>

      <section aria-labelledby="legal-documents-heading" className="px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-[var(--container-xl)]">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[color:var(--primary)]">Policies and controls</p>
            <h2 id="legal-documents-heading" className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Clear information, in one place</h2>
            <p className="mt-4 leading-7 text-[color:var(--muted-foreground)]">Review our current policies, understand how information is handled, and find the right process when you need help.</p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {legalCards.map((card) => {
              const Icon = icons[card.slug];
              return (
                <Link key={card.slug} href={`/${card.slug}`} className="group flex min-h-64 flex-col rounded-3xl border border-[color:var(--border)] bg-white p-6 shadow-[var(--shadow-md)] transition duration-[var(--transition-base)] hover:-translate-y-1 hover:border-[color:var(--primary)]/30 hover:shadow-[var(--shadow-lg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)] focus-visible:ring-offset-2">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[color:var(--primary)]/10 text-[color:var(--primary)]"><Icon size={22} aria-hidden="true" /></span>
                  <h3 className="mt-6 text-xl font-extrabold">{card.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-[color:var(--muted-foreground)]">{card.description}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[color:var(--primary)]">Read policy <ArrowRight size={16} className="transition group-hover:translate-x-1" aria-hidden="true" /></span>
                </Link>
              );
            })}
          </div>
          <div className="mt-10 rounded-3xl border border-indigo-100 bg-indigo-50 p-6 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8">
            <div><h2 className="text-xl font-extrabold text-indigo-950">Need help understanding a policy?</h2><p className="mt-2 text-sm leading-6 text-indigo-900">Contact the official ProfitFlow support team for product and policy questions.</p></div>
            <a href="mailto:support@profitflowafrica.com" className="mt-5 inline-flex shrink-0 rounded-full bg-[color:var(--primary)] px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)] focus-visible:ring-offset-2 sm:mt-0">Email Support</a>
          </div>
        </div>
      </section>
    </div>
  );
}
