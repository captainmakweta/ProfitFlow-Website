"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  BarChart3,
  Boxes,
  Check,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Gauge,
  Lightbulb,
  Lock,
  ReceiptText,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Store,
  Truck,
  UserRoundCog,
  UsersRound,
  WalletCards,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { externalLinks } from "@/config/external-links";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

type ProductScreen = {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  benefits: string[];
};

const screens: ProductScreen[] = [
  {
    id: "dashboard",
    title: "Dashboard",
    description: "Monitor business performance and important activity from a clear central view.",
    image: "/assets/screenshots/dashboard.png",
    alt: "ProfitFlow dashboard showing business performance cards and operational summaries",
    benefits: ["See key activity at a glance", "Spot trends sooner", "Keep daily priorities visible"],
  },
  {
    id: "sales",
    title: "Sales",
    description: "Record sales quickly and keep each completed transaction connected to your records.",
    image: "/assets/screenshots/sales.png",
    alt: "ProfitFlow sales screen with transaction tools and sales records",
    benefits: ["Faster sales workflow", "Clear payment records", "Connected stock updates"],
  },
  {
    id: "inventory",
    title: "Inventory",
    description: "Track stock accurately across your business and understand what is available.",
    image: "/assets/screenshots/inventory.png",
    alt: "ProfitFlow inventory overview showing stock-management options",
    benefits: ["Accurate stock visibility", "Organized categories", "Simpler stock control"],
  },
  {
    id: "products",
    title: "Products",
    description: "Keep product details, prices, quantities, and barcodes organized in one catalog.",
    image: "/assets/screenshots/inventory products.png",
    alt: "ProfitFlow product inventory list with product details and quantities",
    benefits: ["Central product catalog", "Consistent pricing", "Barcode-ready records"],
  },
  {
    id: "customers",
    title: "Customers",
    description: "Manage customer relationships and keep useful customer records close to each sale.",
    image: "/assets/screenshots/customers.png",
    alt: "ProfitFlow customers screen showing customer-management tools",
    benefits: ["Organized customer details", "Connected sales history", "Easier follow-up"],
  },
  {
    id: "suppliers",
    title: "Suppliers",
    description: "Maintain supplier information and purchasing context for smoother stock management.",
    image: "/assets/screenshots/suppliers.png",
    alt: "ProfitFlow suppliers screen showing supplier records",
    benefits: ["Central supplier directory", "Better purchasing context", "Faster record access"],
  },
  {
    id: "employees",
    title: "Employees",
    description: "Organize employee records and support clear responsibilities across the business.",
    image: "/assets/screenshots/employees.png",
    alt: "ProfitFlow employees screen showing team-management records",
    benefits: ["Structured team records", "Clearer responsibilities", "Controlled access"],
  },
  {
    id: "expenses",
    title: "Expenses",
    description: "Record operating costs consistently and keep spending visible alongside sales.",
    image: "/assets/screenshots/expenses.png",
    alt: "ProfitFlow expenses screen showing business expense records",
    benefits: ["Categorized expenses", "Clear cost history", "Better margin visibility"],
  },
  {
    id: "reports",
    title: "Reports",
    description: "Turn daily business records into useful sales and performance insights.",
    image: "/assets/screenshots/reports.png",
    alt: "ProfitFlow reports screen with business reporting options",
    benefits: ["Useful performance views", "Sales trend visibility", "Evidence-based decisions"],
  },
  {
    id: "notifications",
    title: "Notifications",
    description: "Configure useful alerts so important business activity is easier to follow.",
    image: "/assets/screenshots/settings.png",
    alt: "ProfitFlow settings screen including notification preferences",
    benefits: ["Configurable alerts", "Timely reminders", "Fewer missed updates"],
  },
  {
    id: "targets",
    title: "Targets",
    description: "Set business targets and keep progress visible as your operation grows.",
    image: "/assets/screenshots/targets.png",
    alt: "ProfitFlow targets screen for setting and tracking business goals",
    benefits: ["Clear business goals", "Visible progress", "Focused team direction"],
  },
  {
    id: "settings",
    title: "Settings",
    description: "Manage profile, security, country, currency, and application preferences.",
    image: "/assets/screenshots/settings.png",
    alt: "ProfitFlow settings screen showing profile, security, currency, and notification controls",
    benefits: ["Flexible preferences", "Account security controls", "Localized setup"],
  },
];

