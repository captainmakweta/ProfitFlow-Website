"use client";

import { motion } from "framer-motion";
import {
  Package,
  ShoppingCart,
  Users,
  TrendingUp,
  DollarSign,
  Users2,
  BarChart3,
  LineChart,
  MapPin,
  Cloud,
  Wifi,
  Bell,
  CreditCard,
  Lock,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const features = [
  {
    icon: Package,
    title: "Inventory Management",
    description: "Real-time stock tracking and automated alerts",
  },
  {
    icon: ShoppingCart,
    title: "Sales & POS",
    description: "Complete point of sale with multiple payment options",
  },
  {
    icon: Users,
    title: "Customer Management",
    description: "Build lasting relationships with detailed customer profiles",
  },
  {
    icon: TrendingUp,
    title: "Supplier Management",
    description: "Streamline supplier relationships and orders",
  },
  {
    icon: DollarSign,
    title: "Expense Tracking",
    description: "Monitor and categorize all business expenses",
  },
  {
    icon: Users2,
    title: "Employee Management",
    description: "Manage team members, shifts, and payroll",
  },
  {
    icon: BarChart3,
    title: "Business Reports",
    description: "Comprehensive financial and operational reports",
  },
  {
    icon: LineChart,
    title: "Analytics Dashboard",
    description: "Visual insights into your business performance",
  },
  {
    icon: LineChart,
    title: "Business Insights",
    description: "Real-time performance analytics and profit telemetry",
  },
  {
    icon: MapPin,
    title: "Multi-Branch Management",
    description: "Control multiple locations from one platform",
  },
  {
    icon: Cloud,
    title: "Cloud Backup",
    description: "Automatic backup and disaster recovery",
  },
  {
    icon: Wifi,
    title: "Cloud Access",
    description: "Your records are stored in the cloud and available on your devices",
  },
  {
    icon: Bell,
    title: "Notifications",
    description: "Stay informed with real-time alerts",
  },
  {
    icon: CreditCard,
    title: "Subscription Management",
    description: "Manage recurring payments and subscriptions",
  },
  {
    icon: Lock,
    title: "Secure Authentication",
    description: "Bank-level security for your business data",
  },
];

export function FeatureCategoriesGrid() {
  const prefersReducedMotion = usePrefersReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.45,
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
          variants={prefersReducedMotion ? {} : containerVariants}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={prefersReducedMotion ? {} : itemVariants}
              >
                <Card className="group relative overflow-hidden p-6 hover:shadow-[var(--shadow-lg)] transition-shadow duration-300 cursor-pointer">
                  <div className="absolute inset-0 bg-gradient-to-br from-[color:var(--primary)]/0 to-[color:var(--accent)]/0 group-hover:from-[color:var(--primary)]/5 group-hover:to-[color:var(--accent)]/5 transition-colors duration-300" />

                  <div className="relative">
                    <div className="inline-flex items-center justify-center rounded-lg bg-[color:var(--primary)]/10 p-3 text-[color:var(--primary)]">
                      <Icon size={24} />
                    </div>

                    <h3 className="mt-4 text-lg font-semibold text-[color:var(--foreground)]">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm text-[color:var(--muted-foreground)]">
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
