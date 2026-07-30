export function AuthCard({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return <section className="rounded-[2rem] border border-white/80 bg-white/90 p-6 shadow-[var(--shadow-lg)] backdrop-blur-xl sm:p-9">
    <header><h1 className="text-3xl font-extrabold tracking-[-.03em] text-[color:var(--foreground)] sm:text-4xl">{title}</h1><p className="mt-3 leading-7 text-[color:var(--muted-foreground)]">{description}</p></header>
    <div className="mt-8">{children}</div>
  </section>;
}
