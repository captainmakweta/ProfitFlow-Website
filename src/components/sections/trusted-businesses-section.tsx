"use client";

import React from "react";
import { motion } from "framer-motion";
import { externalLinks } from "@/config/external-links";
import {
  Sparkles,
  Clock,
  PackageCheck,
  TrendingUp,
  Building2,
  Lock,
  FileSpreadsheet,
  Users2,
  Zap,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  WifiOff,
  KeyRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

interface BenefitCard {
  title: string;
  description: string;
  icon: React.ElementType;
  gradient: string;
}

const benefitCards: BenefitCard[] = [
  {
    title: "Save Hours Every Week",
    description: "Eliminate repetitive manual entry, paper inventory logs, and register reconciliation.",
    icon: Clock,
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    title: "Reduce Inventory Mistakes",
    description: "Automatically track low stock thresholds, prevent costly stockouts, and scan barcodes.",
    icon: PackageCheck,
    gradient: "from-indigo-500 to-purple-600",
  },
  {
    title: "Know Your Profits Instantly",
    description: "Get automated P&L summaries, cash flow statements, and real-time net profit margins.",
    icon: TrendingUp,
    gradient: "from-purple-500 to-pink-600",
  },
  {
    title: "Manage Every Branch",
    description: "Connect multiple store locations, warehouses, and checkout registers into one platform.",
    icon: Building2,
    gradient: "from-blue-600 to-cyan-600",
  },
  {
    title: "Cloud Backup & Security",
    description: "Cloud-based storage and access controls help protect business information.",
    icon: Lock,
    gradient: "from-cyan-500 to-teal-600",
  },
  {
    title: "Powerful Business Reports",
    description: "Generate tax-ready financial exports, sales velocity charts, and shift breakdown reports.",
    icon: FileSpreadsheet,
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    title: "Employee Accountability",
    description: "Assign granular role permissions, track clock-in attendance, and calculate commissions.",
    icon: Users2,
    gradient: "from-amber-500 to-orange-600",
  },
  {
    title: "Grow Without Complexity",
    description: "Expand operations, launch new product catalog lines, and onboard staff effortlessly.",
    icon: Zap,
    gradient: "from-rose-500 to-pink-600",
  },
];

const statItems = [
  {
    value: "Cloud",
    label: "Business Access",
    description: "Designed for dependable access across supported devices",
    icon: ShieldCheck,
  },
  {
    value: "< 1s",
    label: "Cloud Sync",
    description: "Instant transaction telemetry across devices",
    icon: RefreshCw,
  },
  {
    value: "100%",
    label: "Offline Ready",
    description: "Zero sales loss even without internet connection",
    icon: WifiOff,
  },
  {
    value: "256-bit",
    label: "Fast & Secure",
    description: "Practical safeguards for business records",
    icon: KeyRound,
  },
];

export function TrustedBusinessesSection() {
  const prefersReducedMotion = usePrefersReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[color:var(--surface-muted)] via-white to-slate-50 py-20 sm:py-28 lg:py-36 border-b border-[color:var(--border)]">
      {/* Background Soft Glow Accents */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[10%] left-[10%] h-[450px] w-[450px] rounded-full bg-[radial-gradient(circle_at_center,rgba(91,91,214,0.12),transparent_70%)] blur-3xl" />
        <div className="absolute bottom-[10%] right-[10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.1),transparent_70%)] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[color:var(--primary)]/20 bg-[color:var(--primary)]/10 px-4 py-1.5 text-xs sm:text-sm font-semibold text-[color:var(--primary)] shadow-xs backdrop-blur-md">
            <Sparkles size={16} className="text-[color:var(--primary)] animate-pulse" />
            Trusted by Growing Businesses
          </div>

          <h2 className="mt-5 text-3xl font-extrabold tracking-[-0.03em] text-[color:var(--foreground)] sm:text-4xl lg:text-5xl font-display leading-[1.15]">
            Built for ambitious businesses that want to grow faster.
          </h2>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[color:var(--muted-foreground)] max-w-2xl mx-auto">
            ProfitFlow helps businesses save time, reduce mistakes, improve decision making, and manage operations with confidence.
          </p>
        </motion.div>

        {/* 8 BENEFIT CARDS GRID */}
        {/* Desktop: 4 cols, Tablet: 2 cols, Mobile: 1 col stacked */}
        <motion.div
          variants={prefersReducedMotion ? {} : containerVariants}
          initial={prefersReducedMotion ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-14 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
        >
          {benefitCards.map((card) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                variants={prefersReducedMotion ? {} : cardVariants}
                whileHover={
                  prefersReducedMotion
                    ? {}
                    : {
                        y: -8,
                        scale: 1.02,
                        transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
                      }
                }
              >
                <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white/80 p-6 shadow-md backdrop-blur-xl hover:border-[color:var(--primary)]/40 hover:shadow-xl transition-all duration-300">
                  {/* Glassmorphic Hover Aura */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[color:var(--primary)]/0 via-transparent to-[color:var(--accent)]/0 group-hover:from-[color:var(--primary)]/5 group-hover:to-[color:var(--accent)]/5 transition-colors duration-300 pointer-events-none" />

                  <div>
                    {/* Gradient Icon Badge */}
                    <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${card.gradient} text-white shadow-md shadow-indigo-500/20 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon size={24} />
                    </div>

                    {/* Card Title */}
                    <h3 className="mt-5 text-lg font-bold text-[color:var(--foreground)] font-display group-hover:text-[color:var(--primary)] transition-colors">
                      {card.title}
                    </h3>

                    {/* Card Description */}
                    <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[color:var(--muted-foreground)]">
                      {card.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* STATISTICS STRIP */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 rounded-3xl border border-slate-200/90 bg-white/90 p-8 sm:p-10 shadow-xl backdrop-blur-2xl"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
            {statItems.map((stat, idx) => {
              const StatIcon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className={`flex flex-col items-center text-center ${
                    idx !== 0 ? "pt-6 sm:pt-0 sm:pl-6" : ""
                  }`}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[color:var(--primary)]/10 text-[color:var(--primary)] mb-3">
                    <StatIcon size={20} />
                  </div>
                  <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[color:var(--foreground)] font-display bg-gradient-to-r from-[color:var(--primary)] to-[color:var(--accent)] bg-clip-text text-transparent">
                    {stat.value}
                  </span>
                  <span className="mt-1 text-sm font-bold text-[color:var(--foreground)]">
                    {stat.label}
                  </span>
                  <span className="mt-1 text-xs text-[color:var(--muted-foreground)] max-w-[180px]">
                    {stat.description}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* BOTTOM CTA CONTAINER */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 relative overflow-hidden rounded-3xl bg-gradient-to-r from-[color:var(--foreground)] via-slate-900 to-indigo-950 p-8 sm:p-12 lg:p-16 text-center text-white shadow-2xl"
        >
          {/* Decorative Glowing Accents */}
          <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-[color:var(--primary)]/30 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-[color:var(--accent)]/30 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-2xl">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-[-0.02em] font-display">
              Everything you need to run your business from one platform.
            </h3>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              Start streamlining inventory, sales, expenses, and employee operations today.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row justify-center items-center">
              <Button href={externalLinks.webApp} className="min-w-[180px] bg-[color:var(--primary)] text-white hover:bg-[color:var(--primary)]/90 shadow-lg shadow-indigo-500/30">
                Start Free Trial
                <ArrowRight size={16} className="ml-2" />
              </Button>
              <Button href="/pricing" variant="secondary" className="min-w-[180px] border-slate-700 bg-slate-800/80 text-white hover:border-slate-500 hover:text-white">
                View Pricing
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
