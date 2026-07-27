import { cn } from "@/utils/cn";

/**
 * Purpose: The primary content wrapper for consistent max-width and horizontal padding.
 */
export function Container({
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  return (
    <div className={cn("mx-auto w-full max-w-[var(--container-xl)]", className)} {...props}>
      {children}
    </div>
  );
}
