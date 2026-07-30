export default function Loading() {
  return (
    <div className="animate-pulse bg-white" role="status" aria-label="Loading page">
      <div className="h-72 bg-gradient-to-br from-slate-100 via-indigo-50 to-white" />
      <div className="mx-auto max-w-[var(--container-xl)] px-4 py-14 sm:px-6 lg:px-8">
        <div className="h-8 w-2/5 rounded-full bg-slate-200" />
        <div className="mt-4 h-4 w-3/5 rounded-full bg-slate-100" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((item) => <div key={item} className="h-48 rounded-3xl border border-slate-100 bg-slate-50" />)}
        </div>
      </div>
      <span className="sr-only">Loading ProfitFlow content…</span>
    </div>
  );
}
