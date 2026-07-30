"use client";

import { useState } from "react";
import { externalLinks } from "@/config/external-links";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Bell,
  Check,
  CheckCircle2,
  ChevronDown,
  Cloud,
  CreditCard,
  Headphones,
  Layers3,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  WalletCards,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/utils/cn";

type Plan = {
  id: string;
  name: string;
  billing: string;
  price: string;
  badge: string;
  action: string;
  featured?: boolean;
};

const plans: Plan[] = [
  { id: "trial", name: "14-Day Free Trial", billing: "Try everything for 14 days", price: "FREE", badge: "Best Way to Start", action: "Start Free Trial" },
  { id: "monthly", name: "Monthly", billing: "One month of access", price: "TZS 10,000", badge: "Flexible", action: "Choose Monthly" },
  { id: "quarterly", name: "3 Months", billing: "90 days of access", price: "TZS 30,000", badge: "Most Popular", action: "Choose Quarterly", featured: true },
  { id: "semi-annual", name: "6 Months", billing: "180 days of access", price: "TZS 50,000", badge: "Best Value", action: "Choose Semi-Annual" },
  { id: "annual", name: "Annual", billing: "365 days of access", price: "TZS 100,000", badge: "Maximum Savings", action: "Choose Annual" },
];

const trialFeatures = [
  "Full access",
  "Unlimited products",
  "Unlimited inventory",
  "Unlimited sales",
  "Customers",
  "Suppliers",
  "Employees",
  "Reports",
  "Cloud Sync",
  "Notifications",
  "All premium features",
];

const comparisonFeatures = [
  "Inventory",
  "Sales",
  "Invoices",
  "Receipts",
  "Customers",
  "Suppliers",
  "Employees",
  "Expenses",
  "Reports",
  "Cloud Sync",
  "Notifications",
  "Offline Support",
  "Future Updates",
];

const pricingReasons = [
  { title: "Affordable for every business", description: "Straightforward subscription options designed for businesses at every stage.", icon: WalletCards },
  { title: "Everything included", description: "Every plan provides the same complete ProfitFlow feature set.", icon: Layers3 },
  { title: "No hidden charges", description: "The displayed subscription price is clear, with no feature-tier surprises.", icon: ShieldCheck },
  { title: "Scale as your business grows", description: "Change subscription duration when your operating needs evolve.", icon: TrendingUp },
];

const steps = [
  { title: "Create your account", description: "Register your business and complete the initial setup." },
  { title: "Enjoy your 14-day free trial", description: "Explore the complete ProfitFlow experience without payment." },
  { title: "Choose a subscription plan", description: "Select the duration that works best for your business." },
  { title: "Keep growing your business", description: "Continue managing daily operations with one connected platform." },
];

const paymentItems = [
  { title: "14-day free trial", description: "Explore every premium feature for 14 days.", icon: Sparkles },
  { title: "No payment required", description: "Create an account and begin the trial without payment.", icon: CreditCard },
  { title: "Subscribe after the trial", description: "Choose a paid duration when your free trial ends.", icon: CheckCircle2 },
  { title: "Renew anytime", description: "Return and renew with the duration that suits your business.", icon: RefreshCw },
  { title: "Upgrade anytime", description: "Move to a longer subscription duration as your needs change.", icon: TrendingUp },
];

const faqs = [
  { question: "Do I need a card to start?", answer: "No. You can create your account and begin the 14-day free trial without providing a payment card." },
  { question: "Can I cancel anytime?", answer: "You can decide not to renew your subscription. Your current access continues for the subscription period you selected." },
  { question: "Can I upgrade later?", answer: "Yes. You can choose a longer subscription duration when you are ready to renew or grow." },
  { question: "What happens after my trial ends?", answer: "You will need to choose a subscription duration to continue using paid ProfitFlow services after the 14-day trial." },
  { question: "Do all plans include every feature?", answer: "Yes. Every listed plan includes the complete ProfitFlow feature set. The only difference is subscription duration." },
  { question: "Will I lose my data if my subscription expires?", answer: "Access may be limited after expiry. Retention and recovery remain subject to ProfitFlow’s current data-retention policy, so keep any business records you are required to retain." },
];

