import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Boxes,
  Cloud,
  KeyRound,
  LayoutDashboard,
  LockKeyhole,
  Mail,
  MonitorSmartphone,
  PackagePlus,
  ShieldCheck,
  ShoppingCart,
  Truck,
  UserRound,
  UsersRound,
} from "lucide-react";
import { externalLinks } from "@/config/external-links";
import { cn } from "@/utils/cn";

type GatewayActionCardProps = {
  title: string;
  description: string;
  action: string;
  href: string;
  icon: LucideIcon;
  primary?: boolean;
};

const featureHighlights = [
  [Cloud, "Cloud Sync"],
  [LockKeyhole, "Secure Login"],
  [MonitorSmartphone, "Multi-device Access"],
  [LayoutDashboard, "Business Dashboard"],
  [Boxes, "Inventory"],
  [ShoppingCart, "Sales"],
  [BarChart3, "Reports"],
  [UsersRound, "Customers"],
  [Truck, "Suppliers"],
] satisfies ReadonlyArray<readonly [LucideIcon, string]>;

const gatewayActions = [
  {
    title: "Continue to Web App",
    description: "Open your existing ProfitFlow workspace.",
    action: "Open Web App",
    href: externalLinks.webApp,
    icon: ArrowRight,
    primary: true,
  },
  {
    title: "Create New Workspace",
    description: "Start your free 14-day trial.",
    action: "Create Workspace",
    href: externalLinks.webAppRegistration,
    icon: PackagePlus,
  },
  {
    title: "Forgot Password",
    description: "Recover your account securely.",
    action: "Reset Password",
    href: externalLinks.webAppPasswordRecovery,
    icon: KeyRound,
  },
] satisfies ReadonlyArray<GatewayActionCardProps>;

function GatewayActionCard({
  title,
  description,
  action,
  href,
  icon: Icon,
  primary = false,
}: GatewayActionCardProps) {
  return (
    <article
      className={cn(
        "group flex min-h-64 flex-col rounded-3xl border p-6 transition-[border-color,box-shadow,transform] duration-[var(--transition-base)] hover:-translate-y-1 sm:p-7",
        primary
          ? "border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-violet-50 shadow-[var(--shadow-md)] hover:border-indigo-300 hover:shadow-[var(--shadow-lg)]"
          : "border-slate-200 bg-white shadow-[var(--shadow-sm)] hover:border-indigo-200 hover:shadow-[var(--shadow-md)]",
      )}
    >
      <span
        className={cn(
          "flex h-12 w-12 items-center justify-center rounded-2xl",
          primary
            ? "bg-[color:var(--primary)] text-white shadow-lg shadow-indigo-200"
            : "bg-slate-100 text-[color:var(--primary)]",
        )}
      >
        <Icon size={23} strokeWidth={2} aria-hidden="true" />
      </span>
      <h2 className="mt-6 text-xl font-bold tracking-tight text-slate-950">
        {title}
      </h2>
      <p className="mt-2 leading-7 text-slate-600">{description}</p>
      <a
        href={href}
        aria-label={`${action}: ${description}`}
        className={cn(
          "mt-auto inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-5 pt-3 pb-3 text-sm font-bold transition-[background-color,color,box-shadow,transform] duration-[var(--transition-base)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)] focus-visible:ring-offset-2",
          primary
            ? "bg-[color:var(--primary)] text-white shadow-lg hover:-translate-y-0.5 hover:bg-indigo-700"
            : "border border-slate-200 bg-white text-slate-900 hover:border-[color:var(--primary)] hover:text-[color:var(--primary)]",
        )}
      >
        {action}
        <ArrowRight
          size={16}
          className="transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </a>
    </article>
  );
}

function SecurityPanel() {
  return (
    <aside
      aria-labelledby="security-heading"
      className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8"
    >
      <div className="flex items-start gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-white">
          <ShieldCheck size={22} aria-hidden="true" />
        </span>
        <div>
          <h2 id="security-heading" className="text-lg font-bold text-slate-950">
            Secure access to your business
          </h2>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
            <li>Your information is protected using secure authentication.</li>
            <li>Your data remains private.</li>
            <li>Your account stays synchronized across supported devices.</li>
          </ul>
        </div>
      </div>
    </aside>
  );
}

export function AuthGateway() {
  return (
    <section className="relative overflow-hidden bg-slate-50 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[32rem] bg-[radial-gradient(circle_at_top,rgba(91,91,214,.14),transparent_62%)]"
      />
      <div className="relative mx-auto max-w-6xl">
        <header className="mx-auto max-w-2xl text-center">
          <Link
            href="/"
            aria-label="ProfitFlow home"
            className="inline-flex rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)] focus-visible:ring-offset-4"
          >
            <Image
              src="/assets/logo/profitflow-logo-horizontal-light.png"
              alt="ProfitFlow"
              width={190}
              height={54}
              priority
              className="h-auto w-[172px] sm:w-[190px]"
            />
          </Link>
          <p className="mt-6 text-sm font-bold uppercase tracking-[.18em] text-[color:var(--primary)]">
            ProfitFlow workspace access
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-[-.04em] text-slate-950 sm:text-5xl">
            Welcome to ProfitFlow
          </h1>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Access your business from anywhere.
          </p>
        </header>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {gatewayActions.map((action) => (
            <GatewayActionCard key={action.title} {...action} />
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.25fr_.75fr]">
          <section
            aria-labelledby="features-heading"
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[var(--shadow-sm)] sm:p-8"
          >
            <h2 id="features-heading" className="text-xl font-bold text-slate-950">
              What you receive
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {featureHighlights.map(([Icon, label]) => (
                <li
                  key={label}
                  className="flex min-h-12 items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700"
                >
                  <Icon
                    size={18}
                    className="shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  {label}
                </li>
              ))}
            </ul>
          </section>
          <SecurityPanel />
        </div>

        <section
          aria-labelledby="help-heading"
          className="mt-6 flex flex-col gap-5 rounded-3xl border border-slate-200 bg-slate-950 p-6 text-white shadow-[var(--shadow-lg)] sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <div>
            <h2 id="help-heading" className="text-xl font-bold">
              Need help?
            </h2>
            <p className="mt-1 text-sm leading-6 text-slate-300">
              Our support team is ready to help you access your workspace.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={externalLinks.supportEmail}
              aria-label="Email ProfitFlow support"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-slate-950 transition hover:-translate-y-0.5 hover:bg-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <Mail size={17} aria-hidden="true" />
              Contact Support
            </a>
            <a
              href={externalLinks.supportWhatsApp}
              aria-label="Contact ProfitFlow support on WhatsApp"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/30 px-5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <UserRound size={17} aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </section>
      </div>
    </section>
  );
}
