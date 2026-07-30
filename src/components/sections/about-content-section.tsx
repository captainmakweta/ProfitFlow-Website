"use client";

import React from "react";
import { externalLinks } from "@/config/external-links";
import { motion } from "framer-motion";
import {
  Sparkles,
  Target,
  Eye,
  ShieldCheck,
  Zap,
  Lock,
  RefreshCw,
  Users,
  Package,
  ShoppingCart,
  Truck,
  UserCheck,
  Receipt,
  BarChart3,
  Settings,
  ArrowRight,
  HeartHandshake,
  Lightbulb,
  Smartphone,
  Server,
  Building2,
  Globe,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const valuesData = [
  {
    title: "Innovation",
    description: "Building cutting-edge tools that solve real operational hurdles.",
    icon: Lightbulb,
    accent: "from-blue-500 to-indigo-600",
  },
  {
    title: "Reliability",
    description: "Building dependable access, careful data handling, and resilient business workflows.",
    icon: ShieldCheck,
    accent: "from-indigo-500 to-purple-600",
  },
  {
    title: "Simplicity",
    description: "Designing intuitive software that requires zero technical training to master.",
    icon: Sparkles,
    accent: "from-purple-500 to-pink-600",
  },
  {
    title: "Security",
    description: "Practical safeguards for business data and account access.",
    icon: Lock,
    accent: "from-cyan-500 to-blue-600",
  },
  {
    title: "Customer Success",
    description: "Putting business owners at the heart of every feature we design.",
    icon: HeartHandshake,
    accent: "from-emerald-500 to-teal-600",
  },
  {
    title: "Continuous Improvement",
    description: "Evolving rapidly based on real feedback from active store owners.",
    icon: RefreshCw,
    accent: "from-amber-500 to-orange-600",
  },
];

const whyChooseItems = [
  { label: "Modern Interface", icon: Sparkles, desc: "Clean, fast, and effortless UX" },
  { label: "Cloud Synchronization", icon: RefreshCw, desc: "Real-time multi-device telemetry" },
  { label: "Offline Support", icon: Zap, desc: "Full register capability without internet" },
  { label: "Secure Authentication", icon: Lock, desc: "Biometric & role-based logins" },
  { label: "Business Reports", icon: BarChart3, desc: "Automated P&L & tax exports" },
  { label: "Multi-device Access", icon: Smartphone, desc: "Phone, tablet, and laptop sync" },
  { label: "Fast Performance", icon: Server, desc: "High-speed database engine" },
  { label: "Scalable Architecture", icon: Building2, desc: "Multi-branch & warehouse ready" },
];

const platformModules = [
  { name: "Inventory", desc: "Stock tracking & alerts", icon: Package, color: "bg-blue-500/10 text-blue-600 border-blue-200" },
  { name: "Sales", desc: "POS & digital checkout", icon: ShoppingCart, color: "bg-indigo-500/10 text-indigo-600 border-indigo-200" },
  { name: "Customers", desc: "CRM & purchase history", icon: Users, color: "bg-purple-500/10 text-purple-600 border-purple-200" },
  { name: "Suppliers", desc: "PO & vendor hub", icon: Truck, color: "bg-cyan-500/10 text-cyan-600 border-cyan-200" },
  { name: "Employees", desc: "Shift & commission tracking", icon: UserCheck, color: "bg-amber-500/10 text-amber-600 border-amber-200" },
  { name: "Expenses", desc: "Cost control & petty cash", icon: Receipt, color: "bg-rose-500/10 text-rose-600 border-rose-200" },
  { name: "Reports", desc: "P&L & sales analytics", icon: BarChart3, color: "bg-emerald-500/10 text-emerald-600 border-emerald-200" },
  { name: "Settings", desc: "Role access & backup", icon: Settings, color: "bg-slate-500/10 text-slate-700 border-slate-200" },
];

export function AboutContentSection() {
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

  const itemVariants = {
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
    <div className="relative overflow-hidden bg-white">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/40 via-white to-slate-50 py-20 sm:py-28 lg:py-36 border-b border-[color:var(--border)]">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[10%] left-[10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_at_center,rgba(91,91,214,0.15),transparent_70%)] blur-3xl" />
          <div className="absolute bottom-[10%] right-[10%] h-[550px] w-[550px] rounded-full bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.1),transparent_70%)] blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Left Content */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[color:var(--primary)]/20 bg-[color:var(--primary)]/10 px-4 py-1.5 text-xs sm:text-sm font-semibold text-[color:var(--primary)] shadow-xs backdrop-blur-md">
                <Sparkles size={16} className="text-[color:var(--primary)] animate-pulse" />
                About ProfitFlow
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-[-0.03em] text-[color:var(--foreground)] sm:text-5xl lg:text-6xl font-display leading-[1.12]">
                Helping businesses grow through smarter management.
              </h1>

              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[color:var(--muted-foreground)]">
                ProfitFlow was created to simplify the way businesses manage inventory, sales, customers, suppliers, employees, expenses, and business performance.
              </p>

              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[color:var(--muted-foreground)]">
                Our mission is to provide modern, reliable, and affordable business management software for businesses of every size.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button href={externalLinks.webApp} className="px-6 py-3 font-bold">
                  Start Free Trial
                </Button>
                <Button href="/contact" variant="secondary" className="px-6 py-3 font-semibold">
                  Contact Support
                </Button>
              </div>
            </motion.div>

            {/* Hero Right Visual: Abstract Business Telemetry Card */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 relative"
            >
              <div className="relative rounded-3xl border border-slate-700/80 bg-slate-900 p-6 sm:p-8 text-white shadow-2xl overflow-hidden group">
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-400">
                      <Globe size={22} />
                    </div>
                    <div>
                      <p className="text-sm font-bold font-display">ProfitFlow Workspace</p>
                      <p className="text-xs text-slate-400">Cloud Business Engine</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400 border border-emerald-500/20">
                    Live System
                  </span>
                </div>

                <div className="mt-6 space-y-3">
                  <div className="rounded-2xl bg-slate-950/80 p-4 border border-slate-800">
                    <p className="text-xs text-slate-400">Unified Operations</p>
                    <p className="text-lg font-bold text-white mt-1">Inventory • Sales • CRM • P&L</p>
                  </div>
                  <div className="rounded-2xl bg-slate-950/80 p-4 border border-slate-800 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-slate-400">Data Encryption</p>
                      <p className="text-sm font-bold text-emerald-400">256-bit Encrypted Cloud</p>
                    </div>
                    <Lock size={20} className="text-emerald-400" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. OUR STORY SECTION */}
      <section className="py-20 sm:py-28 lg:py-36 border-b border-[color:var(--border)] bg-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <span className="text-xs font-bold text-[color:var(--primary)] uppercase tracking-wider">
              Brand Origin
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[color:var(--foreground)] sm:text-4xl lg:text-5xl font-display">
              Our Story
            </h2>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 space-y-6 text-base sm:text-lg leading-relaxed text-[color:var(--muted-foreground)] bg-slate-50/70 p-8 sm:p-12 rounded-3xl border border-slate-200/80 shadow-xs"
          >
            <p>
              For years, ambitious business owners have been forced to manage daily operations using paper notebooks, disjointed Excel spreadsheets, or heavy legacy POS software. Important stock records were easily miscalculated, manual register receipts got misplaced, and calculating monthly net profit required days of exhausting reconciliation.
            </p>
            <p>
              ProfitFlow was created to solve these exact operational struggles. We engineered a sleek, cloud-powered business management platform that works seamlessly online and offline across mobile phones, tablets, and computers.
            </p>
            <p>
              By unifying inventory tracking, point-of-sale checkouts, supplier management, expense categorization, employee attendance, and business analytics into one modern application, ProfitFlow gives business leaders total clarity and control over their finances.
            </p>
            <p>
              Looking forward, our vision is to continuously refine and expand ProfitFlow, delivering effortless cloud tools that enable ambitious entrepreneurs to scale faster and with complete confidence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 3. MISSION & VISION CARDS */}
      <section className="py-20 sm:py-28 lg:py-36 bg-slate-50/50 border-b border-[color:var(--border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mission Card */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              whileHover={prefersReducedMotion ? {} : { y: -6 }}
              className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white/90 p-8 sm:p-10 shadow-lg backdrop-blur-xl group"
            >
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-md shadow-indigo-500/20 group-hover:scale-110 transition-transform">
                <Target size={28} />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-[color:var(--foreground)] font-display">
                Our Mission
              </h3>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[color:var(--muted-foreground)]">
                To empower business owners with modern, reliable, and intuitive operating tools that streamline daily management and fuel sustainable financial growth.
              </p>
            </motion.div>

            {/* Vision Card */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={prefersReducedMotion ? {} : { y: -6 }}
              className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white/90 p-8 sm:p-10 shadow-lg backdrop-blur-xl group"
            >
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 text-white shadow-md shadow-purple-500/20 group-hover:scale-110 transition-transform">
                <Eye size={28} />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-[color:var(--foreground)] font-display">
                Our Vision
              </h3>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[color:var(--muted-foreground)]">
                To become the leading business operating platform, bridging operational complexity with effortless cloud intelligence for every ambitious business.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. OUR VALUES (6 Cards) */}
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
              Guiding Principles
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[color:var(--foreground)] sm:text-4xl lg:text-5xl font-display">
              Our Values
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[color:var(--muted-foreground)]">
              The core principles that drive every product decision, feature rollout, and customer interaction.
            </p>
          </motion.div>

          <motion.div
            variants={prefersReducedMotion ? {} : containerVariants}
            initial={prefersReducedMotion ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="mt-14 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          >
            {valuesData.map((val) => {
              const Icon = val.icon;
              return (
                <motion.div
                  key={val.title}
                  variants={prefersReducedMotion ? {} : itemVariants}
                  whileHover={prefersReducedMotion ? {} : { y: -6, scale: 1.02 }}
                >
                  <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white/90 p-6 shadow-md backdrop-blur-xl hover:border-[color:var(--primary)]/40 hover:shadow-xl transition-all duration-300">
                    <div>
                      <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${val.accent} text-white shadow-md group-hover:scale-110 transition-transform`}>
                        <Icon size={24} />
                      </div>
                      <h3 className="mt-5 text-xl font-bold text-[color:var(--foreground)] font-display group-hover:text-[color:var(--primary)] transition-colors">
                        {val.title}
                      </h3>
                      <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[color:var(--muted-foreground)]">
                        {val.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US (8 Capabilities Grid) */}
      <section className="py-20 sm:py-28 lg:py-36 bg-slate-50/70 border-b border-[color:var(--border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-xs font-bold text-[color:var(--primary)] uppercase tracking-wider">
              Platform Advantage
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[color:var(--foreground)] sm:text-4xl lg:text-5xl font-display">
              Why Choose ProfitFlow?
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[color:var(--muted-foreground)]">
              Engineered for speed, security, and effortless scalability across all business workflows.
            </p>
          </motion.div>

          <div className="mt-14 grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-slate-200/90 bg-white/90 p-5 shadow-xs flex items-start gap-4 hover:border-[color:var(--primary)]/40 hover:shadow-md transition-all"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[color:var(--primary)]/10 text-[color:var(--primary)] font-bold">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[color:var(--foreground)]">{item.label}</h3>
                    <p className="text-xs text-[color:var(--muted-foreground)] mt-1">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. OUR PLATFORM (8 Interconnected Module Cards) */}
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
              Unified Architecture
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[color:var(--foreground)] sm:text-4xl lg:text-5xl font-display">
              Our Platform
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[color:var(--muted-foreground)]">
              Eight interconnected modules working together in one seamless system.
            </p>
          </motion.div>

          <div className="mt-14 grid gap-4 grid-cols-2 sm:grid-cols-4">
            {platformModules.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.name}
                  className="rounded-2xl border border-slate-200/90 bg-white/90 p-5 shadow-xs text-center flex flex-col items-center justify-between hover:border-[color:var(--primary)]/40 hover:shadow-md transition-all group"
                >
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${mod.color} group-hover:scale-110 transition-transform`}>
                    <Icon size={24} />
                  </div>
                  <div className="mt-4">
                    <h3 className="text-base font-bold text-[color:var(--foreground)] font-display">{mod.name}</h3>
                    <p className="text-xs text-[color:var(--muted-foreground)] mt-1">{mod.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. OUR COMMITMENT */}
      <section className="py-20 sm:py-28 lg:py-36 bg-slate-50/70 border-b border-[color:var(--border)]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-xs font-bold text-[color:var(--primary)] uppercase tracking-wider">
              Long-term Promise
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[color:var(--foreground)] sm:text-4xl lg:text-5xl font-display">
              Built for businesses. Designed for growth.
            </h2>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[color:var(--muted-foreground)] max-w-2xl mx-auto">
              We are committed to long-term innovation, continuous platform enhancements, and unwavering support to help your business thrive today and far into the future.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 8. CALL TO ACTION (CTA) */}
      <section className="py-20 sm:py-28 lg:py-36 bg-gradient-to-r from-[color:var(--foreground)] via-slate-900 to-indigo-950 text-white">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl font-display">
              Ready to experience ProfitFlow?
            </h2>
            <p className="mt-4 text-slate-300 text-base sm:text-lg">
              Start your 14-day free trial today. No credit card required.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row justify-center items-center">
              <Button href={externalLinks.webApp} className="min-w-[180px] bg-[color:var(--primary)] text-white hover:bg-[color:var(--primary)]/90 shadow-lg shadow-indigo-500/30">
                Start Free Trial
                <ArrowRight size={16} className="ml-2" />
              </Button>
              <Button href="/contact" variant="secondary" className="min-w-[180px] border-slate-700 bg-slate-800/80 text-white hover:border-slate-500 hover:text-white">
                Contact Us
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
