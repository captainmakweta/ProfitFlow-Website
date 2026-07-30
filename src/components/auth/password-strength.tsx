"use client";

import { Check, Circle } from "lucide-react";
import { motion } from "framer-motion";
import { passwordRequirements, passwordScore } from "@/lib/validation/password-schema";

export function PasswordStrength({ password }: { password: string }) {
  const score = passwordScore(password);
  const label = score <= 1 ? "Very weak" : score === 2 ? "Weak" : score === 3 ? "Fair" : score === 4 ? "Good" : "Strong";
  return <div aria-live="polite"><div className="flex items-center justify-between text-xs"><span className="font-semibold">Password strength</span><span className="text-[color:var(--muted-foreground)]">{label}</span></div><div className="mt-2 grid grid-cols-5 gap-1.5">{[1,2,3,4,5].map((value) => <span key={value} className="h-1.5 overflow-hidden rounded-full bg-slate-200"><motion.span initial={false} animate={{ width: score >= value ? "100%" : "0%" }} className="block h-full bg-gradient-to-r from-[color:var(--primary)] to-emerald-500" /></span>)}</div><ul className="mt-3 grid gap-1.5 sm:grid-cols-2">{passwordRequirements.map((requirement) => { const met = requirement.test(password); return <li key={requirement.label} className={`flex items-center gap-2 text-xs ${met ? "text-emerald-700" : "text-[color:var(--muted-foreground)]"}`}>{met ? <Check size={13} /> : <Circle size={9} />}{requirement.label}</li>; })}</ul></div>;
}
