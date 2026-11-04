"use client";

import Image from "next/image";
import {
  ArrowRight, AtSign, Bug, Camera, CheckCircle2, Clock3, Copy,
  CreditCard, ExternalLink, Headphones, HelpCircle, Lightbulb, Mail, MapPin,
  MessageCircle, Music2, Play, ReceiptText, Rocket, Send, ShieldCheck, Users,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/utils/cn";
import { externalLinks } from "@/config/external-links";
import { CONTACT_EMAILS } from "@/constants/site";

type FieldName = "fullName" | "businessName" | "email" | "phone" | "subject" | "message";
type FormValues = Record<FieldName, string>;
type FormErrors = Partial<Record<FieldName, string>>;
type Status = "idle" | "loading" | "success" | "error";

const supportEmail = CONTACT_EMAILS.support;

/** Each subject goes to the mailbox that owns that topic. */
const subjectMailbox: Record<string, string> = {
  "General Question": CONTACT_EMAILS.hello,
  "Technical Support": CONTACT_EMAILS.support,
  "Billing & Subscription": CONTACT_EMAILS.billing,
  "Report a Bug": CONTACT_EMAILS.support,
  "Feature Request": CONTACT_EMAILS.hello,
  "Business Partnership": CONTACT_EMAILS.hello,
  "Privacy Request": CONTACT_EMAILS.privacy,
  "Security Report": CONTACT_EMAILS.security,
  Other: CONTACT_EMAILS.hello,
};
const whatsappNumber = "+255 747 461 440";
const whatsappUrl = "https://wa.me/255747461440";
const messageLimit = 1200;
const initialValues: FormValues = { fullName: "", businessName: "", email: "", phone: "", subject: "", message: "" };
const subjects = ["General Question", "Technical Support", "Billing & Subscription", "Report a Bug", "Feature Request", "Business Partnership", "Privacy Request", "Security Report", "Other"];

const supportOptions = [
  { icon: MessageCircle, title: "General Questions", description: "Learn how ProfitFlow can help you run a more efficient business.", action: "Ask a question", subject: "General Question" },
  { icon: Bug, title: "Technical Support", description: "Get help with an issue or tell us about something that is not working.", action: "Get support", subject: "Technical Support" },
  { icon: ReceiptText, title: "Billing & Subscriptions", description: "Ask about plans, payments, renewals, or your ProfitFlow subscription.", action: "Billing help", subject: "Billing & Subscription" },
  { icon: Lightbulb, title: "Feature Requests", description: "Share an idea that could make ProfitFlow even better for your business.", action: "Share an idea", subject: "Feature Request" },
];

const resources = [
  { icon: Headphones, title: "Help Center", description: "Browse every ProfitFlow support topic.", href: "/support" },
  { icon: HelpCircle, title: "Frequently Asked Questions", description: "Find quick answers to common questions.", href: "/support/faq" },
  { icon: Rocket, title: "Getting Started", description: "Set up your business step by step.", href: "/support/getting-started" },
  { icon: CreditCard, title: "Pricing", description: "Review plans and subscription options.", href: "/pricing" },
];

const socialLinks = [
  { label: "Instagram", handle: "@officialprofitflow", icon: Camera, href: "https://instagram.com/officialprofitflow", hover: "hover:text-pink-600 hover:border-pink-300 hover:bg-pink-50" },
  { label: "Threads", handle: "@officialprofitflow", icon: AtSign, href: "https://threads.net/@officialprofitflow", hover: "hover:text-slate-950 hover:border-slate-400 hover:bg-slate-50" },
  { label: "X (Twitter)", handle: "@ProfitflowApp", icon: AtSign, href: "https://x.com/ProfitflowApp", hover: "hover:text-slate-950 hover:border-slate-400 hover:bg-slate-50" },
  { label: "TikTok", handle: "@profitflow.app", icon: Music2, href: "https://tiktok.com/@profitflow.app", hover: "hover:text-cyan-600 hover:border-cyan-300 hover:bg-cyan-50" },
  { label: "Facebook", handle: "officialprofitflow", icon: Users, href: "https://facebook.com/officialprofitflow", hover: "hover:text-blue-600 hover:border-blue-300 hover:bg-blue-50" },
  { label: "YouTube", handle: "@OfficialProfitFlow", icon: Play, href: "https://youtube.com/@OfficialProfitFlow", hover: "hover:text-red-600 hover:border-red-300 hover:bg-red-50" },
];

function TextField({ id, label, error, optional, multiline, value, onChange, ...props }: {
  id: Exclude<FieldName, "subject">; label: string; error?: string; optional?: boolean; multiline?: boolean;
  value: string; onChange: (value: string) => void;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange">) {
  const describedBy = [error ? `${id}-error` : "", id === "message" ? "message-count" : ""].filter(Boolean).join(" ") || undefined;
  const styles = cn("mt-2 w-full rounded-2xl border bg-white/80 px-4 py-3 text-sm shadow-[var(--shadow-sm)] outline-none transition focus:bg-white focus:ring-4", error ? "border-[color:var(--danger)] focus:ring-red-100" : "border-[color:var(--border)] focus:border-[color:var(--primary)] focus:ring-indigo-100");
  return <div>
    <label htmlFor={id} className="text-sm font-semibold">{label}{optional && <span className="ml-1 font-normal text-[color:var(--muted-foreground)]">(optional)</span>}</label>
    {multiline
      ? <textarea id={id} name={id} rows={6} maxLength={messageLimit} value={value} onChange={(event) => onChange(event.target.value)} aria-invalid={!!error} aria-describedby={describedBy} className={cn(styles, "resize-y")} />
      : <input id={id} name={id} value={value} onChange={(event) => onChange(event.target.value)} aria-invalid={!!error} aria-describedby={describedBy} className={styles} {...props} />}
    <div className="mt-1.5 flex min-h-4 items-start justify-between gap-3">
      {error ? <p id={`${id}-error`} role="alert" className="text-xs font-medium text-[color:var(--danger)]">{error}</p> : <span />}
      {id === "message" && <span id="message-count" className="ml-auto text-xs text-[color:var(--muted-foreground)]" aria-live="polite">{value.length}/{messageLimit}</span>}
    </div>
  </div>;
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };
  return <span className="relative">
    <button type="button" onClick={copy} aria-label={`Copy ${label}`} className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[color:var(--border)] bg-white text-[color:var(--muted-foreground)] transition hover:-translate-y-0.5 hover:border-[color:var(--primary)] hover:text-[color:var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)]"><Copy size={15} /></button>
    <AnimatePresence>{copied && <motion.span role="status" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-slate-950 px-2.5 py-1 text-xs font-semibold text-white shadow-lg">Copied!</motion.span>}</AnimatePresence>
  </span>;
}

export function ContactContent() {
  const reduced = usePrefersReducedMotion();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const reveal = (delay = 0) => ({ initial: reduced ? { opacity: 1 } : { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: .15 }, transition: { duration: .55, delay, ease: [.22, 1, .36, 1] as const } });
  const update = (name: FieldName, value: string) => { setValues((current) => ({ ...current, [name]: value })); setErrors((current) => ({ ...current, [name]: undefined })); if (status !== "idle") setStatus("idle"); };
  const chooseSubject = (subject: string) => { update("subject", subject); document.getElementById("contact-form")?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" }); window.setTimeout(() => document.getElementById("message")?.focus(), reduced ? 0 : 450); };
  const validate = () => {
    const next: FormErrors = {};
    if (!values.fullName.trim()) next.fullName = "Please enter your full name.";
    if (!values.email.trim()) next.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = "Please enter a valid email address.";
    if (!values.subject) next.subject = "Please choose a subject.";
    if (!values.message.trim()) next.message = "Please tell us how we can help.";
    else if (values.message.trim().length < 20) next.message = "Please add a little more detail (at least 20 characters).";
    return next;
  };
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) { setStatus("error"); requestAnimationFrame(() => document.getElementById(Object.keys(next)[0])?.focus()); return; }
    setStatus("loading");
    try {
      const body = [`Full Name: ${values.fullName}`, `Business Name: ${values.businessName || "Not provided"}`, `Email: ${values.email}`, `Phone: ${values.phone || "Not provided"}`, "", values.message].join("\n");
      window.location.href = `mailto:${subjectMailbox[values.subject] ?? supportEmail}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
      setStatus("success");
      setValues(initialValues);
    } catch { setStatus("error"); }
  };

  return <div className="overflow-hidden bg-[color:var(--background)]">
    <section className="relative border-b border-[color:var(--border)] bg-gradient-to-b from-indigo-50/80 via-white to-slate-50 py-20 sm:py-28 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0"><div className="absolute -left-24 top-4 h-96 w-96 rounded-full bg-[color:var(--primary)]/10 blur-3xl" /><div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[color:var(--accent)]/10 blur-3xl" /></div>
      <motion.div {...reveal()} className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--primary)]/20 bg-white/70 px-4 py-2 text-sm font-semibold text-[color:var(--primary)] shadow-sm backdrop-blur-xl"><Headphones size={16} />Contact ProfitFlow</span>
        <h1 className="mt-6 text-4xl font-extrabold tracking-[-.035em] sm:text-5xl lg:text-6xl">We&apos;re here to help your business succeed.</h1>
        <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-[color:var(--muted-foreground)] sm:text-lg">Whether you have questions, need technical support, want to report a bug, or simply want to learn more about ProfitFlow, our team is ready to help.</p>
      </motion.div>
    </section>

    <section className="px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto grid max-w-[var(--container-xl)] gap-10 lg:grid-cols-[.82fr_1.18fr] lg:gap-12">
        <motion.div {...reveal()}>
          <span className="text-xs font-bold uppercase tracking-[.18em] text-[color:var(--primary)]">Reach our team</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Real support, when you need it.</h2>
          <p className="mt-4 max-w-lg leading-7 text-[color:var(--muted-foreground)]">Choose the official channel that works best for you. Your message goes directly to the ProfitFlow team.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <ContactAction icon={MessageCircle} title="WhatsApp" text="Chat with our support team" action="Open WhatsApp" href={whatsappUrl} copy={<CopyButton text={whatsappNumber} label="WhatsApp number" />} />
            <ContactAction icon={Mail} title="Email" text="Send us an email anytime" action="Send Email" href={`mailto:${supportEmail}`} copy={<CopyButton text={supportEmail} label="support email" />} />
            <InfoCard icon={Clock3} title="Business Hours" text="Monday – Saturday" detail="8:00 AM – 6:00 PM (East Africa Time)" />
            <InfoCard icon={CheckCircle2} title="Response Time" text="Usually within 24 hours" />
          </div>
        </motion.div>

        <motion.div {...reveal(.08)} id="contact-form" className="rounded-[2rem] border border-white/80 bg-gradient-to-br from-white/95 to-indigo-50/70 p-5 shadow-[var(--shadow-lg)] backdrop-blur-xl sm:p-8 lg:p-10">
          <span className="text-xs font-bold uppercase tracking-[.18em] text-[color:var(--primary)]">Send a message</span>
          <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">How can we help?</h2>
          <p className="mt-2 text-sm leading-6 text-[color:var(--muted-foreground)]">Choose a subject and your email app will open with a pre-filled message addressed to the right ProfitFlow mailbox. Nothing is sent until you press send in your email app.</p>
          <form noValidate onSubmit={submit} aria-busy={status === "loading"} className="mt-8 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField id="fullName" label="Full Name" autoComplete="name" value={values.fullName} error={errors.fullName} onChange={(value) => update("fullName", value)} />
              <TextField id="businessName" label="Business Name" optional autoComplete="organization" value={values.businessName} onChange={(value) => update("businessName", value)} />
              <TextField id="email" label="Email Address" type="email" autoComplete="email" value={values.email} error={errors.email} onChange={(value) => update("email", value)} />
              <TextField id="phone" label="Phone Number" optional type="tel" autoComplete="tel" value={values.phone} onChange={(value) => update("phone", value)} />
            </div>
            <div><label htmlFor="subject" className="text-sm font-semibold">Subject</label><select id="subject" name="subject" value={values.subject} onChange={(event) => update("subject", event.target.value)} aria-invalid={!!errors.subject} aria-describedby={errors.subject ? "subject-error" : undefined} className={cn("mt-2 w-full rounded-2xl border bg-white/80 px-4 py-3 text-sm shadow-sm outline-none focus:ring-4", errors.subject ? "border-[color:var(--danger)] focus:ring-red-100" : "border-[color:var(--border)] focus:border-[color:var(--primary)] focus:ring-indigo-100")}><option value="">Select a subject</option>{subjects.map((subject) => <option key={subject}>{subject}</option>)}</select>{errors.subject && <p id="subject-error" role="alert" className="mt-1.5 text-xs font-medium text-[color:var(--danger)]">{errors.subject}</p>}</div>
            <TextField id="message" label="Message" multiline value={values.message} error={errors.message} onChange={(value) => update("message", value)} />
            <AnimatePresence mode="wait">
              {status === "success" && <motion.div key="success" role="status" initial={{ opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"><CheckCircle2 className="mt-0.5 shrink-0" size={19} /><span><strong>Your message is ready.</strong> Review it in your email app, then press send. We usually respond within 24 hours.</span></motion.div>}
              {status === "error" && <motion.div key="error" role="alert" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-800">We couldn&apos;t prepare your message yet. Review the highlighted fields and try again.</motion.div>}
            </AnimatePresence>
            <button disabled={status === "loading"} type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[color:var(--primary)] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:opacity-90 disabled:cursor-wait disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)] focus-visible:ring-offset-2 sm:w-auto">{status === "loading" ? <><span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />Preparing message…</> : <>Send Message<Send size={17} /></>}</button>
          </form>
        </motion.div>
      </div>
    </section>

    <section className="border-y border-[color:var(--border)] bg-[color:var(--surface-muted)] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[var(--container-xl)]"><div className="text-center"><span className="text-xs font-bold uppercase tracking-[.18em] text-[color:var(--primary)]">Quick support</span><h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Start with the right conversation.</h2></div><div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{supportOptions.map((item, index) => { const Icon = item.icon; return <motion.article key={item.title} {...reveal(index * .05)} whileHover={reduced ? undefined : { y: -6 }} className="flex flex-col rounded-3xl border border-[color:var(--border)] bg-white p-6 shadow-[var(--shadow-md)]"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[color:var(--primary)] to-[color:var(--accent)] text-white"><Icon size={22} /></span><h3 className="mt-5 text-lg font-bold">{item.title}</h3><p className="mt-2 flex-1 text-sm leading-6 text-[color:var(--muted-foreground)]">{item.description}</p><button type="button" onClick={() => chooseSubject(item.subject)} className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-bold text-[color:var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)]">{item.action}<ArrowRight size={15} /></button></motion.article>; })}</div></div>
    </section>

    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[var(--container-xl)] gap-6 lg:grid-cols-2">
        <motion.div {...reveal()} className="rounded-[2rem] border border-[color:var(--border)] bg-gradient-to-br from-indigo-50 to-white p-8 shadow-[var(--shadow-md)] sm:p-10"><span className="text-xs font-bold uppercase tracking-[.18em] text-[color:var(--primary)]">Connect with us</span><h2 className="mt-3 text-3xl font-extrabold">Follow ProfitFlow</h2><p className="mt-3 leading-7 text-[color:var(--muted-foreground)]">Official news, practical business tips, and product updates.</p><div className="mt-7 grid gap-3 sm:grid-cols-2">{socialLinks.map(({ label, handle, icon: Icon, href, hover }) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Follow ProfitFlow on ${label} (${handle})`} className={cn("group flex items-center gap-3 rounded-2xl border border-[color:var(--border)] bg-white p-3 text-[color:var(--muted-foreground)] shadow-sm transition hover:-translate-y-1 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)]", hover)}><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[color:var(--surface-muted)]"><Icon size={19} /></span><span className="min-w-0"><span className="block text-sm font-bold text-[color:var(--foreground)]">{label}</span><span className="block truncate text-xs">{handle}</span></span><ExternalLink size={14} className="ml-auto opacity-50" /></a>)}</div></motion.div>
        <motion.div {...reveal(.08)} className="rounded-[2rem] bg-gradient-to-br from-slate-950 via-indigo-950 to-[color:var(--primary)] p-8 text-white shadow-[var(--shadow-lg)] sm:p-10"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20"><MapPin size={22} /></span><h2 className="mt-6 text-3xl font-extrabold">Serving Businesses Everywhere</h2><p className="mt-4 leading-7 text-indigo-100">ProfitFlow is a cloud-based business management platform designed to support businesses across Tanzania and beyond.</p></motion.div>
      </div>
    </section>

    <section className="border-y border-[color:var(--border)] bg-[color:var(--surface-muted)] px-4 py-20 sm:px-6 lg:px-8"><div className="mx-auto max-w-[var(--container-xl)]"><div className="text-center"><span className="text-xs font-bold uppercase tracking-[.18em] text-[color:var(--primary)]">Before You Contact Us</span><h2 className="mt-3 text-3xl font-extrabold">Helpful resources</h2></div><div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{resources.map(({ icon: Icon, ...item }) => <motion.div key={item.title} whileHover={reduced ? undefined : { y: -5 }}><a href={item.href} className="group flex h-full flex-col rounded-3xl border border-[color:var(--border)] bg-white p-5 shadow-[var(--shadow-md)] transition hover:border-[color:var(--primary)]/30"><Icon size={21} className="text-[color:var(--primary)]" /><h3 className="mt-4 font-bold">{item.title}</h3><p className="mt-2 flex-1 text-sm leading-6 text-[color:var(--muted-foreground)]">{item.description}</p><span className="mt-4 flex items-center gap-1 text-xs font-bold text-[color:var(--primary)]">Explore<ArrowRight size={14} /></span></a></motion.div>)}</div></div></section>

    <section className="px-4 py-12 sm:px-6 lg:px-8"><motion.div {...reveal()} className="mx-auto flex max-w-[var(--container-xl)] flex-col items-center gap-6 rounded-3xl border border-indigo-100 bg-indigo-50/70 p-6 shadow-[var(--shadow-md)] sm:p-8 lg:flex-row"><Image src="/assets/logo/profitflow-icon-mark.png" alt="ProfitFlow" width={64} height={64} className="h-16 w-16 shrink-0 rounded-2xl" /><div className="grid flex-1 gap-4 text-center sm:grid-cols-2 lg:grid-cols-4 lg:text-left">{[{ icon: ShieldCheck, text: "Secure Support" }, { icon: CheckCircle2, text: "Official ProfitFlow Team" }, { icon: Clock3, text: "Response within 24 hours" }, { icon: Users, text: "Customer-first approach" }].map(({ icon: Icon, text }) => <span key={text} className="flex items-center justify-center gap-2 text-sm font-bold lg:justify-start"><Icon size={18} className="text-[color:var(--primary)]" />{text}</span>)}</div></motion.div></section>

    <section className="border-t border-[color:var(--border)] bg-indigo-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-[var(--container-xl)] flex-col items-center justify-between gap-5 rounded-3xl bg-white p-6 text-center shadow-[var(--shadow-md)] sm:p-8 md:flex-row md:text-left">
        <div>
          <h2 className="text-2xl font-extrabold">Already have an account?</h2>
          <p className="mt-2 text-sm leading-6 text-[color:var(--muted-foreground)]">Continue to the official ProfitFlow application.</p>
        </div>
        <Button href={externalLinks.webApp} className="min-h-12 shrink-0">Open ProfitFlow Web App</Button>
      </div>
    </section>

    <section className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-950 px-4 py-20 text-white sm:px-6 sm:py-24 lg:px-8"><motion.div {...reveal()} className="relative mx-auto max-w-3xl text-center"><h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">Let&apos;s build better businesses together.</h2><p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-300">See how ProfitFlow brings your sales, inventory, expenses, people, and insights into one powerful platform.</p><div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><Button href={externalLinks.webApp} variant="inverse" className="min-h-12 min-w-44"><Rocket size={17} className="mr-2" aria-hidden="true" />Start Free Trial</Button><Button href="/features" variant="inverseOutline" className="min-h-12 min-w-44"><Play size={17} className="mr-2" aria-hidden="true" />Explore Features</Button></div></motion.div></section>
  </div>;
}

function ContactAction({ icon: Icon, title, text, action, href, copy }: { icon: typeof Mail; title: string; text: string; action: string; href: string; copy: React.ReactNode }) {
  return <div className="group rounded-3xl border border-[color:var(--border)] bg-white/80 p-5 shadow-[var(--shadow-md)] backdrop-blur-xl transition hover:-translate-y-1 hover:border-[color:var(--primary)]/30 hover:shadow-[var(--shadow-lg)]"><div className="flex items-start gap-4"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[color:var(--primary)]/10 text-[color:var(--primary)]"><Icon size={22} /></span><div className="min-w-0 flex-1"><h3 className="text-xs font-bold uppercase tracking-wider text-[color:var(--muted-foreground)]">{title}</h3><p className="mt-1 font-bold">{text}</p></div>{copy}</div><a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined} className="mt-5 inline-flex items-center gap-2 rounded-full bg-[color:var(--primary)] px-4 py-2 text-xs font-bold text-white transition hover:-translate-y-0.5 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)] focus-visible:ring-offset-2">{action}<ExternalLink size={13} /></a></div>;
}
function InfoCard({ icon: Icon, title, text, detail }: { icon: typeof Mail; title: string; text: string; detail?: string }) {
  return <div className="group flex min-h-28 items-center gap-4 rounded-3xl border border-[color:var(--border)] bg-white/80 p-5 shadow-[var(--shadow-md)] backdrop-blur-xl transition hover:-translate-y-1 hover:border-[color:var(--primary)]/30 hover:shadow-[var(--shadow-lg)]"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[color:var(--primary)]/10 text-[color:var(--primary)]"><Icon size={22} /></span><span><span className="block text-xs font-bold uppercase tracking-wider text-[color:var(--muted-foreground)]">{title}</span><span className="mt-1 block font-bold">{text}</span>{detail && <span className="mt-1 block text-sm text-[color:var(--muted-foreground)]">{detail}</span>}</span></div>;
}
