import { cn } from "@/utils/cn";

/**
 * Purpose: A compact status or label primitive for chips, categories, and metadata.
 */
export function Badge({
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-[color:var(--border)] bg-[color:var(--surface-muted)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--muted-foreground)]",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
