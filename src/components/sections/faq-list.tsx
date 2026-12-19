type FaqListProps = { title: string; items: { q: string; a: string }[] };

export function FaqList({ title, items }: FaqListProps) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-16">
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
      <div className="mt-6 divide-y divide-[color:var(--border)] border-y border-[color:var(--border)]">
        {items.map(({ q, a }) => (
          <details key={q} className="py-4">
            <summary className="cursor-pointer font-semibold">{q}</summary>
            <p className="mt-3 leading-7 text-[color:var(--muted-foreground)]">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
