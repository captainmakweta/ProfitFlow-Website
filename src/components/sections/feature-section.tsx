"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

interface FeatureSectionProps {
  title: string;
  description: string;
  benefits: string[];
  imagePosition?: "left" | "right";
  accentColor?: string;
  mockupNode?: React.ReactNode;
}

export function FeatureSection({
  title,
  description,
  benefits,
  imagePosition = "right",
  accentColor = "from-[#5B5BD6]",
  mockupNode,
}: FeatureSectionProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const isImageLeft = imagePosition === "left";

  const contentVariants = {
    hidden: { opacity: 0, x: isImageLeft ? 40 : -40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, x: isImageLeft ? -40 : 40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  const benefitVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.15,
      },
    },
  };

  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-24 lg:py-32 border-b border-[color:var(--border)]/40 last:border-b-0">
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className={`absolute ${isImageLeft ? "right" : "left"}-[-10%] top-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-gradient-to-r ${accentColor} to-[#7C3AED]/20 blur-3xl`} />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`grid gap-12 items-center lg:grid-cols-2 ${isImageLeft ? "lg:auto-cols-max" : ""}`}>
          {/* Content */}
          <motion.div
            initial={prefersReducedMotion ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={prefersReducedMotion ? {} : contentVariants}
            className={isImageLeft ? "order-2" : "order-1"}
          >
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[color:var(--foreground)] sm:text-4xl lg:text-5xl font-display">
              {title}
            </h2>

            <p className="mt-6 text-lg leading-8 text-[color:var(--muted-foreground)]">
              {description}
            </p>

            <motion.ul
              variants={prefersReducedMotion ? {} : benefitVariants}
              initial={prefersReducedMotion ? "visible" : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="mt-8 space-y-4"
            >
              {benefits.map((benefit) => (
                <motion.li
                  key={benefit}
                  variants={prefersReducedMotion ? {} : { hidden: { opacity: 0, x: -12 }, visible: { opacity: 1, x: 0 } }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2
                    size={22}
                    className="mt-1 flex-shrink-0 text-[color:var(--success)]"
                  />
                  <span className="text-base text-[color:var(--foreground)] font-medium">
                    {benefit}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Image/Illustration Placeholder or MockupNode */}
          <motion.div
            initial={prefersReducedMotion ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={prefersReducedMotion ? {} : imageVariants}
            className={isImageLeft ? "order-1" : "order-2"}
          >
            <div className="relative">
              <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${accentColor} to-[#7C3AED]/20 blur-2xl opacity-60`} />
              <div className="relative overflow-hidden rounded-3xl border border-[color:var(--border)] bg-gradient-to-br from-[color:var(--surface)] to-[color:var(--surface-muted)] p-4 sm:p-6 shadow-xl">
                {mockupNode ? (
                  mockupNode
                ) : (
                  <div className="aspect-video rounded-xl border border-[color:var(--border)] bg-[color:var(--surface-elevated)] flex items-center justify-center">
                    <div className="text-center">
                      <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br ${accentColor} to-[#7C3AED]/40 text-white`}>
                        <svg
                          className="w-8 h-8"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 10V3L4 14h7v7l9-11h-7z"
                          />
                        </svg>
                      </div>
                      <p className="mt-4 text-sm text-[color:var(--muted-foreground)]">
                        Dashboard Preview
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
