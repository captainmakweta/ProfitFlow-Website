"use client";

export function GoogleAuthButton({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) {
  return <button type="button" onClick={onClick} disabled={disabled} className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full border border-[color:var(--border)] bg-white px-5 text-sm font-semibold shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md disabled:cursor-wait disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)] focus-visible:ring-offset-2"><span aria-hidden="true" className="h-5 w-5 bg-contain bg-center bg-no-repeat" style={{ backgroundImage: "url(https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg)" }} />Continue with Google</button>;
}
