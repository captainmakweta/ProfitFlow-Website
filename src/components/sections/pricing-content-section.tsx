"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Check,
  ArrowRight,
  ShieldCheck,
  ChevronDown,
  CreditCard,
  RefreshCw,
  Lock,
  Layers,
  HelpCircle,
  Headphones,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Zap,
  Building2,
  DollarSign,
  Gift,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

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
      "Unlimited inventory",
      "Unlimited sales",
      "Reports & analytics",
      "Employee management",
      "Customer management",
      "Cloud synchronization",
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
      "Single store branch",
      "Multi-device sync",
      "Offline register support",
      "Encrypted cloud backups",
      "Standard customer support",
      "Free future updates",
    ],
  },
  {
    id: "quarterly",
    name: "Quarterly",
    billing: "Billed Every 3 Months",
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
      "Free future updates",
    ],
  },
  {
    id: "semi-annual",
    name: "6 Months",
    billing: "Billed Every 6 Months",
    price: "TZS 50,000",
    badge: "Best Value",
    buttonText: "Choose Semi-Annual",
    features: [
      "Full access to every feature",
      "Savings vs monthly plan",
      "Multi-device sync",
      "Offline register support",
      "Encrypted cloud backups",
      "Priority customer support",
      "Free future updates",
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
      "Maximum yearly savings",
      "Multi-device sync",
      "Offline register support",
      "Encrypted cloud backups",
      "VIP 24/7 dedicated support",
      "Free future updates",
    ],
  },
];

const includedFeatures = [
  "Inventory Management",
  "Sales & POS",
  "Customers",
  "Suppliers",
  "Employees",
  "Expenses",
  "Business Reports",
  "Cloud Backup",
  "Offline Support",
  "Multi-device Access",
  "Secure Authentication",
  "Future Updates",
];

const whyPricingCards = [
  {
    title: "Affordable for small businesses",
    description: "Low, transparent pricing tailored so small retail shops, pharmacies, and restaurants can operate professionally.",
    icon: DollarSign,
    accent: "from-blue-500 to-indigo-600",
  },
  {
    title: "No hidden costs",
    description: "Pay the clear subscription price with zero transaction commissions, surprise add-ons, or setup charges.",
    icon: Lock,
    accent: "from-indigo-500 to-purple-600",
  },
  {
    title: "Everything included",
    description: "No tier locking or restricted modules. You get 100% full access to all features from your first day.",
    icon: Gift,
    accent: "from-purple-500 to-pink-600",
  },
  {
    title: "Built to grow with your business",
    description: "Scale seamlessly from one checkout register to multi-location chain stores without switching software.",
    icon: Building2,
    accent: "from-cyan-500 to-blue-600",
  },
];

const paymentInfoItems = [
  {
    title: "14-Day Free Trial",
    description: "Test all features risk-free with zero commitment or credit card required.",
    icon: Sparkles,
  },
  {
    title: "Subscription starts after trial",
    description: "Your paid subscription only begins when your 14-day trial period finishes.",
    icon: CheckCircle2,
  },
  {
    title: "Secure Online Payments",
    description: "Mobile Money (M-Pesa, Tigo Pesa, Airtel Money) and Card payments protected with SSL.",
    icon: CreditCard,
  },
  {
    title: "Subscription Renewal",
    description: "Flexible renewal notifications keep your business operating continuously without interruption.",
    icon: RefreshCw,
  },
  {
    title: "Upgrade Anytime",
    description: "Seamlessly switch between monthly, quarterly, or annual plans whenever your business grows.",
    icon: Layers,
  },
];

const pricingFaqs = [
  {
    question: "Can I cancel anytime?",
    answer: "Yes, absolutely. You can cancel your subscription at any time directly from your dashboard with no lock-in contracts or cancellation fees.",
  },
  {
    question: "Can I upgrade later?",
    answer: "Yes! You can switch from monthly to quarterly, semi-annual, or annual plans anytime. Unused subscription time is automatically credited.",
  },
  {
    question: "Do all plans include every feature?",
    answer: "Yes! Every ProfitFlow plan gives you 100% complete access to inventory, sales POS, expenses, reports, employees, and cloud backup.",
  },
  {
    question: "How long is the free trial?",
    answer: "The free trial lasts 14 full days. You get unrestricted access to every single feature with no credit card required to sign up.",
  },
  {
    question: "What payment methods are supported?",
    answer: "We support Mobile Money (M-Pesa, Tigo Pesa, Airtel Money, HaloPesa), Visa, Mastercard, and direct bank transfer.",
  },
  {
    question: "Will I lose my data if my subscription expires?",
    answer: "No. Your business data remains safely stored and encrypted in the cloud. When you renew, your records and stock counts are restored instantly.",
  },
];

