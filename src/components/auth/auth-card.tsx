export function AuthCard({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return <section className="rounded-xl border border-white/80 bg-white p-6 sm:p-9">
    <header><h1 className="text-3xl font-extrabold tracking-[-.03em] text-[color:var(--foreground)] sm:text-4xl">{title}</h1><p className="mt-3 leading-7 text-[color:var(--muted-foreground)]">{description}</p></header>
    <div className="mt-8">{children}</div>
  </section>;
}
