"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  X,
  Sparkles,
  Clock,
  ShieldCheck,
  TrendingUp,
  Smartphone,
  ArrowRight,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

interface ComparisonRow {
  feature: string;
  profitflow: boolean;
  excel: boolean | "partial";
  paper: boolean | "partial";
  pos: boolean | "partial";
}

const comparisonRows: ComparisonRow[] = [
  {
    feature: "Inventory Tracking",
    profitflow: true,
    excel: "partial",
    paper: false,
    pos: "partial",
  },
  {
    feature: "Sales Management",
    profitflow: true,
    excel: false,
    paper: false,
    pos: true,
  },
  {
    feature: "Expense Tracking",
    profitflow: true,
    excel: "partial",
    paper: false,
    pos: false,
  },
  {
    feature: "Customer Database",
    profitflow: true,
    excel: false,
    paper: false,
    pos: "partial",
  },
  {
    feature: "Supplier Management",
    profitflow: true,
    excel: false,
    paper: false,
    pos: false,
  },
  {
    feature: "Employee Management",
    profitflow: true,
    excel: false,
    paper: false,
    pos: "partial",
  },
  {
    feature: "Business Reports",
    profitflow: true,
    excel: "partial",
    paper: false,
    pos: "partial",
  },
  {
    feature: "Cloud Backup",
    profitflow: true,
    excel: false,
    paper: false,
    pos: false,
  },
  {
    feature: "Multi-device Access",
    profitflow: true,
    excel: "partial",
    paper: false,
    pos: false,
  },
  {
    feature: "Automatic Calculations",
    profitflow: true,
    excel: true,
    paper: false,
    pos: true,
  },
  {
    feature: "Secure Authentication",
    profitflow: true,
    excel: false,
    paper: false,
    pos: "partial",
  },
  {
    feature: "Data Recovery",
    profitflow: true,
    excel: false,
    paper: false,
    pos: false,
  },
  {
    feature: "Business Analytics",
    profitflow: true,
    excel: false,
    paper: false,
    pos: false,
  },
  {
    feature: "Fast Search",
    profitflow: true,
    excel: "partial",
    paper: false,
    pos: "partial",
  },
  {
    feature: "Scalability",
    profitflow: true,
    excel: false,
    paper: false,
    pos: false,
  },
  {
    feature: "Offline Support",
    profitflow: true,
    excel: true,
    paper: true,
    pos: "partial",
  },
];

const benefitCards = [
  {
    title: "Save Hours Every Week",
    description: "Automate manual data entry, paper reconciliation, and stock counts so you can focus on growing your business.",
    icon: Clock,
    accent: "from-blue-500 to-indigo-600",
  },
  {
    title: "Reduce Business Errors",
    description: "Prevent inventory stockouts, miscounted registers, and lost transaction receipts with automated tracking.",
    icon: ShieldCheck,
    accent: "from-indigo-500 to-purple-600",
  },
  {
    title: "Grow With Confidence",
    description: "Scale effortlessly from one store branch to multiple locations with unified real-time telemetry.",
    icon: TrendingUp,
    accent: "from-purple-500 to-pink-600",
  },
  {
    title: "Access Anywhere",
    description: "Monitor sales velocity, inventory levels, and financial performance from any phone, tablet, or laptop.",
    icon: Smartphone,
    accent: "from-blue-600 to-cyan-600",
  },
];

