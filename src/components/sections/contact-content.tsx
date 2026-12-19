"use client";

import { CheckCircle2, Clock3, Copy, ExternalLink, Mail, MessageCircle, Send } from "lucide-react";
import { PageIntro } from "@/components/sections/page-intro";
import { AnimatePresence, motion } from "framer-motion";
import { FormEvent, useState } from "react";
import { cn } from "@/utils/cn";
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




function TextField({ id, label, error, optional, multiline, value, onChange, ...props }: {
  id: Exclude<FieldName, "subject">; label: string; error?: string; optional?: boolean; multiline?: boolean;
  value: string; onChange: (value: string) => void;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange">) {
  const describedBy = [error ? `${id}-error` : "", id === "message" ? "message-count" : ""].filter(Boolean).join(" ") || undefined;
  const styles = cn("mt-2 w-full rounded-2xl border bg-white px-4 py-3 text-sm shadow-[var(--shadow-sm)] outline-none transition focus:bg-white focus:ring-4", error ? "border-[color:var(--danger)] focus:ring-red-100" : "border-[color:var(--border)] focus:border-[color:var(--primary)] focus:ring-green-100");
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
    <button type="button" onClick={copy} aria-label={`Copy ${label}`} className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[color:var(--border)] bg-white text-[color:var(--muted-foreground)] transition hover:border-[color:var(--primary)] hover:text-[color:var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)]"><Copy size={15} /></button>
    <AnimatePresence>{copied && <motion.span role="status" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-slate-950 px-2.5 py-1 text-xs font-semibold text-white shadow-lg">Copied!</motion.span>}</AnimatePresence>
  </span>;
}

export function ContactContent() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const update = (name: FieldName, value: string) => { setValues((current) => ({ ...current, [name]: value })); setErrors((current) => ({ ...current, [name]: undefined })); if (status !== "idle") setStatus("idle"); };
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
    <PageIntro title="Contact us" text="Message us on WhatsApp, send an email or use the form. We reply in Swahili and English." />

    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[var(--container-xl)] gap-10 lg:grid-cols-[.82fr_1.18fr] lg:gap-12">
        <div>
          <h2 className="text-2xl font-bold">Talk to us</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <ContactAction icon={MessageCircle} title="WhatsApp" text="Chat with our support team" action="Open WhatsApp" href={whatsappUrl} copy={<CopyButton text={whatsappNumber} label="WhatsApp number" />} />
            <ContactAction icon={Mail} title="Email" text="Send us an email anytime" action="Send Email" href={`mailto:${supportEmail}`} copy={<CopyButton text={supportEmail} label="support email" />} />
            <InfoCard icon={Clock3} title="Business Hours" text="Monday – Saturday" detail="8:00 AM – 6:00 PM (East Africa Time)" />
            <InfoCard icon={CheckCircle2} title="Response Time" text="Usually within 24 hours" />
          </div>
        </div>

        <div id="contact-form" className="rounded-xl border border-white/80 bg-slate-50 p-5 sm:p-8 lg:p-10">
          <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">Send a message</h2>
          <p className="mt-2 text-sm leading-6 text-[color:var(--muted-foreground)]">Your email app will open with the message filled in. It is sent only when you press send there.</p>
          <form noValidate onSubmit={submit} aria-busy={status === "loading"} className="mt-8 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField id="fullName" label="Full Name" autoComplete="name" value={values.fullName} error={errors.fullName} onChange={(value) => update("fullName", value)} />
              <TextField id="businessName" label="Business Name" optional autoComplete="organization" value={values.businessName} onChange={(value) => update("businessName", value)} />
              <TextField id="email" label="Email Address" type="email" autoComplete="email" value={values.email} error={errors.email} onChange={(value) => update("email", value)} />
              <TextField id="phone" label="Phone Number" optional type="tel" autoComplete="tel" value={values.phone} onChange={(value) => update("phone", value)} />
            </div>
            <div><label htmlFor="subject" className="text-sm font-semibold">Subject</label><select id="subject" name="subject" value={values.subject} onChange={(event) => update("subject", event.target.value)} aria-invalid={!!errors.subject} aria-describedby={errors.subject ? "subject-error" : undefined} className={cn("mt-2 w-full rounded-2xl border bg-white px-4 py-3 text-sm shadow-sm outline-none focus:ring-4", errors.subject ? "border-[color:var(--danger)] focus:ring-red-100" : "border-[color:var(--border)] focus:border-[color:var(--primary)] focus:ring-green-100")}><option value="">Select a subject</option>{subjects.map((subject) => <option key={subject}>{subject}</option>)}</select>{errors.subject && <p id="subject-error" role="alert" className="mt-1.5 text-xs font-medium text-[color:var(--danger)]">{errors.subject}</p>}</div>
            <TextField id="message" label="Message" multiline value={values.message} error={errors.message} onChange={(value) => update("message", value)} />
            <AnimatePresence mode="wait">
              {status === "success" && <motion.div key="success" role="status" initial={{ opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"><CheckCircle2 className="mt-0.5 shrink-0" size={19} /><span><strong>Your message is ready.</strong> Review it in your email app, then press send. We usually respond within 24 hours.</span></motion.div>}
              {status === "error" && <motion.div key="error" role="alert" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-800">We couldn&apos;t prepare your message yet. Review the highlighted fields and try again.</motion.div>}
            </AnimatePresence>
            <button disabled={status === "loading"} type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[color:var(--primary)] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:opacity-90 disabled:cursor-wait disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)] focus-visible:ring-offset-2 sm:w-auto">{status === "loading" ? <><span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />Preparing message…</> : <>Send Message<Send size={17} /></>}</button>
          </form>
        </div>
      </div>
    </section>

  </div>;
}

function ContactAction({ icon: Icon, title, text, action, href, copy }: { icon: typeof Mail; title: string; text: string; action: string; href: string; copy: React.ReactNode }) {
  return <div className="group rounded-xl border border-[color:var(--border)] bg-white p-5 transition hover:border-[color:var(--primary)]/30"><div className="flex items-start gap-4"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[color:var(--primary)]/10 text-[color:var(--primary)]"><Icon size={22} /></span><div className="min-w-0 flex-1"><h3 className="text-xs font-bold uppercase tracking-wider text-[color:var(--muted-foreground)]">{title}</h3><p className="mt-1 font-bold">{text}</p></div>{copy}</div><a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined} className="mt-5 inline-flex items-center gap-2 rounded-full bg-[color:var(--primary)] px-4 py-2 text-xs font-bold text-white transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)] focus-visible:ring-offset-2">{action}<ExternalLink size={13} /></a></div>;
}
function InfoCard({ icon: Icon, title, text, detail }: { icon: typeof Mail; title: string; text: string; detail?: string }) {
  return <div className="group flex min-h-28 items-center gap-4 rounded-xl border border-[color:var(--border)] bg-white p-5 transition hover:border-[color:var(--primary)]/30"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[color:var(--primary)]/10 text-[color:var(--primary)]"><Icon size={22} /></span><span><span className="block text-xs font-bold uppercase tracking-wider text-[color:var(--muted-foreground)]">{title}</span><span className="mt-1 block font-bold">{text}</span>{detail && <span className="mt-1 block text-sm text-[color:var(--muted-foreground)]">{detail}</span>}</span></div>;
}
