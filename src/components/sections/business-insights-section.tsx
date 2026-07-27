"use client";

import { motion } from "framer-motion";
import {
  FileText,
  TrendingUp,
  PieChart,
  Package,
  Users,
  Award,
  LineChart,
  DollarSign,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { Button } from "@/components/ui/button";

const insightsPillars = [
  {
    icon: FileText,
    title: "Business Reports",
    description: "Automated Profit & Loss, Balance Sheets, and tax-ready cash flow statements",
  },
  {
    icon: LineChart,
    title: "Sales Analytics",
    description: "Track revenue trends, top-selling categories, and peak sales velocity windows",
  },
  {
    icon: PieChart,
    title: "Expense Tracking",
    description: "Categorize operating expenses, supplier payouts, and utility cost variances",
  },
  {
    icon: Package,
    title: "Inventory Insights",
    description: "Identify fast-moving products, reorder thresholds, and slow-moving stock",
  },
  {
    icon: Users,
    title: "Customer History",
    description: "Monitor customer purchase frequency, lifetime value, and loyalty retention",
  },
  {
    icon: Award,
    title: "Employee Performance",
    description: "Measure register throughput, staff shift efficiency, and sales commissions",
  },
  {
    icon: TrendingUp,
    title: "Business Growth Monitoring",
    description: "Compare month-over-month growth metrics across all store branches",
  },
  {
    icon: DollarSign,
    title: "Financial Overview",
    description: "Unified cash flow telemetry, net margins, and real-time bank reconciliation",
  },
];

export function BusinessInsightsSection() {
  const prefersReducedMotion = usePrefersReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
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
    <section className="relative overflow-hidden bg-gradient-to-b from-[color:var(--surface-muted)] via-white to-[color:var(--surface-muted)] py-20 sm:py-28 lg:py-36 border-y border-[color:var(--border)]">
      {/* Background Decorative Glow */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <div className="absolute left-[15%] top-1/3 h-96 w-96 rounded-full bg-[color:var(--primary)]/10 blur-3xl" />
        <div className="absolute right-[15%] bottom-1/3 h-96 w-96 rounded-full bg-[color:var(--accent)]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={prefersReducedMotion ? {} : containerVariants}
          initial={prefersReducedMotion ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto max-w-4xl text-center"
        >
          <motion.div
            variants={prefersReducedMotion ? {} : itemVariants}
            className="inline-flex items-center gap-2 rounded-full border border-[color:var(--primary)]/30 bg-[color:var(--primary)]/10 px-4 py-2 text-xs sm:text-sm font-semibold text-[color:var(--primary)] backdrop-blur-md"
          >
            <TrendingUp size={16} />
            Complete Business Intelligence
          </motion.div>

          <motion.h2
            variants={prefersReducedMotion ? {} : itemVariants}
            className="mt-8 text-4xl font-extrabold tracking-[-0.03em] text-[color:var(--foreground)] sm:text-5xl lg:text-6xl font-display"
          >
            Intelligent Business Insights & Analytics
          </motion.h2>

          <motion.p
            variants={prefersReducedMotion ? {} : itemVariants}
            className="mt-6 text-lg leading-relaxed text-[color:var(--muted-foreground)] max-w-3xl mx-auto"
          >
            Gain total operational clarity with automated financial reports, sales analytics, expense monitoring, and real-time performance telemetry designed for business owners.
          </motion.p>
        </motion.div>

        {/* Business Intelligence Visual KPI Dashboard Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14 mx-auto max-w-5xl rounded-3xl border border-[color:var(--border)] bg-white p-6 sm:p-8 shadow-[var(--shadow-lg)]"
        >
          <div className="flex items-center justify-between border-b border-[color:var(--border)] pb-4 mb-6">
            <div>
              <h3 className="text-lg font-bold text-[color:var(--foreground)] font-display">ProfitFlow Telemetry Console</h3>
              <p className="text-xs text-[color:var(--muted-foreground)]">Consolidated Business Intelligence Dashboard</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[color:var(--success)]/30 bg-[color:var(--success)]/10 px-3 py-1 text-xs font-semibold text-[color:var(--success)]">
              <span className="h-2 w-2 rounded-full bg-[color:var(--success)] animate-pulse"></span>
              Live Data Synced
            </span>
          </div>

          {/* Metric Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface-muted)] p-4">
              <div className="flex items-center justify-between text-xs text-[color:var(--muted-foreground)] mb-1">
                <span>Monthly Net Profit</span>
                <ArrowUpRight size={16} className="text-[color:var(--success)]" />
              </div>
              <p className="text-2xl font-bold text-[color:var(--foreground)]">$32,700.00</p>
              <span className="text-xs font-semibold text-[color:var(--success)]">+18.4% growth</span>
            </div>

            <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface-muted)] p-4">
              <div className="flex items-center justify-between text-xs text-[color:var(--muted-foreground)] mb-1">
                <span>Operating Expenses</span>
                <PieChart size={16} className="text-amber-500" />
              </div>
              <p className="text-2xl font-bold text-[color:var(--foreground)]">$14,250.00</p>
              <span className="text-xs font-medium text-[color:var(--muted-foreground)]">Within monthly budget</span>
            </div>

            <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface-muted)] p-4">
              <div className="flex items-center justify-between text-xs text-[color:var(--muted-foreground)] mb-1">
                <span>Inventory Turnover</span>
                <Package size={16} className="text-[color:var(--primary)]" />
              </div>
              <p className="text-2xl font-bold text-[color:var(--foreground)]">4.2x / Month</p>
              <span className="text-xs font-semibold text-[color:var(--primary)]">Optimal stock velocity</span>
            </div>
          </div>
        </motion.div>

        {/* 8 Feature Pillars Grid */}
        <motion.div
          variants={prefersReducedMotion ? {} : containerVariants}
          initial={prefersReducedMotion ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {insightsPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                variants={prefersReducedMotion ? {} : itemVariants}
                className="group rounded-2xl border border-[color:var(--border)] bg-white p-6 shadow-xs hover:shadow-[var(--shadow-md)] hover:border-[color:var(--primary)]/40 transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center rounded-xl bg-[color:var(--primary)]/10 p-3 text-[color:var(--primary)] group-hover:bg-[color:var(--primary)] group-hover:text-white transition-colors duration-300">
                  <Icon size={24} />
                </div>
                <h3 className="mt-4 text-base font-bold text-[color:var(--foreground)] font-display">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[color:var(--muted-foreground)]">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          variants={prefersReducedMotion ? {} : itemVariants}
          className="mt-12 text-center"
        >
          <Button href="/pricing" className="min-w-[200px] h-12 text-base font-semibold shadow-md">
            Explore All Insights
            <ArrowRight size={18} className="ml-2" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
