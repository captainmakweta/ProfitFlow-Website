"use client";

import { motion } from "framer-motion";
import {
  Store,
  Package,
  Hammer,
  ShoppingCart,
  Pill,
  Cpu,
  UtensilsCrossed,
  Shirt,
  Wrench,
  Construction,
  Briefcase,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const businessTypes = [
  { icon: Store, label: "Retail Shops" },
  { icon: Package, label: "Wholesalers" },
  { icon: Hammer, label: "Hardware Stores" },
  { icon: ShoppingCart, label: "Supermarkets" },
  { icon: Pill, label: "Pharmacies" },
  { icon: Cpu, label: "Electronics" },
  { icon: UtensilsCrossed, label: "Restaurants" },
  { icon: Shirt, label: "Fashion Stores" },
  { icon: Wrench, label: "Automotive Shops" },
  { icon: Construction, label: "Construction Suppliers" },
  { icon: Briefcase, label: "General Businesses" },
];

export function BusinessTypesSection() {
  const prefersReducedMotion = usePrefersReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
        delayChildren: 0,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-12 text-center sm:mb-16"
        >
          <motion.h2
            variants={prefersReducedMotion ? {} : itemVariants}
            className="text-4xl font-semibold tracking-[-0.03em] text-[color:var(--foreground)] sm:text-5xl"
          >
            Built for Every Business Type
          </motion.h2>
          <motion.p
            variants={prefersReducedMotion ? {} : itemVariants}
            className="mt-4 text-lg text-[color:var(--muted-foreground)]"
          >
            Whether you&apos;re a small shop or large enterprise, ProfitFlow adapts to your needs.
          </motion.p>
        </motion.div>

        <motion.div
          variants={prefersReducedMotion ? {} : containerVariants}
          initial={prefersReducedMotion ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {businessTypes.map((business) => {
            const Icon = business.icon;
            return (
              <motion.div
                key={business.label}
                variants={prefersReducedMotion ? {} : itemVariants}
              >
                <Card className="group relative flex h-full flex-col items-center gap-4 p-6 text-center hover:shadow-[var(--shadow-lg)] transition-shadow duration-300 cursor-pointer">
                  <div className="inline-flex items-center justify-center rounded-lg bg-[color:var(--primary)]/10 p-3 text-[color:var(--primary)] group-hover:bg-[color:var(--primary)]/20 transition-colors duration-300">
                    <Icon size={28} />
                  </div>
                  <p className="font-semibold text-[color:var(--foreground)]">
                    {business.label}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
