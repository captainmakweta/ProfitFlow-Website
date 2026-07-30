import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  BarChart3,
  Boxes,
  CheckCircle2,
  Cloud,
  ReceiptText,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import { WebAppLink } from "@/components/ui/web-app-link";

export const metadata: Metadata = {
  title: "Access Your Account | ProfitFlow",
  description: "Open the official ProfitFlow web application to access your business account.",
  alternates: { canonical: "/login" },
  robots: { index: false, follow: false },
  openGraph: {
    title: "Access Your ProfitFlow Account",
    description: "Continue to the official ProfitFlow web application.",
    url: "/login",
  },
  twitter: {
    card: "summary",
    title: "Access Your ProfitFlow Account",
    description: "Continue to the official ProfitFlow web application.",
  },
};

const highlights = [
  { icon: Boxes, label: "Sales and inventory" },
  { icon: UsersRound, label: "Customers and suppliers" },
  { icon: ReceiptText, label: "Employees and expenses" },
  { icon: BarChart3, label: "Reports and business insights" },
  { icon: Cloud, label: "Cloud synchronization" },
];

export default function LoginPage() {
  return (
    <section className="relative overflow-hidden bg-slate-950 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,.28),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(14,165,233,.16),transparent_34%)]" />
      <div className="relative mx-auto grid max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 bg-white shadow-2xl lg:grid-cols-[1.05fr_.95fr]">
        <div className="bg-gradient-to-br from-indigo-700 via-[color:var(--primary)] to-slate-950 p-7 text-white sm:p-10 lg:p-14">
          <Link href="/" aria-label="ProfitFlow home" className="inline-flex rounded-xl bg-white p-3">
            <Image
              src="/assets/logo/profitflow-logo-horizontal.png"
              alt="ProfitFlow"
              width={190}
              height={54}
              className="h-auto w-[160px] sm:w-[190px]"
              priority
            />
          </Link>
          <p className="mt-12 text-sm font-bold uppercase tracking-[.2em] text-indigo-200">
            Manage Better. Profit More.
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Access your ProfitFlow Account
          </h1>
          <p className="mt-5 max-w-xl leading-8 text-indigo-100">
            Continue to the secure ProfitFlow web application to manage your business.
          </p>
          <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {highlights.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 text-sm font-semibold">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10">
                  <Icon size={18} aria-hidden="true" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center bg-white p-7 sm:p-10 lg:p-14">
          <div className="w-full">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-[color:var(--primary)]">
              <ShieldCheck size={27} aria-hidden="true" />
            </span>
            <p className="mt-7 text-xs font-bold uppercase tracking-[.18em] text-[color:var(--primary)]">
              Secure app access
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950">
              Continue to ProfitFlow
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Account access and registration are handled in the official ProfitFlow
              application.
            </p>
            <div className="mt-8 space-y-3">
              <WebAppLink className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[color:var(--primary)] px-6 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:opacity-90">
                Open ProfitFlow Web App
              </WebAppLink>
              <WebAppLink className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-[color:var(--primary)] bg-white px-6 text-sm font-bold text-[color:var(--primary)] transition hover:bg-indigo-50">
                Create an Account
              </WebAppLink>
              <Link href="/support" className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-slate-200 bg-white px-6 text-sm font-bold text-slate-800 transition hover:border-indigo-300">
                Help Center
              </Link>
            </div>
            <p className="mt-6 flex items-start gap-2 rounded-2xl bg-slate-50 p-4 text-xs leading-5 text-slate-600">
              <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" />
              You are about to open the official ProfitFlow application.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold">
              <WebAppLink className="inline-flex items-center text-[color:var(--primary)] hover:underline">Forgot Password</WebAppLink>
              <Link href="/contact" className="text-[color:var(--primary)] hover:underline">Contact Support</Link>
              <Link href="/" className="text-slate-600 hover:text-[color:var(--primary)]">Back to Homepage</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
