"use client";

import React from "react";
import { motion } from "framer-motion";
import { externalLinks } from "@/config/external-links";
import {
  ShieldCheck,
  Lock,
  CloudCheck,
  Database,
  WifiOff,
  RefreshCw,
  UserCheck,
  ShieldAlert,
  Zap,
  CheckCircle2,
  ArrowRight,
  Smartphone,
  Server,
  Layers,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

interface SecurityCard {
  title: string;
  description: string;
  icon: React.ElementType;
  accent: string;
}

const securityCards: SecurityCard[] = [
  {
    title: "Secure Authentication",
    description: "Multi-factor authentication, biometric logins, and session key protection keep your accounts safe.",
    icon: Lock,
    accent: "from-blue-500 to-indigo-600",
  },
  {
    title: "Cloud Backup",
    description: "Automatic real-time encrypted cloud backups ensure your store records are never lost or corrupted.",
    icon: CloudCheck,
    accent: "from-indigo-500 to-purple-600",
  },
  {
    title: "Encrypted Data Storage",
    description: "256-bit encryption for all transaction receipts, inventory logs, and customer financial records.",
    icon: Database,
    accent: "from-purple-500 to-pink-600",
  },
  {
    title: "Offline Mode",
    description: "Seamless local database caching allows full register checkout and sales logging even without internet.",
    icon: WifiOff,
    accent: "from-cyan-500 to-blue-600",
  },
  {
    title: "Automatic Synchronization",
    description: "Instant background data syncing when reconnected ensures multi-device telemetry remains consistent.",
    icon: RefreshCw,
    accent: "from-blue-600 to-teal-600",
  },
  {
    title: "Role-Based Access Control",
    description: "Granular staff permissions restricting cashier, manager, and administrator access rights.",
    icon: UserCheck,
    accent: "from-emerald-500 to-teal-600",
  },
  {
    title: "Business Data Privacy",
    description: "Strict data privacy standards ensuring your business financial metrics remain private and confidential.",
    icon: ShieldAlert,
    accent: "from-amber-500 to-orange-600",
  },
  {
    title: "Reliable Performance",
    description: "High-speed database engine optimized for instant product searches and zero checkout latency.",
    icon: Zap,
    accent: "from-rose-500 to-pink-600",
  },
];

const reliabilityBadges = [
  { label: "Works Across Devices", icon: Smartphone },
  { label: "Designed for Growing Businesses", icon: Layers },
  { label: "Fast & Responsive", icon: Zap },
  { label: "Modern Cloud Architecture", icon: Server },
  { label: "Professional User Experience", icon: CheckCircle2 },
];

export function TrustSecuritySection() {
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
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-indigo-50/20 py-20 sm:py-28 lg:py-36 border-b border-[color:var(--border)]">
      {/* Background Subtle Grid & Glowing Orbs */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-[10%] left-[5%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_at_center,rgba(91,91,214,0.12),transparent_70%)] blur-3xl" />
        <div className="absolute bottom-[10%] right-[5%] h-[550px] w-[550px] rounded-full bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.1),transparent_70%)] blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(#0f172a 1px, transparent 1px)`,
            backgroundSize: `24px 24px`,
          }}
        />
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
            <ShieldCheck size={16} className="text-[color:var(--primary)]" />
            Built on Trust, Security, and Reliability
          </div>

          <h2 className="mt-5 text-3xl font-extrabold tracking-[-0.03em] text-[color:var(--foreground)] sm:text-4xl lg:text-5xl font-display leading-[1.15]">
            Your business data deserves enterprise-grade protection.
          </h2>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[color:var(--muted-foreground)] max-w-2xl mx-auto">
            ProfitFlow is designed with security, reliability, and performance at its core so your business information remains protected and available whenever you need it.
          </p>
        </motion.div>

        {/* TWO-COLUMN LAYOUT ON DESKTOP */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: Interactive Security Telemetry Illustration Card */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="sticky top-28 rounded-3xl border border-slate-700/80 bg-slate-900 p-6 sm:p-8 text-white shadow-2xl overflow-hidden group">
              {/* Top Status Header */}
              <div className="flex items-center justify-between pb-6 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold font-display">ProfitFlow Security Shield</h3>
                    <p className="text-xs text-slate-400">Live Encryption & Telemetry</p>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping inline-block" />
                  Active
                </div>
              </div>

              {/* Security Telemetry Metric Cards */}
              <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4 backdrop-blur-md">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5 text-xs text-slate-300 font-semibold">
                      <Lock size={15} className="text-indigo-400" />
                      <span>Data Storage Protocol</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-emerald-400">AES 256-bit</span>
                  </div>
                  <div className="mt-3 h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full w-full bg-gradient-to-r from-indigo-500 to-emerald-400 rounded-full" />
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4 backdrop-blur-md">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5 text-xs text-slate-300 font-semibold">
                      <CloudCheck size={15} className="text-indigo-400" />
                      <span>Automated Cloud Mirror</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-indigo-300">Continuous Sync</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-2">Zero-data-loss transaction logging with instant multi-region failover.</p>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4 backdrop-blur-md">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5 text-xs text-slate-300 font-semibold">
                      <WifiOff size={15} className="text-indigo-400" />
                      <span>Offline Transaction Engine</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-emerald-400">Ready (Encrypted)</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-2">Local sqlite/encrypted storage syncs seamlessly upon network reconnect.</p>
                </div>
              </div>

              {/* Verified Security Footer Note */}
              <div className="mt-6 pt-5 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-emerald-400" />
                  Strict Business Data Isolation
                </span>
                <span className="font-mono text-indigo-400">SSL / TLS 1.3</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: 8 Security Feature Cards */}
          <motion.div
            variants={prefersReducedMotion ? {} : containerVariants}
            initial={prefersReducedMotion ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="lg:col-span-7 grid gap-4 grid-cols-1 sm:grid-cols-2"
          >
            {securityCards.map((card) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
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
                  <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white/90 p-5 shadow-sm backdrop-blur-xl hover:border-[color:var(--primary)]/40 hover:shadow-lg transition-all duration-300">
                    <div>
                      {/* Icon */}
                      <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${card.accent} text-white shadow-xs group-hover:scale-105 transition-transform duration-300`}>
                        <Icon size={20} />
                      </div>

                      {/* Title */}
                      <h3 className="mt-4 text-base font-bold text-[color:var(--foreground)] font-display group-hover:text-[color:var(--primary)] transition-colors">
                        {card.title}
                      </h3>

                      {/* Description */}
                      <p className="mt-2 text-xs leading-relaxed text-[color:var(--muted-foreground)]">
                        {card.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* RELIABILITY STRIP BELOW CARDS */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 rounded-2xl border border-slate-200/80 bg-white/80 p-5 sm:p-6 shadow-md backdrop-blur-xl"
        >
          <div className="flex flex-wrap items-center justify-around gap-4 text-xs sm:text-sm font-semibold text-[color:var(--foreground)]">
            {reliabilityBadges.map((badge) => {
              const BadgeIcon = badge.icon;
              return (
                <div key={badge.label} className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-slate-100/80 text-slate-700 border border-slate-200/60">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[color:var(--primary)]/10 text-[color:var(--primary)]">
                    <BadgeIcon size={14} />
                  </div>
                  <span>{badge.label}</span>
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
              Run your business with confidence.
            </h3>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              Protect your store records, inventory data, and financial insights with ProfitFlow.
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
          </div>
        </motion.div>
      </div>
    </section>
  );
}
