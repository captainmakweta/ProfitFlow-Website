"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  BarChart3,
  Users,
  UserCheck,
  Receipt,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Lock,
  Smartphone,
  CheckCircle2,
} from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

interface ModuleData {
  id: string;
  name: string;
  badge: string;
  tagline: string;
  description: string;
  icon: React.ElementType;
  primaryImage: string;
  secondaryImage: string;
  phoneImage: string;
  highlights: string[];
}

const modules: ModuleData[] = [
  {
    id: "dashboard",
    name: "Dashboard",
    badge: "Live Telemetry",
    tagline: "Real-time business performance & key operational metrics",
    description: "Get a 360-degree real-time overview of daily sales, profit margins, active registers, and low-stock alerts in one unified view.",
    icon: LayoutDashboard,
    primaryImage: "/assets/screenshots/dashboard.png",
    secondaryImage: "/assets/screenshots/reports view.png",
    phoneImage: "/assets/screenshots/dashboard.png",
    highlights: ["Live revenue telemetry", "Instant low-stock alerts", "Daily profit velocity"],
  },
  {
    id: "inventory",
    name: "Inventory",
    badge: "Real-Time Sync",
    tagline: "Multi-location stock tracking & automated reorder alerts",
    description: "Manage thousands of SKUs across warehouses and store branches. Track stock levels, barcode scanning, and automated reorder points.",
    icon: Package,
    primaryImage: "/assets/screenshots/inventory.png",
    secondaryImage: "/assets/screenshots/inventory products.png",
    phoneImage: "/assets/screenshots/inventory.png",
    highlights: ["Multi-warehouse support", "Barcode SKU cataloging", "Batch & stock valuation"],
  },
  {
    id: "sales",
    name: "Sales",
    badge: "Smart POS",
    tagline: "Fast checkout terminal, payment processing & receipting",
    description: "Accelerate point-of-sale checkouts with digital payment integrations, split billing, customer tagging, and instant transaction syncing.",
    icon: ShoppingCart,
    primaryImage: "/assets/screenshots/sales.png",
    secondaryImage: "/assets/screenshots/selling product.png",
    phoneImage: "/assets/screenshots/sales receipts.png",
    highlights: ["Rapid register checkout", "Digital & SMS receipts", "Multi-payment gateway"],
  },
  {
    id: "reports",
    name: "Reports",
    badge: "P&L Intelligence",
    tagline: "Comprehensive P&L, sales performance & financial analytics",
    description: "Generate instant Profit & Loss statements, sales trend analysis, tax-ready financial exports, and register shift breakdowns.",
    icon: BarChart3,
    primaryImage: "/assets/screenshots/reports.png",
    secondaryImage: "/assets/screenshots/reports view 2.png",
    phoneImage: "/assets/screenshots/sales report.png",
    highlights: ["Automated P&L reports", "Sales trend analytics", "Tax-ready exports"],
  },
  {
    id: "customers",
    name: "Customers",
    badge: "CRM & Loyalty",
    tagline: "Detailed customer profiles, purchase history & retention",
    description: "Build strong customer relationships with detailed purchase histories, targeted loyalty points, and automated store credit management.",
    icon: Users,
    primaryImage: "/assets/screenshots/customers.png",
    secondaryImage: "/assets/screenshots/customers view.png",
    phoneImage: "/assets/screenshots/customers.png",
    highlights: ["Purchase history logs", "Loyalty rewards program", "Store credit tracking"],
  },
  {
    id: "employees",
    name: "Employees",
    badge: "Team Management",
    tagline: "Staff shift scheduling, role permissions & commission logs",
    description: "Control staff shift attendance, assign granular role permissions per register, and calculate sales commissions accurately.",
    icon: UserCheck,
    primaryImage: "/assets/screenshots/employees.png",
    secondaryImage: "/assets/screenshots/more.png",
    phoneImage: "/assets/screenshots/employees.png",
    highlights: ["Role-based permissions", "Register clock-in/out", "Commission calculation"],
  },
  {
    id: "expenses",
    name: "Expenses",
    badge: "Cost Control",
    tagline: "Categorize operational costs, vendor payouts & net cash flow",
    description: "Log supplier payouts, utility costs, and daily petty cash expenditures. Keep operational margins healthy with real-time expense tracking.",
    icon: Receipt,
    primaryImage: "/assets/screenshots/expenses.png",
    secondaryImage: "/assets/screenshots/deleted data.png",
    phoneImage: "/assets/screenshots/expenses.png",
    highlights: ["Vendor payout tracking", "Expense categorization", "Petty cash audit log"],
  },
];

