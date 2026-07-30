"use client";

import Image from "next/image";
import Link from "next/link";
import { BarChart3, Boxes, CheckCircle2, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

export function AuthLayout({ children }: { children: React.ReactNode }) {
  const reduced = usePrefersReducedMotion();
  return (
    <div className="min-h-[calc(100vh-5rem)] bg-gradient-to-br from-indigo-50 via-white to-emerald-50/50 lg:grid lg:grid-cols-[minmax(22rem,.9fr)_minmax(32rem,1.1fr)]">
      <aside className="relative hidden overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-[color:var(--primary)] p-10 text-white lg:flex lg:flex-col lg:justify-between xl:p-14">
        <div aria-hidden="true" className="absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-emerald-400/15 blur-3xl" />
        <Link href="/" aria-label="Return to ProfitFlow homepage" className="relative inline-flex w-fit rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
          <Image src="/assets/logo/profitflow-logo-horizontal.png" alt="ProfitFlow" width={190} height={51} priority sizes="190px" className="h-auto w-[190px] object-contain brightness-0 invert" />
        </Link>
        <div className="relative my-12 max-w-xl">
          <p className="text-sm font-bold uppercase tracking-[.2em] text-emerald-300">Manage Better. Profit More.</p>
          <h2 className="mt-5 text-4xl font-extrabold tracking-[-.035em] xl:text-5xl">Your business, clearly organized.</h2>
          <p className="mt-5 max-w-lg leading-7 text-indigo-100">Keep products, sales, customers, expenses, employees, and reports together in one focused workspace.</p>
          <div className="mt-9 grid gap-3 sm:grid-cols-3">
            {[["Inventory", Boxes], ["Sales", ShoppingCart], ["Reports", BarChart3]].map(([label, Icon]) => (
              <div key={String(label)} className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-xl">
                <Icon size={20} className="text-emerald-300" /><span className="mt-3 block text-sm font-semibold">{String(label)}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center justify-between"><span className="text-sm font-semibold">Business overview</span><span className="flex items-center gap-1.5 text-xs text-emerald-300"><CheckCircle2 size={14} />Ready when you are</span></div>
            <div className="mt-5 grid grid-cols-3 gap-3">{[58, 76, 43].map((height, index) => <div key={height} className="flex h-24 items-end rounded-xl bg-white/5 p-2"><span className="w-full rounded-lg bg-gradient-to-t from-emerald-400 to-indigo-300" style={{ height: `${height}%`, opacity: .75 + index * .1 }} /></div>)}</div>
          </div>
        </div>
        <p className="relative text-xs text-indigo-200">© 2026 ProfitFlow. Clear tools for growing businesses.</p>
      </aside>
      <div className="flex min-w-0 items-center justify-center px-4 py-8 sm:px-6 sm:py-12 lg:px-10 xl:px-16">
        <div className="w-full max-w-xl">
          <div className="mb-8 flex items-center justify-between lg:hidden">
            <Link href="/" aria-label="Return to ProfitFlow homepage"><Image src="/assets/logo/profitflow-logo-horizontal.png" alt="ProfitFlow" width={160} height={43} priority sizes="160px" className="h-auto w-[150px] object-contain" /></Link>
            <Link href="/" className="text-sm font-semibold text-[color:var(--primary)] hover:underline">Back home</Link>
          </div>
          <motion.div initial={reduced ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45, ease: [.22, 1, .36, 1] }}>{children}</motion.div>
        </div>
      </div>
    </div>
  );
}
