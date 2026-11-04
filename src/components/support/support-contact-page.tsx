"use client";

import { FormEvent, useState } from "react";
import { CONTACT_EMAILS } from "@/constants/site";
import { CheckCircle2, Mail, MessageCircle, Send } from "lucide-react";
import { SupportPageShell } from "./support-shared";

type Values = { name: string; email: string; subject: string; message: string };
const empty: Values = { name: "", email: "", subject: "", message: "" };

export function SupportContactPage() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Values>>({});
  const [sent, setSent] = useState(false);

  const update = (field: keyof Values, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSent(false);
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const next: Partial<Values> = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!values.email.trim()) next.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = "Enter a valid email address.";
    if (!values.subject.trim()) next.subject = "Please enter a subject.";
    if (values.message.trim().length < 10) next.message = "Please provide a little more detail.";
    setErrors(next);
    if (Object.keys(next).length) {
      requestAnimationFrame(() => document.getElementById(Object.keys(next)[0])?.focus());
      return;
    }
    const body = `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`;
    setSent(true);
    window.location.href = `mailto:support@profitflowafrica.com?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
    setValues(empty);
  };

  return (
    <SupportPageShell title="Contact Support" description="Talk to a real person when the guides do not answer your question." related={["Troubleshooting common issues", "Resetting your password", "Managing your subscription"]} previous={{ title: "FAQs", href: "/support/faq" }}>
      <div className="grid gap-4 sm:grid-cols-2">
        <a href="https://wa.me/255747461440" target="_blank" rel="noreferrer" className="group rounded-3xl border border-[color:var(--border)] bg-gradient-to-br from-emerald-50 to-white p-6 shadow-[var(--shadow-md)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-lg)]"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500 text-white"><MessageCircle size={22} /></span><span className="mt-5 block text-xs font-bold uppercase tracking-wider text-emerald-700">WhatsApp</span><span className="mt-1 block text-lg font-extrabold">+255 747 461 440</span><span className="mt-2 block text-sm text-[color:var(--muted-foreground)]">Chat with the support team during business hours.</span></a>
        <a href="mailto:support@profitflowafrica.com" className="group rounded-3xl border border-[color:var(--border)] bg-gradient-to-br from-indigo-50 to-white p-6 shadow-[var(--shadow-md)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-lg)]"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[color:var(--primary)] text-white"><Mail size={22} /></span><span className="mt-5 block text-xs font-bold uppercase tracking-wider text-[color:var(--primary)]">Email</span><span className="mt-1 block break-all text-lg font-extrabold">support@profitflowafrica.com</span><span className="mt-2 block text-sm text-[color:var(--muted-foreground)]">Send details and screenshots for more complex questions.</span></a>
      </div>
      <div className="mt-4 rounded-3xl border border-[color:var(--border)] bg-white p-6 shadow-[var(--shadow-md)]">
        <h2 className="text-lg font-extrabold">Other ProfitFlow mailboxes</h2>
        <ul className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
          {([["Billing and subscriptions", CONTACT_EMAILS.billing], ["Privacy and data requests", CONTACT_EMAILS.privacy], ["Security reports", CONTACT_EMAILS.security], ["General enquiries", CONTACT_EMAILS.hello]] as const).map(([label, email]) => (
            <li key={email}><span className="block text-[color:var(--muted-foreground)]">{label}</span><a href={`mailto:${email}`} className="break-all font-semibold text-[color:var(--primary)] hover:underline">{email}</a></li>
          ))}
        </ul>
      </div>
      <div className="mt-8 rounded-3xl border border-[color:var(--border)] bg-white p-6 shadow-[var(--shadow-md)] sm:p-8">
        <h2 className="text-2xl font-extrabold">Send a support request</h2>
        <p className="mt-2 text-sm text-[color:var(--muted-foreground)]">Tell us what happened and include the steps you already tried.</p>
        <form noValidate onSubmit={submit} className="mt-7 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="name" label="Full Name" value={values.name} error={errors.name} onChange={(value) => update("name", value)} />
            <Field id="email" type="email" label="Email Address" value={values.email} error={errors.email} onChange={(value) => update("email", value)} />
          </div>
          <Field id="subject" label="Subject" value={values.subject} error={errors.subject} onChange={(value) => update("subject", value)} />
          <Field id="message" label="Message" value={values.message} error={errors.message} onChange={(value) => update("message", value)} multiline />
          {sent && <div role="status" className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"><CheckCircle2 size={18} className="mt-0.5 shrink-0" /><span>Your email app has opened. Review your message there and send it securely.</span></div>}
          <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-[color:var(--primary)] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)] focus-visible:ring-offset-2">Send Message<Send size={16} /></button>
        </form>
      </div>
    </SupportPageShell>
  );
}

function Field({ id, label, type = "text", value, error, onChange, multiline }: { id: keyof Values; label: string; type?: string; value: string; error?: string; onChange: (value: string) => void; multiline?: boolean }) {
  const styles = `mt-2 w-full rounded-2xl border bg-white px-4 py-3 text-sm outline-none transition focus:ring-4 ${error ? "border-[color:var(--danger)] focus:ring-red-100" : "border-[color:var(--border)] focus:border-[color:var(--primary)] focus:ring-indigo-100"}`;
  return <div><label htmlFor={id} className="text-sm font-bold">{label}</label>{multiline ? <textarea id={id} rows={6} value={value} onChange={(event) => onChange(event.target.value)} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} className={`${styles} resize-y`} /> : <input id={id} type={type} value={value} onChange={(event) => onChange(event.target.value)} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} className={styles} />}{error && <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-medium text-[color:var(--danger)]">{error}</p>}</div>;
}