const trustItems = [
  { label: "Secure Payments", icon: ShieldCheck },
  { label: "Cloud Backup", icon: Cloud },
  { label: "Continuous Updates", icon: Bell },
  { label: "Reliable Customer Support", icon: Headphones },
];

export function PricingContentSection() {
  const reducedMotion = usePrefersReducedMotion();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const reveal = (delay = 0) => ({
    initial: reducedMotion ? false : { opacity: 0, y: 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <div className="overflow-hidden bg-white">
      <section className="relative border-b border-[color:var(--border)] bg-gradient-to-b from-indigo-50/80 via-white to-slate-50 px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div aria-hidden="true" className="absolute left-[8%] top-8 h-72 w-72 rounded-full bg-[color:var(--primary)]/10 blur-3xl" />
        <div aria-hidden="true" className="absolute bottom-0 right-[6%] h-80 w-80 rounded-full bg-[color:var(--accent)]/10 blur-3xl" />
        <motion.div {...reveal()} className="relative mx-auto max-w-4xl text-center">
          <p className="text-xs font-bold uppercase tracking-[.22em] text-[color:var(--primary)]">Pricing</p>
          <h1 className="mt-5 text-4xl font-extrabold tracking-[-.035em] text-[color:var(--foreground)] sm:text-5xl lg:text-6xl">
            Simple pricing that grows with your business.
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-[color:var(--muted-foreground)] sm:text-lg">
            Start with a 14-day free trial and upgrade whenever you&apos;re ready. Every plan includes the full ProfitFlow experience.
          </p>
          <span className="mt-7 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-2 text-sm font-bold text-emerald-700 shadow-[var(--shadow-sm)] backdrop-blur-xl">
            <CheckCircle2 size={17} aria-hidden="true" /> No hidden fees
          </span>
        </motion.div>
      </section>

      <section aria-labelledby="plans-heading" className="border-b border-[color:var(--border)] px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-[var(--container-2xl)]">
          <SectionHeading eyebrow="Choose your plan" title="One complete product. Five flexible options." description="Every option includes the same features. Choose only how long you want to subscribe." id="plans-heading" />
          <div className="mt-12 grid items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-5">
            {plans.map((plan, index) => (
              <motion.article
                key={plan.id}
                {...reveal(index * 0.05)}
                whileHover={reducedMotion ? undefined : { y: -6 }}
                className={cn(
                  "relative flex min-w-0 flex-col rounded-3xl border p-6 shadow-[var(--shadow-md)] transition-shadow hover:shadow-[var(--shadow-lg)]",
                  plan.featured
                    ? "border-[color:var(--primary)] bg-gradient-to-b from-slate-950 to-indigo-950 text-white xl:-translate-y-3"
                    : "border-[color:var(--border)] bg-white/90 text-[color:var(--foreground)] backdrop-blur-xl",
                )}
              >
                <span className={cn("mb-5 inline-flex w-fit rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider", plan.featured ? "bg-white/10 text-indigo-100 ring-1 ring-white/20" : "bg-indigo-50 text-[color:var(--primary)]")}>{plan.badge}</span>
                <h3 className="text-xl font-extrabold">{plan.name}</h3>
                <p className={cn("mt-1 text-xs", plan.featured ? "text-indigo-200" : "text-[color:var(--muted-foreground)]")}>{plan.billing}</p>
                <p className="mt-5 whitespace-nowrap text-2xl font-extrabold tracking-tight">{plan.price}</p>
                <div className={cn("my-6 h-px", plan.featured ? "bg-white/15" : "bg-[color:var(--border)]")} />
                <ul className="flex-1 space-y-2.5">
                  {(plan.id === "trial" ? trialFeatures : ["Everything in the free trial", "All premium features", "Unlimited core workflows", "Cloud Sync", "Notifications", "Future Updates"]).map((feature) => (
                    <li key={feature} className={cn("flex items-start gap-2 text-xs leading-5", plan.featured ? "text-slate-200" : "text-slate-600")}>
                      <Check size={15} strokeWidth={3} className="mt-0.5 shrink-0 text-emerald-500" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  href={externalLinks.webApp}
                  variant={plan.featured ? "inverse" : "primary"}
                  className="mt-7 min-h-12 w-full px-3 text-xs"
                  aria-label={`${plan.action} — ${plan.price}`}
                >
                  {plan.action}
                </Button>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="comparison-heading" className="border-b border-[color:var(--border)] bg-[color:var(--surface-muted)] px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-[var(--container-xl)]">
          <SectionHeading eyebrow="Compare features" title="Everything is included." description="The only difference between plans is subscription duration." id="comparison-heading" />
          <motion.div {...reveal()} className="mt-10 overflow-hidden rounded-3xl border border-[color:var(--border)] bg-white shadow-[var(--shadow-lg)]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                <caption className="sr-only">Comparison of features included with every ProfitFlow plan</caption>
                <thead className="bg-slate-950 text-white">
                  <tr>
                    <th scope="col" className="sticky left-0 z-10 bg-slate-950 px-5 py-4 font-bold">Feature</th>
                    {plans.map((plan) => <th scope="col" key={plan.id} className="px-4 py-4 text-center text-xs font-bold">{plan.name}</th>)}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[color:var(--border)]">
                  {comparisonFeatures.map((feature) => (
                    <tr key={feature} className="transition-colors hover:bg-indigo-50/50">
                      <th scope="row" className="sticky left-0 bg-white px-5 py-3.5 font-semibold text-[color:var(--foreground)]">{feature}</th>
                      {plans.map((plan) => <td key={plan.id} className="px-4 py-3.5 text-center"><CheckCircle2 size={18} className="mx-auto text-emerald-600" aria-hidden="true" /><span className="sr-only">Included</span></td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      <section aria-labelledby="why-pricing-heading" className="border-b border-[color:var(--border)] px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-[var(--container-xl)]">
          <SectionHeading eyebrow="Why our pricing" title="Built to make the decision simple." id="why-pricing-heading" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pricingReasons.map(({ icon: Icon, title, description }, index) => (
              <motion.article key={title} {...reveal(index * 0.06)} whileHover={reducedMotion ? undefined : { y: -5 }} className="rounded-3xl border border-[color:var(--border)] bg-white p-6 shadow-[var(--shadow-md)] transition-shadow hover:shadow-[var(--shadow-lg)]">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[color:var(--primary)]/10 text-[color:var(--primary)]"><Icon size={22} aria-hidden="true" /></span>
                <h3 className="mt-5 text-lg font-extrabold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[color:var(--muted-foreground)]">{description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="how-it-works-heading" className="border-b border-[color:var(--border)] bg-gradient-to-b from-white to-indigo-50/50 px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-[var(--container-xl)]">
          <SectionHeading eyebrow="How it works" title="Start in minutes. Grow at your pace." id="how-it-works-heading" />
          <div className="relative mt-12">
            <div aria-hidden="true" className="absolute left-[12%] right-[12%] top-7 hidden h-px bg-gradient-to-r from-transparent via-[color:var(--primary)]/40 to-transparent lg:block" />
            <ol className="relative grid gap-6 lg:grid-cols-4">
              {steps.map((step, index) => (
                <motion.li key={step.title} {...reveal(index * 0.07)} className="relative rounded-3xl border border-[color:var(--border)] bg-white p-6 text-center shadow-[var(--shadow-md)]">
                  <span className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[color:var(--primary)] to-[color:var(--accent)] text-lg font-extrabold text-white shadow-lg">{index + 1}</span>
                  <h3 className="mt-5 font-extrabold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[color:var(--muted-foreground)]">{step.description}</p>
                  {index < steps.length - 1 && <ArrowRight size={18} className="mx-auto mt-5 rotate-90 text-[color:var(--primary)] lg:hidden" aria-hidden="true" />}
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section aria-labelledby="payment-heading" className="border-b border-[color:var(--border)] px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-[var(--container-xl)]">
          <SectionHeading eyebrow="Payment information" title="Start free, then subscribe when ready." id="payment-heading" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {paymentItems.map(({ icon: Icon, title, description }, index) => (
              <motion.article key={title} {...reveal(index * 0.05)} className="rounded-3xl border border-[color:var(--border)] bg-white/80 p-5 shadow-[var(--shadow-md)] backdrop-blur-xl">
                <Icon size={21} className="text-[color:var(--primary)]" aria-hidden="true" />
                <h3 className="mt-4 text-sm font-extrabold">{title}</h3>
                <p className="mt-2 text-xs leading-6 text-[color:var(--muted-foreground)]">{description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="pricing-faq-heading" className="border-b border-[color:var(--border)] bg-[color:var(--surface-muted)] px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="Pricing FAQ" title="Frequently asked questions" id="pricing-faq-heading" />
          <div className="mt-10 space-y-3">
            {faqs.map((faq, index) => {
              const expanded = openFaq === index;
              const panelId = `pricing-faq-panel-${index}`;
              return (
                <div key={faq.question} className="overflow-hidden rounded-2xl border border-[color:var(--border)] bg-white shadow-[var(--shadow-sm)]">
                  <h3>
                    <button type="button" onClick={() => setOpenFaq(expanded ? null : index)} aria-expanded={expanded} aria-controls={panelId} className="flex min-h-14 w-full items-center justify-between gap-4 p-5 text-left font-bold transition-colors hover:text-[color:var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[color:var(--primary)]">
                      {faq.question}
                      <ChevronDown size={18} className={cn("shrink-0 transition-transform", expanded && "rotate-180 text-[color:var(--primary)]")} aria-hidden="true" />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {expanded && (
                      <motion.div id={panelId} role="region" aria-label={faq.question} initial={reducedMotion ? false : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={reducedMotion ? { display: "none" } : { height: 0, opacity: 0 }}>
                        <p className="border-t border-[color:var(--border)] px-5 pb-5 pt-4 text-sm leading-7 text-[color:var(--muted-foreground)]">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section aria-label="Pricing trust indicators" className="px-4 py-10 sm:px-6 lg:px-8">
        <motion.div {...reveal()} className="mx-auto grid max-w-[var(--container-xl)] gap-4 rounded-3xl border border-indigo-100 bg-indigo-50/70 p-6 shadow-[var(--shadow-md)] sm:grid-cols-2 sm:p-8 lg:grid-cols-4">
          {trustItems.map(({ icon: Icon, label }) => <span key={label} className="flex min-h-12 items-center justify-center gap-3 rounded-2xl bg-white/70 px-4 text-sm font-bold text-indigo-950"><Icon size={19} className="text-[color:var(--primary)]" aria-hidden="true" />{label}</span>)}
        </motion.div>
      </section>

      <section className="px-4 pb-20 pt-10 sm:px-6 sm:pb-24 lg:px-8">
        <motion.div {...reveal()} className="relative mx-auto max-w-[var(--container-xl)] overflow-hidden rounded-[2rem] bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-950 p-8 text-center text-white shadow-[var(--shadow-lg)] sm:p-12 lg:p-16">
          <div aria-hidden="true" className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[color:var(--primary)]/30 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-[color:var(--accent)]/30 blur-3xl" />
          <div className="relative mx-auto max-w-3xl">
            <Rocket size={28} className="mx-auto text-indigo-200" aria-hidden="true" />
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">Ready to transform your business?</h2>
            <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-300">Bring sales, inventory, customers, and business growth into one connected workspace.</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href={externalLinks.webApp} variant="inverse" className="min-h-12 min-w-44"><Rocket size={17} className="mr-2" aria-hidden="true" />Start Free Trial</Button>
              <Button href="/contact" variant="inverseOutline" className="min-h-12 min-w-44">Contact Sales</Button>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

function SectionHeading({ eyebrow, title, description, id }: { eyebrow: string; title: string; description?: string; id: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-xs font-bold uppercase tracking-[.18em] text-[color:var(--primary)]">{eyebrow}</p>
      <h2 id={id} className="mt-3 text-3xl font-extrabold tracking-tight text-[color:var(--foreground)] sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-base leading-7 text-[color:var(--muted-foreground)]">{description}</p>}
    </div>
  );
}
