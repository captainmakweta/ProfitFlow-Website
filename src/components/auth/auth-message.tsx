"use client";

import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

export function AuthMessage({ tone = "error", children }: { tone?: "error" | "success" | "info"; children: React.ReactNode }) {
  const Icon = tone === "success" ? CheckCircle2 : tone === "info" ? Info : AlertCircle;
  return <motion.div role={tone === "error" ? "alert" : "status"} aria-live="polite" initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className={cn("flex items-start gap-3 rounded-2xl border p-4 text-sm leading-6", tone === "error" && "border-red-200 bg-red-50 text-red-800", tone === "success" && "border-emerald-200 bg-emerald-50 text-emerald-800", tone === "info" && "border-indigo-200 bg-indigo-50 text-indigo-800")}><Icon size={18} className="mt-0.5 shrink-0" />{children}</motion.div>;
}