const platformHighlights = [
  ["Real-time Dashboard", Gauge],
  ["Inventory Management", Boxes],
  ["Sales Tracking", ShoppingCart],
  ["Customer Management", UsersRound],
  ["Supplier Management", Truck],
  ["Employee Management", UserRoundCog],
  ["Invoices", ReceiptText],
  ["Installment Tracking", WalletCards],
  ["Reports", BarChart3],
  ["Cloud Synchronization", Cloud],
  ["Secure Authentication", ShieldCheck],
  ["Business Insights", Lightbulb],
] as const;

const trustPoints = [
  ["Easy to use", Check],
  ["Works on Android and Web", Smartphone],
  ["Cloud synchronization", Cloud],
  ["Secure authentication", Lock],
  ["Fast performance", Zap],
  ["Designed for growing businesses", Store],
] as const;

export function ProductShowcaseSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<number | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const active = screens[activeIndex];

  const goTo = useCallback((index: number) => {
    setActiveIndex((index + screens.length) % screens.length);
  }, []);
  const previous = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);
  const next = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % screens.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion]);

  return (
    <section
      aria-labelledby="product-experience-heading"
      className="relative overflow-hidden border-y border-[color:var(--border)] bg-gradient-to-b from-indigo-50/70 via-white to-slate-50 py-20 sm:py-28 lg:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-32 h-96 w-96 rounded-full bg-indigo-300/20 blur-3xl" />
        <div className="absolute -right-32 top-1/3 h-[30rem] w-[30rem] rounded-full bg-violet-300/15 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[var(--container-xl)] px-4 sm:px-6 lg:px-8">
        <motion.header
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          className="mx-auto max-w-4xl text-center"
        >
          <p className="text-xs font-bold uppercase tracking-[.22em] text-[color:var(--primary)]">Product Experience</p>
          <h2 id="product-experience-heading" className="mt-4 text-4xl font-extrabold tracking-[-.04em] sm:text-5xl lg:text-6xl">
            See ProfitFlow in Action
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-[color:var(--muted-foreground)] sm:text-lg">
            Discover how ProfitFlow helps you manage sales, inventory, customers, suppliers,
            employees, reports, invoices and business growth from one powerful platform.
          </p>
        </motion.header>

        <div
          className="mt-12 lg:mt-16"
          role="region"
          aria-roledescription="carousel"
          aria-label="ProfitFlow product screens"
          tabIndex={0}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") { event.preventDefault(); previous(); }
            if (event.key === "ArrowRight") { event.preventDefault(); next(); }
            if (event.key === "Home") { event.preventDefault(); goTo(0); }
            if (event.key === "End") { event.preventDefault(); goTo(screens.length - 1); }
          }}
          onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null; }}
          onTouchEnd={(event) => {
            if (touchStart.current === null) return;
            const distance = event.changedTouches[0].clientX - touchStart.current;
            if (Math.abs(distance) > 45) {
              if (distance > 0) previous();
              else next();
            }
            touchStart.current = null;
          }}
        >
          <div className="hidden overflow-hidden rounded-[1.7rem] border border-slate-700 bg-slate-950 shadow-[0_35px_100px_-35px_rgba(30,41,59,.7)] md:block">
            <BrowserBar screen={active} />
            <ShowcaseCanvas active={active} activeIndex={activeIndex} reducedMotion={reducedMotion} mode="browser" />
          </div>

          <div className="mx-auto hidden max-w-3xl rounded-[2.25rem] border-[10px] border-slate-900 bg-slate-900 p-2 shadow-2xl sm:block md:hidden">
            <div className="mx-auto mb-2 h-1.5 w-16 rounded-full bg-slate-700" />
            <ShowcaseCanvas active={active} activeIndex={activeIndex} reducedMotion={reducedMotion} mode="tablet" />
          </div>

          <div className="mx-auto max-w-[21rem] sm:hidden">
            <div className="rounded-[2.7rem] border-[8px] border-slate-950 bg-slate-950 p-2 shadow-2xl">
              <div className="mx-auto mb-2 h-5 w-24 rounded-full bg-black" />
              <ShowcaseImage active={active} activeIndex={activeIndex} reducedMotion={reducedMotion} mode="phone" />
            </div>
            <div className="mt-5">
              <FeaturePanel active={active} />
            </div>
          </div>

          <div className="mt-7 flex items-center justify-center gap-4">
            <button type="button" onClick={previous} aria-label="Show previous ProfitFlow screen" className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:text-[color:var(--primary)]">
              <ChevronLeft size={19} aria-hidden="true" />
            </button>
            <p className="min-w-28 text-center text-sm font-bold" aria-live="polite">
              {activeIndex + 1} / {screens.length}
              <span className="block text-xs font-medium text-[color:var(--muted-foreground)]">{active.title}</span>
            </p>
            <button type="button" onClick={next} aria-label="Show next ProfitFlow screen" className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:text-[color:var(--primary)]">
              <ChevronRight size={19} aria-hidden="true" />
            </button>
          </div>

          <div className="mt-5 flex flex-wrap justify-center gap-2" aria-label="Choose a ProfitFlow screen">
            {screens.map((screen, index) => (
              <button
                key={screen.id}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Show ${screen.title} screen`}
                aria-current={index === activeIndex ? "true" : undefined}
                className={`h-2.5 rounded-full transition-all ${index === activeIndex ? "w-8 bg-[color:var(--primary)]" : "w-2.5 bg-slate-300 hover:bg-slate-400"}`}
              />
            ))}
          </div>
          <p className="sr-only">Use the previous and next buttons, swipe, or press the left and right arrow keys to browse screenshots.</p>
        </div>

        <PlatformHighlights />
        <TrustPanel />

        <div className="mt-16 rounded-[2rem] bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-950 px-6 py-12 text-center text-white shadow-[var(--shadow-lg)] sm:px-10">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Ready to experience ProfitFlow?</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-indigo-100">Open the official ProfitFlow application or speak with our team about your business needs.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href={externalLinks.webApp} variant="inverse" className="min-h-12">Start Free Trial</Button>
            <Button href={externalLinks.webApp} variant="inverseOutline" className="min-h-12">Open Web App</Button>
            <Button href="/contact" variant="inverseOutline" className="min-h-12">Contact Sales</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function BrowserBar({ screen }: { screen: ProductScreen }) {
  return (
    <div className="flex items-center gap-4 border-b border-slate-800 bg-slate-900 px-4 py-3">
      <span className="flex gap-2" aria-hidden="true">
        <span className="h-3 w-3 rounded-full bg-rose-500" />
        <span className="h-3 w-3 rounded-full bg-amber-400" />
        <span className="h-3 w-3 rounded-full bg-emerald-500" />
      </span>
      <div className="mx-auto flex min-w-0 max-w-xl flex-1 items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-950 px-4 py-2 text-xs text-slate-300">
        <Lock size={12} className="shrink-0 text-emerald-400" aria-hidden="true" />
        <span className="truncate">ProfitFlow application · {screen.title}</span>
      </div>
      <span className="hidden text-xs font-semibold text-slate-400 lg:block">Official product view</span>
    </div>
  );
}

function ShowcaseCanvas({ active, activeIndex, reducedMotion, mode }: { active: ProductScreen; activeIndex: number; reducedMotion: boolean; mode: "browser" | "tablet" }) {
  return (
    <div className={`grid items-center gap-8 bg-gradient-to-br from-slate-950 to-indigo-950 ${mode === "browser" ? "p-8 lg:grid-cols-[1.12fr_.88fr] lg:p-12" : "p-6"}`}>
      <ShowcaseImage active={active} activeIndex={activeIndex} reducedMotion={reducedMotion} mode={mode} />
      <FeaturePanel active={active} />
    </div>
  );
}

function ShowcaseImage({ active, activeIndex, reducedMotion, mode }: { active: ProductScreen; activeIndex: number; reducedMotion: boolean; mode: "browser" | "tablet" | "phone" }) {
  const aspectClass = mode === "phone" ? "aspect-[1080/2424]" : "aspect-[4/5] max-h-[43rem]";
  return (
    <div className={`relative mx-auto w-full overflow-hidden bg-white ${mode === "phone" ? "rounded-[2rem]" : "max-w-xl rounded-2xl border border-white/10 shadow-2xl"}`}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={active.id}
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -28 }}
          transition={{ duration: reducedMotion ? 0.01 : 0.35, ease: [0.22, 1, 0.36, 1] }}
          className={`relative mx-auto w-full ${aspectClass}`}
          role="group"
          aria-roledescription="slide"
          aria-label={`${activeIndex + 1} of ${screens.length}: ${active.title}`}
        >
          <Image
            src={active.image}
            alt={active.alt}
            fill
            loading="lazy"
            sizes={mode === "phone" ? "336px" : mode === "tablet" ? "640px" : "(max-width: 1024px) 70vw, 520px"}
            className="object-contain object-top"
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function FeaturePanel({ active }: { active: ProductScreen }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={active.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="rounded-3xl border border-white/10 bg-white/5 p-6 text-white backdrop-blur-xl lg:p-8">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-indigo-300">Inside ProfitFlow</p>
        <h3 className="mt-3 text-3xl font-extrabold">{active.title}</h3>
        <p className="mt-4 leading-7 text-slate-300">{active.description}</p>
        <ul className="mt-6 space-y-3">
          {active.benefits.map((benefit) => (
            <li key={benefit} className="flex items-center gap-3 text-sm font-semibold text-slate-100">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300"><Check size={14} aria-hidden="true" /></span>
              {benefit}
            </li>
          ))}
        </ul>
      </motion.div>
    </AnimatePresence>
  );
}

function PlatformHighlights() {
  return (
    <section aria-labelledby="platform-highlights-heading" className="mt-20">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-[color:var(--primary)]">One connected platform</p>
        <h2 id="platform-highlights-heading" className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Everything your business needs to keep moving</h2>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {platformHighlights.map(([title, Icon]) => (
          <article key={title} className="group flex items-center gap-4 rounded-2xl border border-[color:var(--border)] bg-white p-5 shadow-[var(--shadow-sm)] transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-[var(--shadow-md)]">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-[color:var(--primary)]"><Icon size={20} aria-hidden="true" /></span>
            <h3 className="text-sm font-bold">{title}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}

function TrustPanel() {
  return (
    <section aria-labelledby="product-trust-heading" className="mt-16 rounded-[2rem] border border-indigo-100 bg-white p-6 shadow-[var(--shadow-md)] sm:p-10">
      <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[color:var(--primary)]">Built for daily business</p>
          <h2 id="product-trust-heading" className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Why businesses choose ProfitFlow</h2>
          <p className="mt-4 leading-7 text-[color:var(--muted-foreground)]">A practical experience designed to make essential business work easier to manage from wherever you operate.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {trustPoints.map(([title, Icon]) => (
            <div key={title} className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 text-sm font-bold">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[color:var(--primary)] shadow-sm"><Icon size={18} aria-hidden="true" /></span>
              {title}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
