import { cn } from "@/utils/cn";

/**
 * Purpose: A simple visual separator that keeps spacing and hierarchy consistent across layouts.
 */
export function Divider({ className, ...props }: React.ComponentPropsWithoutRef<"hr">) {
  return <hr className={cn("border-t border-[color:var(--border)]", className)} {...props} />;
}
