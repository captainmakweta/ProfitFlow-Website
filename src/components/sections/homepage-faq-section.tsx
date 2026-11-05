"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ChevronDown,
  HelpCircle,
  BookOpen,
  FileText,
  MessageCircle,
  ArrowRight,
  LifeBuoy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { externalLinks } from "@/config/external-links";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const allFaqs: FaqItem[] = [
  {
    id: "what-is-profitflow",
    question: "What is ProfitFlow?",
    answer: "ProfitFlow is a complete, all-in-one business operating software designed to manage inventory tracking, sales POS, expenses, customer CRM, employee permissions, and financial reporting from one modern platform.",
  },
  {
    id: "who-is-it-for",
    question: "Who is ProfitFlow designed for?",
    answer: "ProfitFlow is built for ambitious businesses including retailers, wholesalers, supermarkets, pharmacies, restaurants, hardware stores, electronic shops, and service providers looking to streamline operations.",
  },
  {
    id: "multiple-devices",
    question: "Can I use ProfitFlow on multiple devices?",
    answer: "Yes! ProfitFlow synchronizes seamlessly across smartphones, tablets, laptops, and desktop computers in real time, so your team can work together anywhere.",
  },
  {
    id: "works-offline",
    question: "Does ProfitFlow work offline?",
    answer: "ProfitFlow is a cloud-based app and works best with an internet connection, because your records are stored in the cloud. Contact support if you have questions about using ProfitFlow with a weak or unreliable connection.",
  },
  {
    id: "data-secure",
    question: "Is my business data secure?",
    answer: "ProfitFlow uses cloud infrastructure and access controls to help protect business information. No online service can guarantee absolute security, so users should also protect their credentials and devices.",
  },
  {
    id: "add-employees",
    question: "Can I add employees?",
    answer: "Yes. You can create individual staff profiles, assign granular role permissions (cashier, manager, store admin), track register clock-ins, and calculate sales commissions accurately.",
  },
  {
    id: "manage-branches",
    question: "Can I manage multiple branches?",
    answer: "Yes. ProfitFlow supports multi-branch and multi-warehouse management so you can monitor stock levels, inventory transfers, and sales velocity across all business locations.",
  },
  {
    id: "cloud-sync",
    question: "How does cloud synchronization work?",
    answer: "ProfitFlow automatically mirrors transactions and stock updates to the cloud in real-time in the background, ensuring all connected devices have identical, live data without delay.",
  },
  {
    id: "upgrade-later",
    question: "Can I upgrade my subscription later?",
    answer: "Yes! You can switch between monthly, quarterly, semi-annual, or annual plans anytime with zero friction directly from your account settings.",
  },
  {
    id: "cancel-anytime",
    question: "Can I cancel anytime?",
    answer: "Yes. Plans are prepaid and never renew automatically, so there is no lock-in and no cancellation penalty. Your plan simply ends on its end date unless you choose to pay again.",
  },
  {
    id: "auto-backup",
    question: "Does ProfitFlow automatically back up my data?",
    answer: "ProfitFlow is cloud-based, so supported business records are not tied to a single phone or computer. Verified backup and recovery details will be published as the production infrastructure is finalized.",
  },
  {
    id: "export-reports",
    question: "Can I export reports?",
    answer: "ProfitFlow includes Profit & Loss, sales, stock, purchases, expenses, customer and employee reports. Receipts can be printed or saved as PDF. Contact support if you need a specific export format.",
  },
  {
    id: "print-receipts",
    question: "Can I print receipts?",
    answer: "Yes. ProfitFlow supports thermal Bluetooth/USB receipt printers, standard desktop printers, and instant digital SMS or Email receipts for customers.",
  },
  {
    id: "future-updates",
    question: "Will more features be added in future updates?",
    answer: "Yes! All subscription plans include continuous free software updates and new feature rollouts automatically without any extra charges.",
  },
  {
    id: "contact-support",
    question: "How do I contact support?",
    answer: "You can reach our dedicated support team via WhatsApp, Email, or Phone directly from your app or by visiting our Support Center.",
  },
];