export function PricingContentSection() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [mobilePlanIndex, setMobilePlanIndex] = useState<number>(2); // Default to Most Popular (index 2)

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const activeMobilePlan = pricingPlans[mobilePlanIndex];

  return (
    <div className="relative overflow-hidden bg-white">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/50 via-white to-slate-50 py-20 sm:py-28 lg:py-36 border-b border-[color:var(--border)]">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[10%] left-[10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_at_center,rgba(91,91,214,0.15),transparent_70%)] blur-3xl" />
          <div className="absolute bottom-[10%] right-[10%] h-[550px] w-[550px] rounded-full bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.1),transparent_70%)] blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[color:var(--primary)]/20 bg-[color:var(--primary)]/10 px-4 py-1.5 text-xs sm:text-sm font-semibold text-[color:var(--primary)] shadow-xs backdrop-blur-md">
              <Sparkles size={16} className="text-[color:var(--primary)] animate-pulse" />
              Simple, Transparent Pricing
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-[-0.03em] text-[color:var(--foreground)] sm:text-5xl lg:text-6xl font-display leading-[1.12]">
              One platform. Simple pricing.
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[color:var(--muted-foreground)] max-w-2xl mx-auto">
              Whether you&apos;re just starting or managing multiple business locations, ProfitFlow offers affordable pricing with every feature included.
            </p>

            <div className="mt-4 flex items-center justify-center gap-4 text-xs sm:text-sm font-semibold text-[color:var(--primary)]">
              <span>✓ No hidden fees</span>
              <span>•</span>
              <span>✓ No complicated plans</span>
            </div>
          </motion.div>

          {/* DESKTOP 5 PRICING CARDS */}
          <div className="hidden md:grid mt-14 gap-4 grid-cols-2 lg:grid-cols-5 items-stretch text-left">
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

                  <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <Button
                      href="/pricing"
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

          {/* MOBILE PRICING CAROUSEL */}
          <div className="block md:hidden mt-10 text-left">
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
                    <Button href="/pricing" className="w-full">
                      {activeMobilePlan.buttonText}
                    </Button>
                  </div>
                </motion.div>
              </AnimatePresence>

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
        </div>
      </section>

      {/* 2. WHAT'S INCLUDED SECTION */}
      <section className="py-20 sm:py-28 lg:py-36 bg-white border-b border-[color:var(--border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-xs font-bold text-[color:var(--primary)] uppercase tracking-wider">
              Comprehensive Feature Set
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[color:var(--foreground)] sm:text-4xl lg:text-5xl font-display">
              What&apos;s Included in Every Plan
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[color:var(--muted-foreground)]">
              No hidden paywalls or module locks. Every subscription gives you full access to all tools.
            </p>
          </motion.div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-3 max-w-4xl mx-auto">
            {includedFeatures.map((feat) => (
              <span
                key={feat}
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200/90 bg-slate-50/80 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 shadow-2xs backdrop-blur-md hover:border-[color:var(--primary)]/40 hover:bg-white transition-all"
              >
                <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                {feat}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHY OUR PRICING (4 Explanation Cards) */}
      <section className="py-20 sm:py-28 lg:py-36 bg-slate-50/60 border-b border-[color:var(--border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-xs font-bold text-[color:var(--primary)] uppercase tracking-wider">
              Pricing Philosophy
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[color:var(--foreground)] sm:text-4xl lg:text-5xl font-display">
              Why Our Pricing?
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[color:var(--muted-foreground)]">
              Designed around trust, affordability, and zero surprises for growing businesses.
            </p>
          </motion.div>

          <div className="mt-14 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {whyPricingCards.map((card) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  whileHover={prefersReducedMotion ? {} : { y: -6, scale: 1.02 }}
                >
                  <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white/90 p-6 shadow-md backdrop-blur-xl hover:border-[color:var(--primary)]/40 hover:shadow-xl transition-all duration-300">
                    <div>
                      <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${card.accent} text-white shadow-md group-hover:scale-110 transition-transform`}>
                        <Icon size={24} />
                      </div>
                      <h3 className="mt-5 text-lg font-bold text-[color:var(--foreground)] font-display group-hover:text-[color:var(--primary)] transition-colors">
                        {card.title}
                      </h3>
                      <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[color:var(--muted-foreground)]">
                        {card.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. PAYMENT INFORMATION STRIP */}
      <section className="py-20 sm:py-28 lg:py-36 bg-white border-b border-[color:var(--border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-xs font-bold text-[color:var(--primary)] uppercase tracking-wider">
              Transparent Details
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[color:var(--foreground)] sm:text-4xl lg:text-5xl font-display">
              Payment & Subscription Terms
            </h2>
          </motion.div>

          <div className="mt-12 grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
            {paymentInfoItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200/90 bg-slate-50/60 p-5 text-center flex flex-col items-center justify-between shadow-2xs hover:bg-white hover:shadow-md transition-all"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[color:var(--primary)]/10 text-[color:var(--primary)] mb-3">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[color:var(--foreground)] font-display">{item.title}</h3>
                    <p className="text-xs text-[color:var(--muted-foreground)] mt-1.5 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-20 sm:py-28 lg:py-36 bg-slate-50/50 border-b border-[color:var(--border)]">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[color:var(--primary)] uppercase tracking-wider mb-2">
              <HelpCircle size={14} />
              Pricing Questions
            </div>
            <h2 className="text-3xl font-extrabold text-[color:var(--foreground)] font-display sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {pricingFaqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all overflow-hidden"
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
        </div>
      </section>

      {/* 6. ENTERPRISE / CUSTOM SOLUTIONS SECTION */}
      <section className="py-20 sm:py-28 lg:py-36 bg-gradient-to-r from-[color:var(--foreground)] via-slate-900 to-indigo-950 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold text-indigo-300 backdrop-blur-md mb-4">
              <Building2 size={16} />
              Enterprise & Custom Chains
            </div>

            <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl font-display">
              Need a custom solution?
            </h2>

            <p className="mt-4 text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Contact our team if your organization requires custom deployment, onboarding assistance, or enterprise support across multiple store branches.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row justify-center items-center">
              <Button href="/contact" className="min-w-[180px] bg-[color:var(--primary)] text-white hover:bg-[color:var(--primary)]/90 shadow-lg shadow-indigo-500/30">
                Contact Sales
                <ArrowRight size={16} className="ml-2" />
              </Button>
              <Button href="/support" variant="secondary" className="min-w-[180px] border-slate-700 bg-slate-800/80 text-white hover:border-slate-500 hover:text-white">
                <Headphones size={16} className="mr-2" />
                Contact Support
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
