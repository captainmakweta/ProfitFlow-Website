"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight, BarChart3, Bell, Boxes, CheckCircle2, ChevronDown,
  CircleUserRound, Contact, CreditCard, DollarSign, FileText, Gauge, Headphones,
  LifeBuoy, Receipt, Rocket, SearchCheck, ShoppingCart,
  Store, Target, Truck, UserRoundCog, UsersRound, WalletCards, Wrench,
} from "lucide-react";
import { useState } from "react";
import { supportCategories } from "@/data/support-categories";
import { popularSupportArticles } from "@/data/support-articles";
import type { SupportArticle, SupportCategory } from "@/types/support";
import { SupportSearch } from "./support-shared";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { Button } from "@/components/ui/button";
import { externalLinks } from "@/config/external-links";

const categoryIcons = [Rocket, CircleUserRound, Store, Boxes, ShoppingCart, Contact, Truck, UserRoundCog, DollarSign, BarChart3, CreditCard, Wrench];
const quickActions = [
  { icon: Rocket, title: "Getting Started", description: "Set up ProfitFlow step by step.", href: "/support/getting-started" },
  { icon: WalletCards, title: "View Pricing", description: "Compare available subscription plans.", href: "/pricing" },
  { icon: Headphones, title: "Contact Support", description: "Reach the official ProfitFlow team.", href: "/contact" },
  { icon: Wrench, title: "Report a Problem", description: "Get help with a technical issue.", href: "/support/troubleshooting" },
];
const journey = [
  ["Create your account", "Register with contact details you can access."],
  ["Set up your business profile", "Add the details used across your workspace."],
  ["Add products and stock", "Create products and enter opening quantities."],
  ["Add customers and suppliers", "Organize the people your business works with."],
  ["Record your first sale", "Complete a sale and record its payment status."],
  ["Review your reports", "Use business records to understand performance."],
];
const featureGuides = [
  ["Dashboard", Gauge, "/support/getting-started"], ["Inventory", Boxes, "/support/inventory"],
  ["Sales", ShoppingCart, "/support/sales"], ["Customers", UsersRound, "/support/customers"],
  ["Suppliers", Truck, "/support/suppliers"], ["Employees", UserRoundCog, "/support/employees"],
  ["Expenses", DollarSign, "/support/expenses"], ["Reports", BarChart3, "/support/reports"],
  ["Notifications", Bell, "/support/business-setup"], ["Targets", Target, "/support/business-setup"],
  ["Invoices", FileText, "/support/sales"], ["Receipts", Receipt, "/support/sales"],
  ["Installment Sales", WalletCards, "/support/customers"], ["Credit Sales", CreditCard, "/support/customers"],
] as const;
const problems = [
  ["Unable to sign in", "Check that your email and password are entered correctly. If the issue continues, reset your password or review the full sign-in guide.", "/support/account"],
  ["Password reset email not received", "Check spam and verify that you entered the registered email. Delivery can take a few minutes; contact support if it still does not arrive.", "/support/account"],
  ["Data is not synchronizing", "Confirm that your connection is stable and allow pending changes time to sync. Avoid repeating entries while synchronization is pending.", "/support/troubleshooting"],
  ["Images are loading slowly", "Test another connection and reduce other network activity. Persistent delays may require device and connection details for diagnosis.", "/support/troubleshooting"],
  ["Notifications are not appearing", "Review ProfitFlow notification preferences and your device permissions. Some device battery settings can delay alerts.", "/support/business-setup"],
  ["Receipt or invoice is not printing", "Confirm that the printer is connected and selected. Remember: invoices can remain unpaid, while receipts confirm completed payment.", "/support/troubleshooting"],
  ["Subscription appears inactive", "Confirm that payment completed and restart the app after reconnecting. Contact billing support if the status does not refresh.", "/support/subscriptions"],
  ["App is running slowly", "Close unused apps, check available device storage, and use a stable connection. Support may need device details if performance remains poor.", "/support/troubleshooting"],
] as const;

