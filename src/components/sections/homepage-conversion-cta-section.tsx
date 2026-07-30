"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Calendar,
  CheckCircle2,
  TrendingUp,
  Package,
  Zap,
  Lock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { externalLinks } from "@/config/external-links";

const trustItems = [
  "No Credit Card Required",
  "Secure Cloud Backup",
  "Cancel Anytime",
  "Works Across Devices",
];

const floatingCards = [
  {
    title: "Sales Today",
    value: "+$4,890.00",
    change: "+24% vs yesterday",
    icon: TrendingUp,
    position: "top-12 left-6 lg:left-12",
    delay: 0,
  },
  {
    title: "Inventory Status",
    value: "1,420 SKUs Synced",
    change: "Live Cloud Mirror",
    icon: Package,
    position: "bottom-16 right-6 lg:right-12",
    delay: 1.5,
  },
  {
    title: "POS Register #1",
    value: "Active & Secure",
    change: "256-bit Encrypted",
    icon: Lock,
    position: "top-20 right-8 lg:right-16",
    delay: 0.8,
  },
];

export function HomepageConversionCTASection() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 py-24 sm:py-32 lg:py-40 text-white border-b border-slate-800">
      {/* Background Soft Blue & Indigo Glowing Circles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[10%] left-[20%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_at_center,rgba(91,91,214,0.25),transparent_70%)] blur-3xl animate-pulse" />
        <div className="absolute bottom-[10%] right-[20%] h-[550px] w-[550px] rounded-full bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.2),transparent_70%)] blur-3xl" />
        
        {/* Subtle Grid Pattern Overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`,
            backgroundSize: `32px 32px`,
          }}
        />
      </div>

      {/* Floating Decorative Business Telemetry Cards (Desktop Only) */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none max-w-7xl mx-auto">
        {floatingCards.map((card) => {
          const CardIcon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={prefersReducedMotion ? { opacity: 0.8 } : { opacity: 0, y: 20 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 0.8 }
                  : {
                      opacity: [0.7, 0.9, 0.7],
                      y: [0, -12, 0],
                    }
              }
              transition={{
                duration: 6,
                delay: card.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className={`absolute ${card.position} w-56 rounded-2xl border border-white/15 bg-white/10 p-3.5 shadow-2xl backdrop-blur-xl z-10`}
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  <CardIcon size={16} />
                </div>
                <div>
                  <p className="text-[11px] font-medium text-slate-300">{card.title}</p>
                  <p className="text-sm font-bold text-white font-display">{card.value}</p>
                </div>
              </div>
              <div className="mt-2 pt-1.5 border-t border-white/10 flex items-center justify-between text-[10px] text-emerald-400 font-semibold">
                <span>{card.change}</span>
                <Zap size={10} className="fill-emerald-400" />
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="relative z-20 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Main Content Container */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-1.5 text-xs sm:text-sm font-semibold text-indigo-300 shadow-lg backdrop-blur-xl">
            <Sparkles size={16} className="text-indigo-400 animate-pulse" />
            Ready to Transform Your Business?
          </div>

          {/* Headline */}
          <h2 className="mt-6 text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl font-display leading-[1.12]">
            Run your entire business from one beautiful platform.
          </h2>

          {/* Supporting Text */}
          <p className="mt-6 text-base sm:text-lg lg:text-xl leading-relaxed text-slate-300 max-w-2xl mx-auto">
            Join businesses that are simplifying inventory, sales, expenses, employees, reports, and customer management with ProfitFlow. Start your free trial today and experience the future of business management.
          </p>

          {/* CTA BUTTONS ROW */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row justify-center items-center">
            {/* Primary CTA: Start 14-Day Free Trial */}
            <motion.div
              whileHover={prefersReducedMotion ? {} : { y: -3, scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className="w-full sm:w-auto"
            >
              <Button
                href={externalLinks.webApp}
                className="group relative w-full sm:w-auto min-w-[220px] rounded-full bg-gradient-to-r from-[color:var(--primary)] via-indigo-600 to-[color:var(--accent)] px-8 py-4 text-base font-bold text-white shadow-xl shadow-indigo-600/35 hover:shadow-2xl hover:shadow-indigo-500/50 transition-all duration-300"
              >
                <span>Start 14-Day Free Trial</span>
                <ArrowRight
                  size={18}
                  className="ml-2.5 transition-transform duration-300 group-hover:translate-x-1.5"
                />
              </Button>
            </motion.div>

            {/* Secondary CTA: Schedule a Demo */}
            <motion.div
              whileHover={prefersReducedMotion ? {} : { y: -3, scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className="w-full sm:w-auto"
            >
              <Button
                href="/contact"
                variant="secondary"
                className="w-full sm:w-auto min-w-[200px] rounded-full border border-slate-700 bg-slate-900/80 px-7 py-4 text-base font-semibold text-slate-200 hover:border-slate-500 hover:bg-slate-800 hover:text-white backdrop-blur-xl transition-all duration-300"
              >
                <Calendar size={18} className="mr-2 text-indigo-400" />
                <span>Schedule a Demo</span>
              </Button>
            </motion.div>
          </div>

          {/* SMALL TRUST ROW */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs sm:text-sm text-slate-300 font-medium"
          >
            {trustItems.map((item) => (
              <div key={item} className="inline-flex items-center gap-2">
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
