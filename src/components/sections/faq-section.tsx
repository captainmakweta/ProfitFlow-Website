"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const faqs = [
  {
    question: "What industries does ProfitFlow serve?",
    answer:
      "ProfitFlow is built for retail shops, wholesalers, hardware stores, supermarkets, pharmacies, electronics stores, restaurants, fashion stores, automotive shops, construction suppliers, and general businesses. Our flexible platform adapts to your specific business needs.",
  },
  {
    question: "Can I use ProfitFlow offline?",
    answer:
      "Yes! ProfitFlow supports offline mode, allowing you to continue working even without an internet connection. Data syncs automatically when you're back online.",
  },
  {
    question: "How secure is my data?",
    answer:
      "ProfitFlow is designed around authenticated access, encrypted web connections, careful permissions, and secure development practices. Specific production controls are documented on our Security page as they are verified.",
  },
  {
    question: "Can I manage multiple branches?",
    answer:
      "Absolutely. ProfitFlow's multi-branch management feature allows you to oversee inventory, sales, and operations across all your locations from one dashboard.",
  },
  {
    question: "How do Business Insights work in ProfitFlow?",
    answer:
      "ProfitFlow automatically aggregates your sales, inventory, expense, and employee telemetry to give you clear financial reports, profit margin analyses, and low-stock alerts without manual calculation.",
  },
  {
    question: "How much does ProfitFlow cost?",
    answer:
      "We offer flexible pricing plans starting with a free trial, so you can experience ProfitFlow before committing. Visit our pricing page to see all available plans.",
  },
  {
    question: "Do you offer customer support?",
    answer:
      "Yes, we provide comprehensive customer support including documentation, video tutorials, email support, and dedicated account management for enterprise customers.",
  },
  {
    question: "Can I integrate ProfitFlow with other tools?",
    answer:
      "ProfitFlow integrates with popular payment gateways, accounting software, and e-commerce platforms. Visit our integrations page to see all available connections.",
  },
];

function AccordionItem({
  question,
  answer,
  isOpen,
  onClick,
  index,
  prefersReducedMotion,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
  index: number;
  prefersReducedMotion: boolean;
}) {
  return (
    <motion.div
      initial={prefersReducedMotion ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={
        prefersReducedMotion
          ? {}
          : {
              hidden: { opacity: 0, y: 12 },
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.4,
                  delay: index * 0.05,
                  ease: [0.22, 1, 0.36, 1] as const,
                },
              },
            }
      }
      className="border-b border-[color:var(--border)] last:border-b-0"
    >
      <button
        onClick={onClick}
        className="flex w-full items-center justify-between px-6 py-4 text-left hover:bg-[color:var(--surface-muted)] transition-colors duration-200 sm:py-5"
      >
        <span className="text-base font-semibold text-[color:var(--foreground)] sm:text-lg">
          {question}
        </span>
        <ChevronDown
          size={20}
          className="flex-shrink-0 text-[color:var(--primary)] transition-transform duration-300"
          style={{
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
          }}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={prefersReducedMotion ? "visible" : "hidden"}
            animate="visible"
            exit={prefersReducedMotion ? "visible" : "hidden"}
            variants={
              prefersReducedMotion
                ? {}
                : {
                    hidden: { opacity: 0, height: 0 },
                    visible: {
                      opacity: 1,
                      height: "auto",
                      transition: {
                        duration: 0.3,
                        ease: [0.22, 1, 0.36, 1] as const,
                      },
                    },
                  }
            }
            className="overflow-hidden"
          >
            <div className="bg-[color:var(--surface-muted)]/50 px-6 py-4 text-[color:var(--muted-foreground)] sm:py-5">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function FAQSection() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-12 text-center sm:mb-16"
        >
          <motion.h2
            variants={
              prefersReducedMotion
                ? {}
                : {
                    hidden: { opacity: 0, y: 20 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                    },
                  }
            }
            className="text-4xl font-semibold tracking-[-0.03em] text-[color:var(--foreground)] sm:text-5xl"
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.p
            variants={
              prefersReducedMotion
                ? {}
                : {
                    hidden: { opacity: 0, y: 20 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] as const },
                    },
                  }
            }
            className="mt-4 text-lg text-[color:var(--muted-foreground)]"
          >
            Find answers to common questions about ProfitFlow.
          </motion.p>
        </motion.div>

        <motion.div
          variants={prefersReducedMotion ? {} : containerVariants}
          initial={prefersReducedMotion ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="overflow-hidden rounded-2xl border border-[color:var(--border)] bg-white shadow-[var(--shadow-md)]"
        >
          {faqs.map((faq, index) => (
            <AccordionItem
              key={faq.question}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              index={index}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
