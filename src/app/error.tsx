"use client";

import Link from "next/link";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function ErrorPage({ unstable_retry }: { error: Error & { digest?: string }; unstable_retry: () => void }) {
  return (
    <section className="flex min-h-[70vh] items-center bg-[color:var(--surface-muted)] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-xl text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 text-amber-700 shadow-[var(--shadow-md)]"><AlertTriangle size={28} aria-hidden="true" /></span>
        <h1 className="mt-7 text-4xl font-extrabold tracking-tight">Something went wrong.</h1>
        <p className="mt-4 leading-7 text-[color:var(--muted-foreground)]">We could not load this page. Try again, or return home if the problem continues.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" onClick={() => unstable_retry()} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[color:var(--primary)] px-6 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)] focus-visible:ring-offset-2"><RefreshCw size={16} aria-hidden="true" /> Try Again</button>
          <Link href="/" className="inline-flex min-h-12 items-center justify-center rounded-full border border-[color:var(--border)] bg-white px-6 text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)] focus-visible:ring-offset-2">Return Home</Link>
          <Link href="/contact" className="inline-flex min-h-12 items-center justify-center px-4 text-sm font-bold text-[color:var(--primary)] hover:underline">Contact Support</Link>
        </div>
      </div>
    </section>
  );
}