const supportCards = [
  {
    title: "Getting Started",
    description: "Short onboarding guide to set up your business, inventory catalog, and staff registers in under 10 minutes.",
    icon: BookOpen,
    href: "/support",
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    title: "Documentation",
    description: "Learn how every feature, report, POS setting, and multi-branch inventory workflow functions step-by-step.",
    icon: FileText,
    href: "/support",
    gradient: "from-indigo-500 to-purple-600",
  },
  {
    title: "Contact Support",
    description: "Reach our dedicated team via direct Email and WhatsApp support available for urgent business assistance.",
    icon: MessageCircle,
    href: "/contact",
    gradient: "from-purple-500 to-pink-600",
  },
];

export function HomepageFAQSection() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaqId, setOpenFaqId] = useState<string | null>("what-is-profitflow");

  // Filter FAQs based on search query
  const filteredFaqs = useMemo(() => {
    if (!searchQuery.trim()) return allFaqs;
    const query = searchQuery.toLowerCase().trim();
    return allFaqs.filter(
      (item) =>
        item.question.toLowerCase().includes(query) ||
        item.answer.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  // Split FAQs into 2 balanced columns for desktop/tablet
  const col1Faqs = useMemo(() => {
    return filteredFaqs.filter((_, idx) => idx % 2 === 0);
  }, [filteredFaqs]);

  const col2Faqs = useMemo(() => {
    return filteredFaqs.filter((_, idx) => idx % 2 === 1);
  }, [filteredFaqs]);

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[color:var(--surface-muted)] via-white to-slate-50 py-20 sm:py-28 lg:py-36 border-b border-[color:var(--border)]">
      {/* Soft Glow Background Accents */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[15%] left-[10%] h-[450px] w-[450px] rounded-full bg-[radial-gradient(circle_at_center,rgba(91,91,214,0.1),transparent_70%)] blur-3xl" />
        <div className="absolute bottom-[15%] right-[10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.08),transparent_70%)] blur-3xl" />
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
            <HelpCircle size={16} className="text-[color:var(--primary)]" />
            Frequently Asked Questions
          </div>

          <h2 className="mt-5 text-3xl font-extrabold tracking-[-0.03em] text-[color:var(--foreground)] sm:text-4xl lg:text-5xl font-display leading-[1.15]">
            Everything you need to know before getting started.
          </h2>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[color:var(--muted-foreground)] max-w-2xl mx-auto">
            We&apos;ve answered the most common questions about ProfitFlow to help you get started with confidence.
          </p>
        </motion.div>

        {/* SEARCH BOX ABOVE FAQ */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 mx-auto max-w-xl relative"
        >
          <div className="relative flex items-center">
            <Search size={20} className="absolute left-4 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search frequently asked questions..."
              className="w-full rounded-2xl border border-slate-200/90 bg-white/90 py-3.5 pl-12 pr-4 text-sm text-[color:var(--foreground)] placeholder:text-slate-400 shadow-lg shadow-indigo-950/5 backdrop-blur-xl focus:border-[color:var(--primary)] focus:outline-none focus:ring-2 focus:ring-[color:var(--primary)]/20 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 text-xs font-semibold text-slate-400 hover:text-slate-600 bg-slate-100 rounded-full px-2 py-0.5"
              >
                Clear
              </button>
            )}
          </div>
          {searchQuery && (
            <p className="mt-2 text-xs text-center text-slate-500 font-medium">
              Found {filteredFaqs.length} {filteredFaqs.length === 1 ? "result" : "results"} matching &ldquo;{searchQuery}&rdquo;
            </p>
          )}
        </motion.div>

        {/* FAQ ACCORDION GRID */}
        {/* Desktop & Tablet: 2 Column Layout, Mobile: 1 Column */}
        <div className="mt-12">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12 bg-white/80 rounded-3xl border border-slate-200">
              <LifeBuoy size={40} className="mx-auto text-slate-400 mb-3" />
              <p className="text-base font-bold text-slate-800">No matching questions found</p>
              <p className="text-xs text-slate-500 mt-1">Try searching with a different keyword or contact our support team.</p>
              <Button href="/contact" variant="secondary" className="mt-4 text-xs">
                Contact Support
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
              {/* Column 1 */}
              <div className="space-y-4">
                {col1Faqs.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <motion.div
                      key={faq.id}
                      layout
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                        isOpen
                          ? "border-[color:var(--primary)]/50 bg-white shadow-md ring-1 ring-[color:var(--primary)]/20"
                          : "border-slate-200/80 bg-white/80 shadow-xs hover:border-slate-300 hover:bg-white"
                      }`}
                    >
                      <button
                        onClick={() => toggleFaq(faq.id)}
                        className="flex w-full items-center justify-between p-5 text-left text-sm font-bold text-[color:var(--foreground)] hover:text-[color:var(--primary)] transition-colors focus-visible:outline-none"
                        aria-expanded={isOpen}
                      >
                        <span className="pr-4">{faq.question}</span>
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
                    </motion.div>
                  );
                })}
              </div>

              {/* Column 2 */}
              <div className="space-y-4">
                {col2Faqs.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <motion.div
                      key={faq.id}
                      layout
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                        isOpen
                          ? "border-[color:var(--primary)]/50 bg-white shadow-md ring-1 ring-[color:var(--primary)]/20"
                          : "border-slate-200/80 bg-white/80 shadow-xs hover:border-slate-300 hover:bg-white"
                      }`}
                    >
                      <button
                        onClick={() => toggleFaq(faq.id)}
                        className="flex w-full items-center justify-between p-5 text-left text-sm font-bold text-[color:var(--foreground)] hover:text-[color:var(--primary)] transition-colors focus-visible:outline-none"
                        aria-expanded={isOpen}
                      >
                        <span className="pr-4">{faq.question}</span>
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
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* EXTRA HELP AREA: THREE SUPPORT CARDS BELOW FAQ */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 grid gap-6 grid-cols-1 md:grid-cols-3"
        >
          {supportCards.map((card) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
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
                <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white/90 p-6 shadow-md backdrop-blur-xl hover:border-[color:var(--primary)]/40 hover:shadow-xl transition-all duration-300">
                  {/* Glassmorphic Gradient Aura */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[color:var(--primary)]/0 via-transparent to-[color:var(--accent)]/0 group-hover:from-[color:var(--primary)]/5 group-hover:to-[color:var(--accent)]/5 transition-colors duration-300 pointer-events-none" />

                  <div>
                    <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${card.gradient} text-white shadow-md shadow-indigo-500/20 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon size={24} />
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-[color:var(--foreground)] font-display group-hover:text-[color:var(--primary)] transition-colors">
                      {card.title}
                    </h3>

                    <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[color:var(--muted-foreground)]">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <Button
                      href={card.href}
                      variant="secondary"
                      className="w-full text-xs font-semibold group-hover:border-[color:var(--primary)] group-hover:text-[color:var(--primary)]"
                    >
                      Explore {card.title}
                      <ArrowRight size={14} className="ml-1.5" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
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
              Still have questions?
            </h3>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              Our team is ready to help you get set up and answer any specific questions about your business workflow.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row justify-center items-center">
              <Button href="/support" className="min-w-[180px] bg-[color:var(--primary)] text-white hover:bg-[color:var(--primary)]/90 shadow-lg shadow-indigo-500/30">
                Contact Support
                <ArrowRight size={16} className="ml-2" />
              </Button>
              <Button href={externalLinks.webApp} variant="secondary" className="min-w-[180px] border-slate-700 bg-slate-800/80 text-white hover:border-slate-500 hover:text-white">
                Start Free Trial
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