export function ProductShowcaseSection() {
  const [activeModuleId, setActiveModuleId] = useState<string>("dashboard");
  const [mobileIndex, setMobileIndex] = useState<number>(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  const activeModule = modules.find((m) => m.id === activeModuleId) || modules[0];

  const handleNextMobile = () => {
    setMobileIndex((prev) => (prev + 1) % modules.length);
  };

  const handlePrevMobile = () => {
    setMobileIndex((prev) => (prev - 1 + modules.length) % modules.length);
  };

  const activeMobileModule = modules[mobileIndex];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f8faff] via-white to-[#f1f5f9] py-20 sm:py-28 lg:py-36 border-b border-[color:var(--border)]">
      {/* Blue & Indigo Soft Radial Background Accents */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[10%] left-[5%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_at_center,rgba(91,91,214,0.15),transparent_70%)] blur-3xl" />
        <div className="absolute bottom-[15%] right-[5%] h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.12),transparent_70%)] blur-3xl" />
        <div className="absolute top-[40%] left-[35%] h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.1),transparent_70%)] blur-3xl" />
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
            <Sparkles size={16} className="animate-pulse text-[color:var(--primary)]" />
            See ProfitFlow in Action
          </div>

          <h2 className="mt-5 text-3xl font-extrabold tracking-[-0.03em] text-[color:var(--foreground)] sm:text-4xl lg:text-5xl font-display leading-[1.15]">
            Beautiful software built for modern businesses.
          </h2>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[color:var(--muted-foreground)] max-w-2xl mx-auto">
            Explore the real ProfitFlow experience—from inventory management and sales to reports and employee management.
          </p>
        </motion.div>

        {/* Module Selection Navigation Tabs */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex justify-center"
        >
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 rounded-2xl border border-slate-200/80 bg-white/90 p-1.5 sm:p-2 shadow-lg shadow-indigo-950/5 backdrop-blur-xl max-w-full overflow-x-auto scrollbar-none">
            {modules.map((mod) => {
              const Icon = mod.icon;
              const isActive = mod.id === activeModuleId;
              return (
                <button
                  key={mod.id}
                  onClick={() => {
                    setActiveModuleId(mod.id);
                    const idx = modules.findIndex((m) => m.id === mod.id);
                    if (idx !== -1) setMobileIndex(idx);
                  }}
                  className={`relative flex items-center gap-2 rounded-xl px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? "text-white shadow-md shadow-indigo-500/25"
                      : "text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)] hover:bg-slate-100/70"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeModuleTab"
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[color:var(--primary)] to-[color:var(--accent)]"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <Icon size={16} />
                    <span>{mod.name}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Active Module Tagline & Highlights Summary Bar */}
        <motion.div
          key={activeModule.id + "-summary"}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mt-6 text-center max-w-2xl mx-auto"
        >
          <p className="text-sm font-medium text-[color:var(--primary)] flex items-center justify-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[color:var(--primary)] animate-ping inline-block" />
            {activeModule.tagline}
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
            {activeModule.highlights.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[color:var(--foreground)] bg-white/80 border border-slate-200/90 rounded-full px-3 py-1 shadow-2xs backdrop-blur-md"
              >
                <CheckCircle2 size={13} className="text-emerald-500" />
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        {/* DESKTOP / TABLET SHOWCASE (Hidden on small mobile screens) */}
        <div className="hidden md:block mt-12 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto max-w-6xl"
            >
              {/* Optional Tablet Preview (Layered Behind Left) */}
              <motion.div
                initial={prefersReducedMotion ? {} : { opacity: 0, x: -40, rotate: -4 }}
                animate={
                  prefersReducedMotion
                    ? {}
                    : {
                        opacity: 0.85,
                        x: 0,
                        rotate: -3,
                        y: [0, 8, 0],
                      }
                }
                transition={{
                  duration: 0.6,
                  y: { repeat: Infinity, duration: 6, ease: "easeInOut" },
                }}
                whileHover={{ opacity: 1, scale: 1.02, rotate: -1, zIndex: 30 }}
                className="absolute -left-6 lg:-left-12 top-10 -z-10 hidden xl:block w-[320px] rounded-[2rem] bg-slate-900 p-3 shadow-2xl border border-slate-700/80 backdrop-blur-xl transition-all duration-300"
              >
                {/* Tablet Frame Header */}
                <div className="flex items-center justify-between pb-2 px-3 text-[10px] text-slate-400 border-b border-slate-800 mb-2">
                  <div className="flex items-center gap-1.5">
                    <div className="h-2 w-2 rounded-full bg-slate-600" />
                    <span className="font-mono text-slate-300">ProfitFlow Tablet</span>
                  </div>
                  <span className="text-indigo-400 font-semibold">{activeModule.badge}</span>
                </div>
                <div className="relative aspect-[1080/2424] w-full overflow-hidden rounded-xl bg-slate-950 border border-slate-800">
                  <Image
                    src={activeModule.secondaryImage}
                    alt={`${activeModule.name} secondary view`}
                    fill
                    sizes="320px"
                    priority
                    className="object-contain object-top"
                  />
                </div>
              </motion.div>

              {/* CENTERPIECE: Large Centered Desktop Browser Dashboard Mockup */}
              <div className="relative z-10 rounded-2xl border border-slate-700/60 bg-slate-900 shadow-[0_30px_90px_-20px_rgba(91,91,214,0.3)] backdrop-blur-2xl overflow-hidden group">
                {/* Browser Top Navigation Bar */}
                <div className="flex items-center justify-between border-b border-slate-800/90 bg-slate-950/90 px-4 py-3">
                  {/* Traffic light window controls */}
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-rose-500/90 shadow-inner" />
                    <div className="h-3 w-3 rounded-full bg-amber-500/90 shadow-inner" />
                    <div className="h-3 w-3 rounded-full bg-emerald-500/90 shadow-inner" />
                  </div>

                  {/* Browser URL address bar */}
                  <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/90 px-4 py-1.5 text-xs font-mono text-slate-300 w-full max-w-md mx-4 shadow-inner">
                    <Lock size={12} className="text-emerald-400 shrink-0" />
                    <span className="text-slate-500">https://</span>
                    <span className="text-slate-200">app.profitflow.com</span>
                    <span className="text-indigo-400">/{activeModule.id}</span>
                  </div>

                  {/* Live status badge */}
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="hidden sm:inline text-[11px] font-semibold text-slate-300">
                      ProfitFlow Workspace
                    </span>
                  </div>
                </div>

                {/* Main Browser Canvas Container */}
                <div className="relative bg-[#0b0f19] p-4 sm:p-6 lg:p-8">
                  {/* Split Presentation: Primary Screenshot Display + Real Feature Info Panel */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    {/* Primary Screenshot Frame (Desktop Center View) */}
                    <div className="lg:col-span-7 flex justify-center">
                      <motion.div
                        whileHover={prefersReducedMotion ? {} : { scale: 1.015 }}
                        transition={{ duration: 0.3 }}
                        className="relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[420px] rounded-2xl border border-slate-800 bg-slate-950 p-2 shadow-2xl overflow-hidden group/img"
                      >
                        <div className="relative aspect-[1080/2424] w-full overflow-hidden rounded-xl bg-slate-900">
                          <Image
                            src={activeModule.primaryImage}
                            alt={`${activeModule.name} ProfitFlow screenshot`}
                            fill
                            sizes="(max-width: 1024px) 380px, 420px"
                            priority
                            className="object-contain object-top transition-transform duration-500 group-hover/img:scale-[1.02]"
                          />
                        </div>
                        {/* Glassmorphic hover overlay glow */}
                        <div className="absolute inset-0 bg-gradient-to-t from-indigo-500/10 via-transparent to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 pointer-events-none" />
                      </motion.div>
                    </div>

                    {/* Module Detail & Second Visual Frame */}
                    <div className="lg:col-span-5 space-y-6">
                      <div className="rounded-2xl border border-slate-800/80 bg-slate-900/80 p-5 lg:p-6 shadow-xl backdrop-blur-xl">
                        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-bold text-indigo-400">
                          {activeModule.badge}
                        </div>
                        <h3 className="mt-3 text-xl lg:text-2xl font-bold text-white font-display">
                          {activeModule.name} Overview
                        </h3>
                        <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-300">
                          {activeModule.description}
                        </p>

                        <div className="mt-5 space-y-2.5 pt-4 border-t border-slate-800">
                          {activeModule.highlights.map((hl) => (
                            <div key={hl} className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-slate-200">
                              <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-indigo-400">
                                <CheckCircle2 size={13} />
                              </div>
                              <span>{hl}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Secondary Screen Preview inside Desktop Window */}
                      <div className="relative rounded-2xl border border-slate-800 bg-slate-950 p-3 shadow-lg flex items-center gap-4">
                        <div className="relative aspect-[1080/2424] w-20 shrink-0 overflow-hidden rounded-lg bg-slate-900 border border-slate-800">
                          <Image
                            src={activeModule.secondaryImage}
                            alt={`${activeModule.name} detailed view`}
                            fill
                            sizes="80px"
                            className="object-contain object-top"
                          />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">Detailed View</p>
                          <p className="text-sm font-bold text-white mt-0.5">{activeModule.name} Analytics</p>
                          <p className="text-xs text-slate-400 mt-1">Full breakdown & exportable records anytime.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Mobile Phone Mockup (Foreground Right) */}
              <motion.div
                initial={prefersReducedMotion ? {} : { opacity: 0, x: 40, y: 20 }}
                animate={
                  prefersReducedMotion
                    ? {}
                    : {
                        opacity: 1,
                        x: 0,
                        y: [0, -12, 0],
                      }
                }
                transition={{
                  duration: 0.6,
                  y: { repeat: Infinity, duration: 5, ease: "easeInOut" },
                }}
                whileHover={prefersReducedMotion ? {} : { scale: 1.05, rotate: 1 }}
                className="absolute -right-4 lg:-right-10 -bottom-8 z-30 hidden lg:block w-[240px] xl:w-[270px] rounded-[2.5rem] bg-slate-950 p-3 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] border-4 border-slate-800 backdrop-blur-xl transition-all duration-300"
              >
                {/* Phone Notch & Speaker */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 flex items-center justify-center gap-2 rounded-full bg-slate-900 px-3 py-1 border border-slate-800 shadow-inner">
                  <div className="h-2 w-2 rounded-full bg-slate-950" />
                  <div className="h-1.5 w-10 rounded-full bg-slate-800" />
                </div>

                <div className="relative aspect-[1080/2424] w-full overflow-hidden rounded-[2rem] bg-slate-900 pt-6">
                  <Image
                    src={activeModule.phoneImage}
                    alt={`${activeModule.name} Mobile screenshot`}
                    fill
                    sizes="(max-width: 1280px) 240px, 270px"
                    priority
                    className="object-contain object-top"
                  />
                </div>

                {/* Floating Mobile Badge */}
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 z-30 rounded-full border border-slate-700 bg-slate-900/90 px-3 py-1 text-[11px] font-semibold text-slate-200 shadow-xl backdrop-blur-md flex items-center gap-1.5 whitespace-nowrap">
                  <Smartphone size={13} className="text-indigo-400" />
                  <span>Mobile App View</span>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* MOBILE SHOWCASE CAROUSEL (Visible on Mobile screens < md) */}
        <div className="block md:hidden mt-10">
          <div className="relative mx-auto max-w-sm">
            {/* Phone Frame Container */}
            <div className="relative rounded-[2.5rem] bg-slate-950 p-3 shadow-2xl border-4 border-slate-800">
              {/* Phone Notch */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 flex items-center justify-center gap-2 rounded-full bg-slate-900 px-3 py-1 border border-slate-800">
                <div className="h-2 w-2 rounded-full bg-slate-950" />
                <div className="h-1.5 w-10 rounded-full bg-slate-800" />
              </div>

              {/* Swipeable Screen Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMobileModule.id}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="relative aspect-[1080/2424] w-full overflow-hidden rounded-[2rem] bg-slate-900 pt-6"
                >
                  <Image
                    src={activeMobileModule.primaryImage}
                    alt={`${activeMobileModule.name} ProfitFlow app screenshot`}
                    fill
                    sizes="340px"
                    priority
                    className="object-contain object-top"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Mobile Carousel Controls & Module Info */}
            <div className="mt-6 text-center space-y-4">
              <div className="flex items-center justify-between px-4">
                <button
                  onClick={handlePrevMobile}
                  aria-label="Previous screenshot"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-md active:scale-95 transition-transform"
                >
                  <ChevronLeft size={20} />
                </button>

                <div>
                  <span className="text-xs font-semibold text-[color:var(--primary)] uppercase tracking-wider">
                    {mobileIndex + 1} of {modules.length}
                  </span>
                  <h3 className="text-lg font-bold text-[color:var(--foreground)] font-display">
                    {activeMobileModule.name}
                  </h3>
                </div>

                <button
                  onClick={handleNextMobile}
                  aria-label="Next screenshot"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-md active:scale-95 transition-transform"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              <p className="text-xs text-[color:var(--muted-foreground)] px-6">
                {activeMobileModule.description}
              </p>

              {/* Swipe Pagination Dots */}
              <div className="flex items-center justify-center gap-2 pt-2">
                {modules.map((m, idx) => (
                  <button
                    key={m.id}
                    onClick={() => {
                      setMobileIndex(idx);
                      setActiveModuleId(m.id);
                    }}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      idx === mobileIndex ? "w-7 bg-[color:var(--primary)]" : "w-2.5 bg-slate-300"
                    }`}
                    aria-label={`Go to ${m.name}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
