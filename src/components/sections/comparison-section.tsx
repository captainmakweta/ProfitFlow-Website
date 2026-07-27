"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const comparisonData = [
  {
    feature: "Real-time Inventory Tracking",
    profitflow: true,
    excel: false,
    pos: false,
    paper: false,
  },
  {
    feature: "Automated Stock Alerts",
    profitflow: true,
    excel: false,
    pos: false,
    paper: false,
  },
  {
    feature: "Multi-channel Sales Integration",
    profitflow: true,
    excel: false,
    pos: false,
    paper: false,
  },
  {
    feature: "Customer Analytics",
    profitflow: true,
    excel: false,
    pos: false,
    paper: false,
  },
  {
    feature: "Automated Reports",
    profitflow: true,
    excel: false,
    pos: false,
    paper: false,
  },
  {
    feature: "Automated Business Insights",
    profitflow: true,
    excel: false,
    pos: false,
    paper: false,
  },
  {
    feature: "Multi-branch Management",
    profitflow: true,
    excel: false,
    pos: false,
    paper: false,
  },
  {
    feature: "Employee Management",
    profitflow: true,
    excel: false,
    pos: false,
    paper: false,
  },
  {
    feature: "Cloud Backup & Security",
    profitflow: true,
    excel: true,
    pos: false,
    paper: false,
  },
  {
    feature: "Offline Access",
    profitflow: true,
    excel: true,
    pos: true,
    paper: true,
  },
];

export function ComparisonSection() {
  const prefersReducedMotion = usePrefersReducedMotion();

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

  const rowVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[color:var(--surface-muted)] to-white py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mb-12 text-center sm:mb-16"
        >
          <motion.h2
            variants={prefersReducedMotion ? {} : rowVariants}
            className="text-4xl font-semibold tracking-[-0.03em] text-[color:var(--foreground)] sm:text-5xl"
          >
            Why Choose ProfitFlow?
          </motion.h2>
          <motion.p
            variants={prefersReducedMotion ? {} : rowVariants}
            className="mt-4 text-lg text-[color:var(--muted-foreground)]"
          >
            Compare us to other solutions and see the difference.
          </motion.p>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={prefersReducedMotion ? {} : containerVariants}
          className="overflow-x-auto rounded-2xl border border-[color:var(--border)] bg-white shadow-[var(--shadow-md)]"
        >
          <table className="w-full">
            <thead>
              <tr className="border-b border-[color:var(--border)] bg-[color:var(--surface-muted)]">
                <th className="px-6 py-4 text-left text-sm font-semibold text-[color:var(--foreground)]">
                  Feature
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-[color:var(--primary)]">
                  ProfitFlow
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-[color:var(--muted-foreground)]">
                  Excel
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-[color:var(--muted-foreground)]">
                  Traditional POS
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-[color:var(--muted-foreground)]">
                  Paper Records
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[color:var(--border)]">
              {comparisonData.map((row) => (
                <motion.tr
                  key={row.feature}
                  variants={prefersReducedMotion ? {} : rowVariants}
                  className="hover:bg-[color:var(--surface-muted)] transition-colors duration-150"
                >
                  <td className="px-6 py-4 text-sm font-medium text-[color:var(--foreground)]">
                    {row.feature}
                  </td>
                  <td className="px-6 py-4 text-center">
                    {row.profitflow ? (
                      <Check size={20} className="mx-auto text-[color:var(--success)]" />
                    ) : (
                      <X size={20} className="mx-auto text-[color:var(--danger)]" />
                    )}
                  </td>
                  <td className="px-6 py-4 text-center">
                    {row.excel ? (
                      <Check size={20} className="mx-auto text-[color:var(--success)]" />
                    ) : (
                      <X size={20} className="mx-auto text-[color:var(--danger)]" />
                    )}
                  </td>
                  <td className="px-6 py-4 text-center">
                    {row.pos ? (
                      <Check size={20} className="mx-auto text-[color:var(--success)]" />
                    ) : (
                      <X size={20} className="mx-auto text-[color:var(--danger)]" />
                    )}
                  </td>
                  <td className="px-6 py-4 text-center">
                    {row.paper ? (
                      <Check size={20} className="mx-auto text-[color:var(--success)]" />
                    ) : (
                      <X size={20} className="mx-auto text-[color:var(--danger)]" />
                    )}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}