export function SupportHome() {
  const reduced = usePrefersReducedMotion();
  const reveal = { initial: reduced ? false : { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: .15 }, transition: { duration: .5 } };
  return <div className="overflow-hidden bg-[color:var(--background)]">
    <section className="relative border-b border-[color:var(--border)] bg-gradient-to-b from-indigo-50 via-white to-slate-50 px-4 py-20 text-center sm:px-6 sm:py-28">
      <div aria-hidden="true" className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-[color:var(--primary)]/15 blur-3xl" />
      <motion.div initial={reduced ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative mx-auto max-w-4xl">
        <span className="text-xs font-bold uppercase tracking-[.22em] text-[color:var(--primary)]">ProfitFlow Help Center</span>
        <h1 className="mt-5 text-4xl font-extrabold tracking-[-.04em] sm:text-6xl">How can we help you?</h1>
        <p className="mx-auto mb-9 mt-5 max-w-2xl text-base leading-7 text-[color:var(--muted-foreground)] sm:text-lg">Find answers, explore guides, and get the support you need to make the most of ProfitFlow.</p>
        <SupportSearch large />
      </motion.div>
    </section>

    <section className="relative z-10 -mt-6 px-4 sm:px-6 lg:px-8"><div className="mx-auto grid max-w-[var(--container-xl)] gap-3 sm:grid-cols-2 lg:grid-cols-4">{quickActions.map(({ icon: Icon, ...action }) => <motion.div key={action.title} whileHover={reduced ? undefined : { y: -5 }}><Link href={action.href} className="group flex h-full items-center gap-4 rounded-2xl border border-[color:var(--border)] bg-white p-4 shadow-[var(--shadow-md)] transition hover:border-[color:var(--primary)]/30 hover:shadow-[var(--shadow-lg)]"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-[color:var(--primary)]"><Icon size={20} /></span><span className="min-w-0"><span className="block text-sm font-bold">{action.title}</span><span className="mt-1 block text-xs leading-5 text-[color:var(--muted-foreground)]">{action.description}</span></span><ArrowRight size={15} className="ml-auto shrink-0 text-[color:var(--primary)] transition-transform group-hover:translate-x-1" /></Link></motion.div>)}</div></section>

    <section className="px-4 py-20 sm:px-6 lg:px-8"><motion.div {...reveal} className="mx-auto max-w-[var(--container-xl)]"><SectionHeading eyebrow="Browse help" title="Support categories" description="Choose the area that best matches what you want to do." /><div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{supportCategories.map((category, index) => <SupportCategoryCard key={category.slug} category={category} icon={categoryIcons[index]} reduced={reduced} />)}</div></motion.div></section>

    <section className="border-y border-[color:var(--border)] bg-[color:var(--surface-muted)] px-4 py-20 sm:px-6 lg:px-8"><motion.div {...reveal} className="mx-auto max-w-[var(--container-xl)]"><SectionHeading eyebrow="Most visited" title="Popular Help Articles" description="Clear guides for the tasks ProfitFlow users complete most often." /><div className="mt-9 grid gap-4 md:grid-cols-2">{popularSupportArticles.map((article) => <SupportArticleCard key={article.id} article={article} />)}</div></motion.div></section>

    <GettingStartedSteps reduced={reduced} reveal={reveal} />

    <section className="border-y border-[color:var(--border)] bg-gradient-to-b from-indigo-50/60 to-white px-4 py-20 sm:px-6 lg:px-8"><motion.div {...reveal} className="mx-auto max-w-[var(--container-xl)]"><SectionHeading eyebrow="Feature guides" title="Explore ProfitFlow by Feature" description="Go directly to guidance for the part of ProfitFlow you are using." /><div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7">{featureGuides.map(([title, Icon, href]) => <Link key={title} href={href} className="group flex min-h-32 flex-col items-center justify-center rounded-2xl border border-[color:var(--border)] bg-white p-4 text-center shadow-[var(--shadow-sm)] transition hover:-translate-y-1 hover:border-[color:var(--primary)]/30 hover:shadow-[var(--shadow-md)]"><Icon size={21} className="text-[color:var(--primary)]" /><span className="mt-3 text-sm font-bold">{title}</span></Link>)}</div></motion.div></section>

    <section className="px-4 py-20 sm:px-6 lg:px-8"><div className="mx-auto grid max-w-[var(--container-xl)] gap-8 lg:grid-cols-[1.35fr_.65fr]"><motion.div {...reveal}><SectionHeading eyebrow="Troubleshooting" title="Common Problems and Solutions" description="Start with these checks, then open the full guide if the issue continues." /><TroubleshootingAccordion /></motion.div><motion.div {...reveal}><SupportStatusCard /></motion.div></div></section>

    <section className="px-4 pb-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-[var(--container-xl)] flex-col items-center justify-between gap-5 rounded-3xl border border-indigo-100 bg-indigo-50 p-6 text-center sm:p-8 md:flex-row md:text-left">
        <div>
          <h2 className="text-2xl font-extrabold text-indigo-950">Need to sign in?</h2>
          <p className="mt-2 text-sm leading-6 text-indigo-900">Continue to the official ProfitFlow application to access your account.</p>
        </div>
        <Button href={externalLinks.webApp} className="min-h-12 shrink-0">Open ProfitFlow Web App</Button>
      </div>
    </section>

    <SupportContactCTA />
  </div>;
}

export function SupportCategoryCard({ category, icon: Icon, reduced }: { category: SupportCategory; icon: typeof Rocket; reduced: boolean }) {
  return <motion.div whileHover={reduced ? undefined : { y: -6 }}><Link href={`/support/${category.slug}`} className="group flex h-full flex-col rounded-3xl border border-[color:var(--border)] bg-white p-6 shadow-[var(--shadow-md)] transition hover:border-[color:var(--primary)]/30 hover:shadow-[var(--shadow-lg)]"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[color:var(--primary)] to-emerald-500 text-white shadow-md"><Icon size={22} /></span><h3 className="mt-5 text-lg font-bold group-hover:text-[color:var(--primary)]">{category.title}</h3><p className="mt-2 flex-1 text-sm leading-6 text-[color:var(--muted-foreground)]">{category.description}</p><span className="mt-5 flex items-center justify-between text-xs font-semibold text-[color:var(--muted-foreground)]">{category.articleCount} articles<span className="flex items-center gap-1 text-[color:var(--primary)]">View Articles<ArrowRight size={14} /></span></span></Link></motion.div>;
}
export function SupportArticleCard({ article }: { article: SupportArticle }) {
  return <Link href={`/support/${article.categorySlug}`} className="group flex items-center gap-4 rounded-2xl border border-[color:var(--border)] bg-white p-5 shadow-[var(--shadow-sm)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-md)]"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-[color:var(--primary)]"><SearchCheck size={19} /></span><span className="min-w-0 flex-1"><span className="block font-bold">{article.title}</span><span className="mt-1 block text-xs text-[color:var(--muted-foreground)]">{article.category} · {article.readingTime} min read</span></span><ArrowRight size={17} className="shrink-0 text-[color:var(--primary)] transition-transform group-hover:translate-x-1" /></Link>;
}
export function GettingStartedSteps({ reduced, reveal }: { reduced: boolean; reveal: object }) {
  return <section className="px-4 py-20 sm:px-6 lg:px-8"><motion.div {...reveal} className="mx-auto max-w-[var(--container-xl)]"><SectionHeading eyebrow="Guided setup" title="New to ProfitFlow?" description="Follow these steps to set up your business and begin managing operations with confidence." /><ol className="relative mt-10 grid gap-4 lg:grid-cols-6"><div aria-hidden="true" className="absolute left-[8%] right-[8%] top-7 hidden h-0.5 bg-gradient-to-r from-[color:var(--primary)] to-emerald-500 lg:block" />{journey.map(([title, description], index) => <motion.li key={title} whileHover={reduced ? undefined : { y: -4 }} className="relative rounded-2xl border border-[color:var(--border)] bg-white p-5 shadow-[var(--shadow-sm)]"><span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[color:var(--primary)] text-sm font-bold text-white ring-4 ring-white">{index + 1}</span><h3 className="mt-4 text-sm font-bold">{title}</h3><p className="mt-2 text-xs leading-5 text-[color:var(--muted-foreground)]">{description}</p></motion.li>)}</ol></motion.div></section>;
}
export function TroubleshootingAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  return <div className="mt-8 space-y-3">{problems.map(([question, answer, href], index) => { const expanded = open === index; return <div key={question} className="overflow-hidden rounded-2xl border border-[color:var(--border)] bg-white shadow-[var(--shadow-sm)]"><h3><button onClick={() => setOpen(expanded ? null : index)} aria-expanded={expanded} aria-controls={`problem-${index}`} className="flex min-h-14 w-full items-center justify-between gap-4 p-4 text-left text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[color:var(--primary)]">{question}<ChevronDown size={17} className={`shrink-0 transition-transform ${expanded ? "rotate-180 text-[color:var(--primary)]" : ""}`} /></button></h3><AnimatePresence initial={false}>{expanded && <motion.div id={`problem-${index}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}><div className="border-t border-[color:var(--border)] px-4 pb-4 pt-3"><p className="text-sm leading-6 text-[color:var(--muted-foreground)]">{answer}</p><Link href={href} className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[color:var(--primary)]">Read the full guide<ArrowRight size={13} /></Link></div></motion.div>}</AnimatePresence></div>; })}</div>;
}
export function SupportStatusCard() {
  // Status values are static for now. Connect this component to the production monitoring service before presenting live incident data.
  const services = ["App Services", "Authentication", "Cloud Sync", "Notifications", "Payments"];
  return <aside className="rounded-3xl border border-[color:var(--border)] bg-gradient-to-br from-slate-950 to-indigo-950 p-6 text-white shadow-[var(--shadow-lg)] lg:sticky lg:top-24"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10"><LifeBuoy size={21} /></span><h2 className="mt-5 text-xl font-extrabold">ProfitFlow Service Status</h2><p className="mt-2 text-sm leading-6 text-indigo-100">Current service indicators. Live monitoring integration is planned.</p><ul className="mt-6 space-y-3">{services.map((service) => <li key={service} className="flex items-center justify-between gap-3 rounded-xl bg-white/5 px-3 py-3 text-sm"><span>{service}</span><span className="flex items-center gap-2 text-xs font-semibold text-emerald-300"><CheckCircle2 size={14} />Operational</span></li>)}</ul></aside>;
}
export function SupportContactCTA() {
  return <section className="px-4 pb-20 sm:px-6 lg:px-8"><div className="mx-auto max-w-[var(--container-xl)] rounded-[2rem] bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-950 p-8 text-center text-white shadow-[var(--shadow-lg)] sm:p-12"><Headphones size={30} className="mx-auto text-indigo-300" /><h2 className="mt-5 text-3xl font-extrabold">Still need help?</h2><p className="mx-auto mt-4 max-w-2xl leading-7 text-indigo-100">Our support team is available to help with technical issues, billing questions, and general enquiries.</p><p className="mt-3 text-xs text-slate-400">Monday – Saturday · 8:00 AM – 6:00 PM East Africa Time · Typical response within 24 hours</p><div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><a href="https://wa.me/255747461440" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full bg-emerald-500 px-5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Chat on WhatsApp</a><a href="mailto:profitflow.support@gmail.com" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/20 bg-white/10 px-5 text-sm font-bold transition hover:-translate-y-0.5 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Send Email</a><Link href="/contact" className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-5 text-sm font-bold text-[color:var(--primary)] transition hover:-translate-y-0.5 hover:bg-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Contact Support</Link></div></div></section>;
}
function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <div className="max-w-3xl"><span className="text-xs font-bold uppercase tracking-[.18em] text-[color:var(--primary)]">{eyebrow}</span><h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2><p className="mt-3 leading-7 text-[color:var(--muted-foreground)]">{description}</p></div>;
}