export function WhyProfitFlowSection() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [selectedMobileAlt, setSelectedMobileAlt] = useState<"all" | "excel" | "paper" | "pos">("all");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  const renderStatus = (status: boolean | "partial", isProfitFlow = false) => {
    if (status === true) {
      return (
        <div className={`inline-flex h-7 w-7 items-center justify-center rounded-full ${
          isProfitFlow 
            ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 ring-2 ring-emerald-500/30" 
            : "bg-emerald-500/10 text-emerald-600"
        }`}>
          <Check size={16} strokeWidth={2.5} />
        </div>
      );
    }
    if (status === "partial") {
      return (
        <span className="inline-flex items-center rounded-full bg-amber-500/10 px-2 py-0.5 text-[11px] font-semibold text-amber-600">
          Limited
        </span>
      );
    }
    return (
      <div className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500">
        <X size={15} strokeWidth={2} />
      </div>
    );
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-indigo-50/20 to-[color:var(--surface-muted)] py-20 sm:py-28 lg:py-36 border-b border-[color:var(--border)]">
      {/* Background Soft Gradients */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-[15%] right-[10%] h-96 w-96 rounded-full bg-[color:var(--primary)]/10 blur-3xl" />
        <div className="absolute bottom-[20%] left-[5%] h-[450px] w-[450px] rounded-full bg-[color:var(--accent)]/10 blur-3xl" />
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
            <Sparkles size={16} className="text-[color:var(--primary)]" />
            Why Businesses Choose ProfitFlow
          </div>

          <h2 className="mt-5 text-3xl font-extrabold tracking-[-0.03em] text-[color:var(--foreground)] sm:text-4xl lg:text-5xl font-display leading-[1.15]">
            Stop managing your business the hard way.
          </h2>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[color:var(--muted-foreground)] max-w-2xl mx-auto">
            Thousands of business owners still rely on spreadsheets, notebooks, or outdated POS systems. ProfitFlow brings everything together into one secure, modern platform.
          </p>
        </motion.div>

        {/* Mobile View Switcher Pills */}
        <div className="mt-8 flex justify-center md:hidden">
          <div className="inline-flex rounded-xl bg-slate-100 p-1 text-xs font-semibold text-slate-600 border border-slate-200">
            <button
              onClick={() => setSelectedMobileAlt("all")}
              className={`rounded-lg px-3 py-1.5 transition-all ${
                selectedMobileAlt === "all" ? "bg-white text-[color:var(--primary)] shadow-xs" : ""
              }`}
            >
              All Specs
            </button>
            <button
              onClick={() => setSelectedMobileAlt("excel")}
              className={`rounded-lg px-3 py-1.5 transition-all ${
                selectedMobileAlt === "excel" ? "bg-white text-[color:var(--primary)] shadow-xs" : ""
              }`}
            >
              vs Excel
            </button>
            <button
              onClick={() => setSelectedMobileAlt("paper")}
              className={`rounded-lg px-3 py-1.5 transition-all ${
                selectedMobileAlt === "paper" ? "bg-white text-[color:var(--primary)] shadow-xs" : ""
              }`}
            >
              vs Paper
            </button>
            <button
              onClick={() => setSelectedMobileAlt("pos")}
              className={`rounded-lg px-3 py-1.5 transition-all ${
                selectedMobileAlt === "pos" ? "bg-white text-[color:var(--primary)] shadow-xs" : ""
              }`}
            >
              vs Legacy POS
            </button>
          </div>
        </div>

        {/* LARGE COMPARISON TABLE (Desktop & Tablet & Mobile Scroll) */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 overflow-x-auto rounded-3xl border border-slate-200/90 bg-white/90 shadow-[0_20px_50px_rgba(15,23,42,0.06)] backdrop-blur-xl"
        >
          <table className="w-full min-w-[700px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200/80 bg-slate-50/70">
                <th scope="col" className="p-5 text-sm font-bold text-[color:var(--foreground)] w-2/5">
                  Platform Capability
                </th>
                
                {/* ProfitFlow Highlighted Header */}
                <th scope="col" className="p-5 text-center w-1/5 bg-gradient-to-b from-[color:var(--primary)]/10 via-[color:var(--primary)]/5 to-transparent border-x border-[color:var(--primary)]/20 relative">
                  <div className="absolute -top-0.5 left-1/2 -translate-x-1/2 rounded-b-lg bg-[color:var(--primary)] px-3 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider shadow-xs">
                    Recommended
                  </div>
                  <div className="pt-2 text-base font-extrabold text-[color:var(--primary)] font-display flex items-center justify-center gap-1.5">
                    <Zap size={16} className="fill-[color:var(--primary)]" />
                    ProfitFlow
                  </div>
                  <span className="text-[11px] font-medium text-[color:var(--muted-foreground)] block mt-0.5">
                    All-in-one Cloud OS
                  </span>
                </th>

                {/* Excel Header */}
                <th
                  scope="col"
                  className={`p-5 text-center w-1/5 text-sm font-semibold text-slate-700 ${
                    selectedMobileAlt !== "all" && selectedMobileAlt !== "excel" ? "hidden md:table-cell" : ""
                  }`}
                >
                  Excel / Sheets
                  <span className="text-[11px] font-normal text-slate-400 block mt-0.5">
                    Manual spreadsheets
                  </span>
                </th>

                {/* Paper Header */}
                <th
                  scope="col"
                  className={`p-5 text-center w-1/5 text-sm font-semibold text-slate-700 ${
                    selectedMobileAlt !== "all" && selectedMobileAlt !== "paper" ? "hidden md:table-cell" : ""
                  }`}
                >
                  Paper Records
                  <span className="text-[11px] font-normal text-slate-400 block mt-0.5">
                    Notebooks & receipts
                  </span>
                </th>

                {/* Traditional POS Header */}
                <th
                  scope="col"
                  className={`p-5 text-center w-1/5 text-sm font-semibold text-slate-700 ${
                    selectedMobileAlt !== "all" && selectedMobileAlt !== "pos" ? "hidden md:table-cell" : ""
                  }`}
                >
                  Traditional POS
                  <span className="text-[11px] font-normal text-slate-400 block mt-0.5">
                    Legacy desktop hardware
                  </span>
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-sm">
              {comparisonRows.map((row, idx) => (
                <tr
                  key={row.feature}
                  className="hover:bg-indigo-50/40 transition-colors duration-150 group"
                >
                  {/* Feature Label */}
                  <td className="p-4 sm:p-5 font-semibold text-[color:var(--foreground)] flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--primary)] opacity-0 group-hover:opacity-100 transition-opacity" />
                    {row.feature}
                  </td>

                  {/* ProfitFlow Status */}
                  <td className="p-4 sm:p-5 text-center bg-gradient-to-b from-[color:var(--primary)]/[0.03] to-[color:var(--primary)]/[0.01] border-x border-[color:var(--primary)]/15">
                    {renderStatus(row.profitflow, true)}
                  </td>

                  {/* Excel Status */}
                  <td
                    className={`p-4 sm:p-5 text-center ${
                      selectedMobileAlt !== "all" && selectedMobileAlt !== "excel" ? "hidden md:table-cell" : ""
                    }`}
                  >
                    {renderStatus(row.excel)}
                  </td>

                  {/* Paper Status */}
                  <td
                    className={`p-4 sm:p-5 text-center ${
                      selectedMobileAlt !== "all" && selectedMobileAlt !== "paper" ? "hidden md:table-cell" : ""
                    }`}
                  >
                    {renderStatus(row.paper)}
                  </td>

                  {/* Traditional POS Status */}
                  <td
                    className={`p-4 sm:p-5 text-center ${
                      selectedMobileAlt !== "all" && selectedMobileAlt !== "pos" ? "hidden md:table-cell" : ""
                    }`}
                  >
                    {renderStatus(row.pos)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* FOUR PREMIUM BENEFIT CARDS BELOW TABLE */}
        <motion.div
          variants={prefersReducedMotion ? {} : containerVariants}
          initial={prefersReducedMotion ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-20 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
        >
          {benefitCards.map((card) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                variants={prefersReducedMotion ? {} : itemVariants}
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
                  {/* Soft Aura Gradient on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[color:var(--primary)]/0 via-transparent to-[color:var(--accent)]/0 group-hover:from-[color:var(--primary)]/5 group-hover:to-[color:var(--accent)]/5 transition-colors duration-300 pointer-events-none" />

                  <div>
                    {/* Icon Container */}
                    <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${card.accent} text-white shadow-md shadow-indigo-500/20 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon size={24} />
                    </div>

                    {/* Title */}
                    <h3 className="mt-5 text-lg font-bold text-[color:var(--foreground)] font-display group-hover:text-[color:var(--primary)] transition-colors">
                      {card.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[color:var(--muted-foreground)]">
                      {card.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* BOTTOM CTA CONTAINER INSIDE THIS SECTION */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 relative overflow-hidden rounded-3xl bg-gradient-to-r from-[color:var(--foreground)] via-slate-900 to-indigo-950 p-8 sm:p-12 lg:p-16 text-center text-white shadow-2xl"
        >
          {/* Glowing Accents Inside CTA */}
          <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-[color:var(--primary)]/30 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-[color:var(--accent)]/30 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-2xl">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-[-0.02em] font-display">
              Ready to modernize your business?
            </h3>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              Join thousands of ambitious business owners operating smarter, faster, and with complete financial clarity using ProfitFlow.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row justify-center items-center">
              <Button href="/pricing" className="min-w-[180px] bg-[color:var(--primary)] text-white hover:bg-[color:var(--primary)]/90 shadow-lg shadow-indigo-500/30">
                Start Free Trial
                <ArrowRight size={16} className="ml-2" />
              </Button>
              <Button href="/features" variant="secondary" className="min-w-[180px] border-slate-700 bg-slate-800/80 text-white hover:border-slate-500 hover:text-white">
                Explore Features
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
