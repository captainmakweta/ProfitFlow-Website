"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  Sparkles,
  ArrowRight,
  HelpCircle,
  ChevronDown,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { externalLinks } from "@/config/external-links";

interface PricingPlan {
  id: string;
  name: string;
  billing: string;
  price: string;
  badge?: string;
  isPopular?: boolean;
  buttonText: string;
  features: string[];
}

const pricingPlans: PricingPlan[] = [
  {
    id: "trial",
    name: "14-Day Free Trial",
    billing: "Free Trial",
    price: "FREE",
    buttonText: "Start Free Trial",
    features: [
      "Full access to every feature",
      "No credit card required",
      "Cloud synchronization",
      "Unlimited products",
      "Unlimited sales",
      "Reports & analytics",
    ],
  },
  {
    id: "monthly",
    name: "Monthly",
    billing: "Billed Monthly",
    price: "TZS 10,000",
    buttonText: "Choose Monthly",
    features: [
      "Full access to every feature",
      "Single branch license",
      "Multi-device sync",
      "Offline register support",
      "Encrypted cloud backups",
      "Standard support",
    ],
  },
  {
    id: "quarterly",
    name: "3 Months",
    billing: "Billed Quarterly",
    price: "TZS 30,000",
    badge: "Most Popular",
    isPopular: true,
    buttonText: "Choose Quarterly",
    features: [
      "Full access to every feature",
      "Priority feature updates",
      "Multi-device sync",
      "Offline register support",
      "Encrypted cloud backups",
      "Priority customer support",
    ],
  },
  {
    id: "semi-annual",
    name: "6 Months",
    billing: "Billed Semi-Annually",
    price: "TZS 50,000",
    badge: "Best Value",
    buttonText: "Choose Semi-Annual",
    features: [
      "Full access to every feature",
      "Savings over monthly plan",
      "Multi-device sync",
      "Offline register support",
      "Encrypted cloud backups",
      "Priority customer support",
    ],
  },
  {
    id: "annual",
    name: "Annual",
    billing: "Billed Yearly",
    price: "TZS 100,000",
    badge: "Maximum Savings",
    buttonText: "Choose Annual",
    features: [
      "Full access to every feature",
      "Maximum yearly cost savings",
      "Multi-device sync",
      "Offline register support",
      "Encrypted cloud backups",
      "Priority support",
    ],
  },
];

const includedFeatures = [
  "Inventory Management",
  "Sales & POS",
  "Customer Management",
  "Supplier Management",
  "Employee Management",
  "Expenses",
  "Reports & Analytics",
  "Multi-device Sync",
  "Offline Support",
  "Cloud Backup",
  "Business Insights",
];

const faqItems = [
  {
    question: "Can I cancel anytime?",
    answer: "Yes, absolutely. You can cancel your ProfitFlow subscription at any time directly from your dashboard with zero cancellation fees or penalties.",
  },
  {
    question: "Is my data safe?",
    answer: "ProfitFlow uses cloud infrastructure and access controls to help protect business records. No online service can guarantee absolute security, so users should also protect their credentials and devices.",
  },
  {
    question: "Can I upgrade later?",
    answer: "Yes! You can upgrade from monthly to quarterly or annual plans anytime. Unused time on your existing plan will automatically be credited.",
  },
  {
    question: "Do all plans include every feature?",
    answer: "Yes! Every ProfitFlow subscription tier gives you 100% complete access to all modules including inventory, sales POS, expenses, reports, employees, and cloud sync.",
  },
];

