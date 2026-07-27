import { cn } from "@/utils/cn";

/**
 * Purpose: A page-section wrapper that standardizes vertical spacing and layout width.
 */
export function Section({
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<"section">) {
  return (
    <section className={cn("w-full px-4 py-20 sm:px-6 lg:px-8", className)} {...props}>
      {children}
    </section>
  );
}
