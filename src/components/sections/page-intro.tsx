export function PageIntro({ title, text }: { title: string; text: string }) {
  return (
    <section className="border-b border-[color:var(--border)] bg-[color:var(--surface-muted)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-[color:var(--muted-foreground)]">{text}</p>
      </div>
    </section>
  );
}
