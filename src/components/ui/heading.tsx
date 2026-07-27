import { cn } from "@/utils/cn";

type HeadingProps = React.ComponentPropsWithoutRef<"h1"> & {
  as?: "h1" | "h2" | "h3" | "h4";
};

/**
 * Purpose: A semantic heading primitive that preserves consistent typography scales and spacing.
 */
export function Heading({ as: Component = "h2", className, children, ...props }: HeadingProps) {
  return (
    <Component
      className={cn(
        "font-[family-name:var(--font-display)] font-semibold tracking-[-0.02em] text-[color:var(--foreground)]",
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
