"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowRight, BarChart3, Download, Play, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { externalLinks } from "@/config/external-links";

export function HeroSection() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const t = useTranslations("hero");

  const trustIndicators = [t("trust1"), t("trust2"), t("trust3")];
  const stats = [
    { label: t("statSalesToday"), value: "$42.8k" },
    { label: t("statStockAlerts"), value: "12" },
    { label: t("statGrowth"), value: "+18%" },
  ];

  return (
    <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(91,91,214,0.18),_transparent_40%),linear-gradient(135deg,#ffffff_0%,#f8faff_100%)]">
      <div className="absolute inset-0 opacity-60">
        <div className="absolute left-[-8%] top-[-10%] h-64 w-64 rounded-full bg-[#5B5BD6]/10 blur-3xl" />
        <div className="absolute right-[5%] top-[10%] h-72 w-72 rounded-full bg-[#7C3AED]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col gap-12 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          animate={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[color:var(--border)] bg-[color:var(--surface)]/90 px-3 py-2 text-sm font-medium text-[color:var(--primary)] shadow-[var(--shadow-sm)]">
              <Sparkles size={16} />
              {t("badge")}
            </div>

            <h1 className="mt-6 text-4xl font-semibold tracking-[-0.03em] text-[color:var(--foreground)] sm:text-5xl lg:text-6xl">
              {t("title")}
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-[color:var(--muted-foreground)] sm:text-xl">
              {t("subtitle")}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={externalLinks.webApp} className="min-w-[180px]">
                {t("ctaTrial")}
              </Button>
              <Button href="/contact" variant="secondary" className="min-w-[180px]">
                <Play size={16} className="mr-2" />
                {t("ctaDemo")}
              </Button>
              <a
                href={externalLinks.androidApk}
                download={externalLinks.androidApkFileName}
                className="inline-flex min-w-[180px] items-center justify-center rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] px-5 py-3 text-sm font-semibold text-[color:var(--foreground)] transition-[background-color,box-shadow,transform,color] duration-[var(--transition-base)] hover:border-[color:var(--primary)] hover:text-[color:var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)] focus-visible:ring-offset-2"
              >
                <Download size={16} className="mr-2" />
                {t("ctaApk")}
              </a>
            </div>

            <p className="mt-3 text-xs text-[color:var(--muted-foreground)]">
              Android app version {externalLinks.androidApkVersion} · {externalLinks.androidApkSizeLabel}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-[color:var(--muted-foreground)]">
              {trustIndicators.map((item) => (
                <div key={item} className="inline-flex items-center gap-2 rounded-full border border-[color:var(--border)] bg-[color:var(--surface)]/90 px-3 py-2">
                  <ShieldCheck size={14} className="text-[color:var(--primary)]" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            animate={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-[color:var(--primary)]/20 to-[color:var(--accent)]/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/80 p-3 shadow-[var(--shadow-lg)] backdrop-blur-xl sm:p-4 lg:p-5">
              <div className="rounded-[1.5rem] border border-[color:var(--border)] bg-[color:var(--surface-muted)] p-4 sm:p-6">
                <div className="flex items-center justify-between rounded-[1rem] border border-[color:var(--border)] bg-[color:var(--surface)] px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)]">
                      <Image
                        src="/assets/logo/profitflow-icon-mark.png"
                        alt={t("logoAlt")}
                        width={40}
                        height={40}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[color:var(--foreground)]">{t("workspaceTitle")}</p>
                      <p className="text-xs text-[color:var(--muted-foreground)]">{t("workspaceSubtitle")}</p>
                    </div>
                  </div>
                  <div className="rounded-full bg-[color:var(--primary)]/10 px-3 py-1 text-xs font-semibold text-[color:var(--primary)]">
                    {t("live")}
                  </div>
                </div>

                <div className="mt-5 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
                  <div className="rounded-[1.25rem] border border-[color:var(--border)] bg-[color:var(--surface)] p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-[color:var(--muted-foreground)]">{t("revenueMonth")}</p>
                        <p className="mt-1 text-3xl font-semibold text-[color:var(--foreground)]">$184k</p>
                      </div>
                      <div className="rounded-2xl bg-[color:var(--primary)]/10 p-3 text-[color:var(--primary)]">
                        <BarChart3 size={20} />
                      </div>
                    </div>

                    <div className="mt-5 h-28 rounded-[1rem] bg-[linear-gradient(135deg,rgba(91,91,214,0.16),rgba(124,58,237,0.08))] p-3">
                      <div className="flex h-full items-end gap-2">
                        {[38, 58, 46, 74, 64, 82].map((height) => (
                          <div key={height} className="flex-1 rounded-t-full bg-[color:var(--primary)]/75" style={{ height: `${height}%` }} />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="rounded-[1.25rem] border border-[color:var(--border)] bg-[color:var(--surface)] p-4">
                      <div className="flex items-center gap-2 text-sm font-semibold text-[color:var(--foreground)]">
                        <ArrowRight size={16} className="text-[color:var(--primary)]" />
                        {t("inventoryHealth")}
                      </div>
                      <div className="mt-3 flex items-end justify-between">
                        <p className="text-2xl font-semibold text-[color:var(--foreground)]">94%</p>
                        <p className="text-sm text-[color:var(--muted-foreground)]">{t("lowStockRisk")}</p>
                      </div>
                    </div>

                    <div className="rounded-[1.25rem] border border-[color:var(--border)] bg-[color:var(--surface)] p-4">
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-[color:var(--muted-foreground)]">{t("pendingApprovals")}</p>
                        <p className="text-lg font-semibold text-[color:var(--foreground)]">7</p>
                      </div>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {stats.map((stat) => (
                          <div key={stat.label} className="rounded-full border border-[color:var(--border)] bg-[color:var(--surface-muted)] px-3 py-2 text-xs">
                            <span className="font-semibold text-[color:var(--foreground)]">{stat.value}</span>
                            <span className="ml-1 text-[color:var(--muted-foreground)]">{stat.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              animate={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -left-4 top-8 hidden rounded-[1rem] border border-white/80 bg-white/90 p-3 shadow-[var(--shadow-md)] backdrop-blur-xl lg:block"
            >
              <div className="flex items-center gap-2 text-sm font-semibold text-[color:var(--foreground)]">
                <BarChart3 size={16} className="text-[color:var(--primary)]" />
                {t("insight247")}
              </div>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              animate={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -bottom-5 right-2 hidden rounded-[1rem] border border-white/80 bg-white/90 p-3 shadow-[var(--shadow-md)] backdrop-blur-xl lg:block"
            >
              <div className="flex items-center gap-2 text-sm font-semibold text-[color:var(--foreground)]">
                <ShieldCheck size={16} className="text-[color:var(--accent)]" />
                {t("secureOperations")}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