export function HomepagePricingSection() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [mobilePlanIndex, setMobilePlanIndex] = useState<number>(2); // Default to Most Popular (index 2)

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const activeMobilePlan = pricingPlans[mobilePlanIndex];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-indigo-50/20 to-[color:var(--surface-muted)] py-20 sm:py-28 lg:py-36 border-b border-[color:var(--border)]">
      {/* Background Soft Glow Accents */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[10%] right-[5%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_at_center,rgba(91,91,214,0.12),transparent_70%)] blur-3xl" />
        <div className="absolute bottom-[10%] left-[5%] h-[550px] w-[550px] rounded-full bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.1),transparent_70%)] blur-3xl" />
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
            Simple Pricing for Every Business
          </div>

          <h2 className="mt-5 text-3xl font-extrabold tracking-[-0.03em] text-[color:var(--foreground)] sm:text-4xl lg:text-5xl font-display leading-[1.15]">
            Choose the plan that fits your business.
          </h2>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[color:var(--muted-foreground)] max-w-2xl mx-auto">
            Start with a free trial, then choose a subscription that grows with your business. No hidden fees. Cancel anytime.
          </p>
        </motion.div>

        {/* DESKTOP & TABLET PRICING CARDS (Hidden on small mobile screens) */}
        <div className="hidden md:grid mt-14 gap-4 grid-cols-2 lg:grid-cols-5 items-stretch">
          {pricingPlans.map((plan, idx) => {
            const isPopular = plan.isPopular;
            return (
              <motion.div
                key={plan.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={
                  prefersReducedMotion
                    ? {}
                    : {
                        y: -8,
                        scale: isPopular ? 1.03 : 1.02,
                        transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
                      }
                }
                className={`relative flex flex-col justify-between rounded-3xl p-6 transition-all duration-300 ${
                  isPopular
                    ? "bg-gradient-to-b from-slate-900 via-slate-900 to-indigo-950 text-white shadow-2xl shadow-indigo-900/30 border-2 border-[color:var(--primary)] scale-[1.03] z-10"
                    : "bg-white/90 text-[color:var(--foreground)] border border-slate-200/90 shadow-lg backdrop-blur-xl hover:border-[color:var(--primary)]/50"
                }`}
              >
                {/* Popular / Value Badge */}
                {plan.badge && (
                  <div
                    className={`absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider shadow-md ${
                      isPopular
                        ? "bg-gradient-to-r from-[color:var(--primary)] to-[color:var(--accent)] text-white ring-2 ring-white/20"
                        : "bg-indigo-100 text-[color:var(--primary)] border border-indigo-200"
                    }`}
                  >
                    {plan.badge}
                  </div>
                )}

                <div>
                  {/* Plan Name & Billing */}
                  <div className="text-center pb-4 border-b border-slate-100 dark:border-slate-800">
                    <h3 className={`text-base font-bold font-display ${isPopular ? "text-white" : "text-[color:var(--foreground)]"}`}>
                      {plan.name}
                    </h3>
                    <p className={`text-[11px] mt-0.5 ${isPopular ? "text-indigo-200" : "text-[color:var(--muted-foreground)]"}`}>
                      {plan.billing}
                    </p>
                    <div className="mt-3">
                      <span className={`text-2xl lg:text-3xl font-extrabold tracking-tight font-display ${isPopular ? "text-white" : "text-[color:var(--foreground)]"}`}>
                        {plan.price}
                      </span>
                    </div>
                  </div>

                  {/* Plan Feature List */}
                  <ul className="mt-5 space-y-2.5">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2 text-xs">
                        <div className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                          isPopular ? "bg-indigo-500/20 text-emerald-400" : "bg-emerald-500/10 text-emerald-600"
                        }`}>
                          <Check size={11} strokeWidth={3} />
                        </div>
                        <span className={isPopular ? "text-slate-200" : "text-slate-600"}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Plan Button */}
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <Button
                    href={externalLinks.webApp}
                    variant={isPopular ? "primary" : "secondary"}
                    className={`w-full text-xs font-bold ${
                      isPopular
                        ? "bg-[color:var(--primary)] text-white hover:bg-[color:var(--primary)]/90 shadow-md shadow-indigo-500/30"
                        : "hover:border-[color:var(--primary)] hover:text-[color:var(--primary)]"
                    }`}
                  >
                    {plan.buttonText}
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* MOBILE CAROUSEL (Visible on Mobile screens < md) */}
        <div className="block md:hidden mt-10">
          <div className="relative mx-auto max-w-sm">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMobilePlan.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className={`relative flex flex-col justify-between rounded-3xl p-6 shadow-xl ${
                  activeMobilePlan.isPopular
                    ? "bg-slate-900 text-white border-2 border-[color:var(--primary)]"
                    : "bg-white text-[color:var(--foreground)] border border-slate-200"
                }`}
              >
                {activeMobilePlan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[color:var(--primary)] px-3 py-1 text-xs font-bold text-white uppercase tracking-wider">
                    {activeMobilePlan.badge}
                  </div>
                )}

                <div>
                  <div className="text-center pb-4 border-b border-slate-200 dark:border-slate-800">
                    <h3 className="text-xl font-bold font-display">{activeMobilePlan.name}</h3>
                    <p className="text-xs opacity-80 mt-1">{activeMobilePlan.billing}</p>
                    <p className="text-3xl font-extrabold mt-3 font-display">{activeMobilePlan.price}</p>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {activeMobilePlan.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2.5 text-xs sm:text-sm">
                        <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-500">
                          <Check size={13} strokeWidth={3} />
                        </div>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <Button href={externalLinks.webApp} className="w-full">
                    {activeMobilePlan.buttonText}
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Mobile Controls */}
            <div className="mt-6 flex items-center justify-between px-2">
              <button
                onClick={() => setMobilePlanIndex((prev) => (prev - 1 + pricingPlans.length) % pricingPlans.length)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-md"
                aria-label="Previous plan"
              >
                <ChevronLeft size={20} />
              </button>

              <div className="flex gap-2">
                {pricingPlans.map((p, idx) => (
                  <button
                    key={p.id}
                    onClick={() => setMobilePlanIndex(idx)}
                    className={`h-2.5 rounded-full transition-all ${
                      idx === mobilePlanIndex ? "w-6 bg-[color:var(--primary)]" : "w-2.5 bg-slate-300"
                    }`}
                    aria-label={`Select ${p.name}`}
                  />
                ))}
              </div>

              <button
                onClick={() => setMobilePlanIndex((prev) => (prev + 1) % pricingPlans.length)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-md"
                aria-label="Next plan"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* INCLUDED IN EVERY PAID PLAN FEATURE COMPARISON STRIP */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 rounded-3xl border border-slate-200/90 bg-white/90 p-6 sm:p-8 shadow-xl backdrop-blur-2xl"
        >
          <div className="text-center max-w-xl mx-auto mb-6">
            <h3 className="text-lg font-bold text-[color:var(--foreground)] font-display flex items-center justify-center gap-2">
              <CheckCircle2 size={20} className="text-emerald-500" />
              Included in Every Paid Plan
            </h3>
            <p className="text-xs text-[color:var(--muted-foreground)] mt-1">
              Zero tier locks or hidden add-on costs. You get complete operational power from day one.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {includedFeatures.map((feat) => (
              <span
                key={feat}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-slate-50/80 px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs backdrop-blur-md"
              >
                <Check size={13} className="text-emerald-500 stroke-[2.5]" />
                {feat}
              </span>
            ))}
          </div>
        </motion.div>

        {/* FAQ MINI SECTION (4 Questions in Elegant Accordion) */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 max-w-3xl mx-auto"
        >
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[color:var(--primary)] uppercase tracking-wider mb-2">
              <HelpCircle size={14} />
              Pricing FAQ
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[color:var(--foreground)] font-display">
              Frequently Asked Pricing Questions
            </h3>
          </div>

          <div className="space-y-3">
            {faqItems.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-slate-200/90 bg-white/90 shadow-xs transition-all overflow-hidden"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="flex w-full items-center justify-between p-5 text-left text-sm font-bold text-[color:var(--foreground)] hover:text-[color:var(--primary)] transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-slate-400 transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-[color:var(--primary)]" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                      >
                        <p className="px-5 pb-5 text-xs sm:text-sm leading-relaxed text-[color:var(--muted-foreground)] border-t border-slate-100 pt-3">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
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
          {/* Glowing Accents */}
          <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-[color:var(--primary)]/30 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-[color:var(--accent)]/30 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-2xl">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-[-0.02em] font-display">
              Start growing your business today.
            </h3>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              Try ProfitFlow risk-free for 14 days. No credit card required to get started.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row justify-center items-center">
              <Button href={externalLinks.webApp} className="min-w-[180px] bg-[color:var(--primary)] text-white hover:bg-[color:var(--primary)]/90 shadow-lg shadow-indigo-500/30">
                Start Free Trial
                <ArrowRight size={16} className="ml-2" />
              </Button>
              <Button href="/contact" variant="secondary" className="min-w-[180px] border-slate-700 bg-slate-800/80 text-white hover:border-slate-500 hover:text-white">
                Contact Sales
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
