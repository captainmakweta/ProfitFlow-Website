import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { externalLinks } from "@/config/external-links";

export const metadata: Metadata = {
  title: "Page Not Found | ProfitFlow",
  description: "The requested ProfitFlow page could not be found.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-[color:var(--surface-muted)] px-4 py-20 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[color:var(--primary)]/10 blur-3xl" />
      <div className="relative mx-auto max-w-xl text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[color:var(--primary)] shadow-[var(--shadow-md)]"><SearchX size={28} aria-hidden="true" /></span>
        <p className="mt-7 text-sm font-bold uppercase tracking-[.2em] text-[color:var(--primary)]">Error 404</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">We couldn&apos;t find that page</h1>
        <p className="mt-5 leading-7 text-[color:var(--muted-foreground)]">The page may have moved, been removed, or the address may be incorrect.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[color:var(--primary)] px-6 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)] focus-visible:ring-offset-2"><ArrowLeft size={16} aria-hidden="true" /> Return Home</Link>
          <Link href="/support" className="inline-flex min-h-12 items-center justify-center rounded-full border border-[color:var(--border)] bg-white px-6 text-sm font-bold transition hover:-translate-y-0.5 hover:border-[color:var(--primary)] hover:text-[color:var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)] focus-visible:ring-offset-2">Visit Help Center</Link>
          <Link href="/features" className="inline-flex min-h-12 items-center justify-center px-5 text-sm font-bold text-[color:var(--primary)] hover:underline">Explore Features</Link>
          <Button href={externalLinks.webApp} variant="secondary">Login</Button>
        </div>
      </div>
    </section>
  );
}
