"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { externalLinks } from "@/config/external-links";

export function FeaturesCTASection() {
  const prefersReducedMotion = usePrefersReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[color:var(--primary)]/95 via-[color:var(--primary)]/90 to-[color:var(--accent)]/85 py-20 sm:py-28 lg:py-32">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute left-[-10%] top-[-5%] h-96 w-96 rounded-full bg-white blur-3xl" />
        <div className="absolute right-[-5%] bottom-[-10%] h-96 w-96 rounded-full bg-white blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={prefersReducedMotion ? {} : containerVariants}
          initial={prefersReducedMotion ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center"
        >
          <motion.div
            variants={prefersReducedMotion ? {} : itemVariants}
            className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm"
          >
            <Sparkles size={16} />
            Limited Time Offer
          </motion.div>

          <motion.h2
            variants={prefersReducedMotion ? {} : itemVariants}
            className="mt-8 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl"
          >
            Ready to grow your business?
          </motion.h2>

          <motion.p
            variants={prefersReducedMotion ? {} : itemVariants}
            className="mt-6 text-lg leading-8 text-white/90"
          >
            Bring your daily business operations into one connected workspace. Start your free trial today.
          </motion.p>

          <motion.div
            variants={prefersReducedMotion ? {} : itemVariants}
            className="mt-10 flex flex-col gap-4 sm:flex-row items-center justify-center"
          >
            <Button
              href={externalLinks.webApp}
              className="min-w-[200px] bg-white text-[color:var(--primary)] hover:bg-white/90"
            >
              Start Free Trial
            </Button>
            <Button
              href="/contact"
              variant="secondary"
              className="min-w-[200px] border-white text-white hover:bg-white/10"
            >
              Contact Sales
            </Button>
          </motion.div>

          <motion.p
            variants={prefersReducedMotion ? {} : itemVariants}
            className="mt-8 text-sm text-white/80"
          >
            No credit card required. Full access to all features during your 14-day free trial.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
