"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, TrendingUp, Zap, ShieldCheck, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { externalLinks } from "@/config/external-links";

export function FeaturesHeroSection() {
  const prefersReducedMotion = usePrefersReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_right,_rgba(91,91,214,0.12),_transparent_55%),linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)] border-b border-[color:var(--border)]/60">
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <div className="absolute left-[10%] top-[-5%] h-96 w-96 rounded-full bg-[color:var(--primary)]/10 blur-3xl" />
        <div className="absolute right-[-5%] bottom-[5%] h-96 w-96 rounded-full bg-[color:var(--accent)]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <motion.div
          variants={prefersReducedMotion ? {} : containerVariants}
          initial={prefersReducedMotion ? "visible" : "hidden"}
          animate="visible"
          className="mx-auto max-w-4xl text-center"
        >
          <motion.div
            variants={prefersReducedMotion ? {} : itemVariants}
            className="inline-flex items-center gap-2 rounded-full border border-[color:var(--border)] bg-white/80 px-4 py-2 text-xs sm:text-sm font-semibold text-[color:var(--primary)] shadow-sm backdrop-blur-md"
          >
            <Sparkles size={16} className="text-[color:var(--primary)]" />
            <span>The All-In-One Platform for Growing Businesses</span>
          </motion.div>

          <motion.h1
            variants={prefersReducedMotion ? {} : itemVariants}
            className="mt-8 text-4xl font-extrabold tracking-[-0.03em] text-[color:var(--foreground)] sm:text-6xl lg:text-7xl font-display leading-[1.1]"
          >
            Everything your business needs to grow.
          </motion.h1>

          <motion.p
            variants={prefersReducedMotion ? {} : itemVariants}
            className="mt-8 max-w-3xl mx-auto text-lg sm:text-xl leading-relaxed text-[color:var(--muted-foreground)]"
          >
            ProfitFlow combines inventory, sales, expenses, customers, employees, reports, and business insights into one connected platform.
          </motion.p>

          <motion.div
            variants={prefersReducedMotion ? {} : itemVariants}
            className="mt-10 flex flex-col gap-4 sm:flex-row items-center justify-center"
          >
            <Button href={externalLinks.webApp} className="min-w-[190px] h-12 text-base font-semibold shadow-md">
              Start Free Trial
            </Button>
            <Button href="/contact" variant="secondary" className="min-w-[190px] h-12 text-base font-semibold">
              Contact Sales
              <ArrowRight size={18} className="ml-2" />
            </Button>
          </motion.div>

          {/* Quick Value Badges */}
          <motion.div
            variants={prefersReducedMotion ? {} : itemVariants}
            className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-[color:var(--muted-foreground)] font-medium"
          >
            <span className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-[color:var(--success)]" /> 14-Day Free Trial
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-[color:var(--success)]" /> No Credit Card Required
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-[color:var(--success)]" /> Guided setup
            </span>
          </motion.div>
        </motion.div>

        {/* Hero Interactive Visual Canvas */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-16 relative mx-auto max-w-5xl rounded-3xl border border-[color:var(--border)] bg-white/70 p-4 sm:p-6 shadow-[var(--shadow-lg)] backdrop-blur-xl"
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-left">
            <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4">
              <div className="flex items-center justify-between text-xs text-[color:var(--muted-foreground)] font-medium mb-1">
                <span>Sales Overview</span>
                <TrendingUp size={16} className="text-[color:var(--success)]" />
              </div>
              <p className="text-xl sm:text-2xl font-bold text-[color:var(--foreground)]">Daily summary</p>
              <span className="text-[11px] font-semibold text-[color:var(--success)]">Sales and stock context</span>
            </div>

            <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4">
              <div className="flex items-center justify-between text-xs text-[color:var(--muted-foreground)] font-medium mb-1">
                <span>Active SKUs</span>
                <Zap size={16} className="text-[color:var(--primary)]" />
              </div>
              <p className="text-xl sm:text-2xl font-bold text-[color:var(--foreground)]">Products</p>
              <span className="text-[11px] font-semibold text-[color:var(--primary)]">Inventory visibility</span>
            </div>

            <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4">
              <div className="flex items-center justify-between text-xs text-[color:var(--muted-foreground)] font-medium mb-1">
                <span>Business Insights</span>
                <Sparkles size={16} className="text-[color:var(--accent)]" />
              </div>
              <p className="text-xl sm:text-2xl font-bold text-[color:var(--foreground)]">Real-time</p>
              <span className="text-[11px] font-semibold text-[color:var(--accent)]">Operational summaries</span>
            </div>

            <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4">
              <div className="flex items-center justify-between text-xs text-[color:var(--muted-foreground)] font-medium mb-1">
                <span>Cloud & Offline</span>
                <ShieldCheck size={16} className="text-[color:var(--success)]" />
              </div>
              <p className="text-xl sm:text-2xl font-bold text-[color:var(--foreground)]">Sync-ready</p>
              <span className="text-[11px] font-semibold text-[color:var(--success)]">Web and Android access</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

