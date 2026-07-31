"use client";

import { motion } from "framer-motion";
import {
  Package,
  ShoppingCart,
  PieChart,
  Users,
  Truck,
  Users2,
  BarChart3,
  CloudCheck,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const homeFeatures = [
  {
    icon: Package,
    title: "Inventory Management",
    description: "Real-time stock tracking, barcode scanning, multi-location warehouse management, and automated low-stock alerts.",
    badge: "Real-Time Sync",
  },
  {
    icon: ShoppingCart,
    title: "Sales & POS",
    description: "Fast checkout terminal, multiple payment gateways, digital receipt printing, and instant transaction syncing.",
    badge: "Smart Terminal",
  },
  {
    icon: PieChart,
    title: "Expense Tracking",
    description: "Categorize business spending, track vendor payouts, scan digital receipts, and monitor cost variances in real time.",
    badge: "Cost Control",
  },
  {
    icon: Users,
    title: "Customer Management",
    description: "Detailed customer profiles, purchase history, loyalty rewards program, and customer retention insights.",
    badge: "Loyalty System",
  },
  {
    icon: Truck,
    title: "Supplier Management",
    description: "Streamline supplier purchase orders, vendor contacts, shipment tracking, and inventory restock schedules.",
    badge: "Vendor Hub",
  },
  {
    icon: Users2,
    title: "Employee Management",
    description: "Staff shift scheduling, clock-in attendance tracking, role-based permissions, and commission calculations.",
    badge: "Team Management",
  },
  {
    icon: BarChart3,
    title: "Reports & Analytics",
    description: "Comprehensive profit & loss summaries, sales performance trends, and tax-ready exportable financial reports.",
    badge: "P&L Reports",
  },
  {
    icon: CloudCheck,
    title: "Cloud Backup",
    description: "Cloud synchronization, multi-device access, and offline-friendly record handling for supported workflows.",
    badge: "Protected",
  },
];

export function HomepageFeaturesGrid() {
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
    <section className="relative overflow-hidden bg-gradient-to-b from-[color:var(--surface-muted)] via-white to-[color:var(--surface-muted)] py-20 sm:py-28 lg:py-32 border-b border-[color:var(--border)]">
      {/* Background Decorative Soft Gradients */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <div className="absolute left-[10%] top-[20%] h-80 w-80 rounded-full bg-[color:var(--primary)]/10 blur-3xl" />
        <div className="absolute right-[10%] bottom-[20%] h-96 w-96 rounded-full bg-[color:var(--accent)]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-[color:var(--foreground)] sm:text-4xl lg:text-5xl font-display leading-[1.15]">
            Everything your business needs in one platform.
          </h2>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[color:var(--muted-foreground)]">
            ProfitFlow helps businesses manage inventory, sales, customers, suppliers, employees, expenses, reports, and business performance from one beautiful, cloud-powered platform.
          </p>
        </motion.div>

        {/* Feature Grid - Desktop: 4 cols, Tablet: 2 cols, Mobile: 1 col */}
        <motion.div
          variants={prefersReducedMotion ? {} : containerVariants}
          initial={prefersReducedMotion ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-14 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
        >
          {homeFeatures.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={prefersReducedMotion ? {} : cardVariants}
                whileHover={
                  prefersReducedMotion
                    ? {}
                    : {
                        y: -6,
                        scale: 1.015,
                        transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
                      }
                }
              >
                <Card className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[color:var(--border)] bg-white/80 p-6 shadow-sm backdrop-blur-xl hover:border-[color:var(--primary)]/40 hover:shadow-[var(--shadow-lg)] transition-all duration-300">
                  {/* Subtle Top Gradient Aura on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[color:var(--primary)]/0 via-[color:var(--primary)]/0 to-[color:var(--accent)]/0 group-hover:from-[color:var(--primary)]/5 group-hover:to-[color:var(--accent)]/5 transition-colors duration-300 pointer-events-none" />

                  <div>
                    {/* Icon and Badge Header */}
                    <div className="flex items-center justify-between">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[color:var(--primary)]/10 to-[color:var(--accent)]/15 text-[color:var(--primary)] group-hover:bg-[color:var(--primary)] group-hover:text-white transition-colors duration-300 shadow-xs">
                        <Icon size={24} />
                      </div>
                      <span className="rounded-full border border-[color:var(--border)] bg-[color:var(--surface-muted)] px-2.5 py-1 text-[11px] font-semibold text-[color:var(--muted-foreground)] group-hover:border-[color:var(--primary)]/20 group-hover:text-[color:var(--primary)] transition-colors">
                        {feature.badge}
                      </span>
                    </div>

                    {/* Content */}
                    <h3 className="mt-5 text-lg font-bold text-[color:var(--foreground)] font-display group-hover:text-[color:var(--primary)] transition-colors">
                      {feature.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[color:var(--muted-foreground)]">
                      {feature.description}
                    </p>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
