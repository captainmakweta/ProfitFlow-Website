"use client";

import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { cn } from "@/utils/cn";

export function PasswordField({ id, label, value, onChange, error, autoComplete = "current-password" }: { id: string; label: string; value: string; onChange: (value: string) => void; error?: string; autoComplete?: "current-password" | "new-password" }) {
  const [visible, setVisible] = useState(false);
  return <div><label htmlFor={id} className="text-sm font-semibold">{label}</label><div className="relative mt-2"><input id={id} name={id} type={visible ? "text" : "password"} value={value} onChange={(event) => onChange(event.target.value)} autoComplete={autoComplete} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} className={cn("w-full rounded-2xl border bg-white px-4 py-3 pr-12 text-sm outline-none transition focus:ring-4", error ? "border-[color:var(--danger)] focus:ring-red-100" : "border-[color:var(--border)] focus:border-[color:var(--primary)] focus:ring-indigo-100")} /><button type="button" onClick={() => setVisible((current) => !current)} aria-label={visible ? "Hide password" : "Show password"} className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xl text-[color:var(--muted-foreground)] hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)]">{visible ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>{error && <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-medium text-[color:var(--danger)]">{error}</p>}</div>;
}
