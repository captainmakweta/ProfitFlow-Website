import { cn } from "@/utils/cn";

type TextProps = React.ComponentPropsWithoutRef<"p"> & {
  as?: "p" | "span" | "small";
  tone?: "default" | "muted" | "accent";
};

/**
 * Purpose: A reusable text primitive for body copy, captions, and supporting content.
 */
export function Text({ as: Component = "p", tone = "default", className, children, ...props }: TextProps) {
  const toneClasses = {
    default: "text-[color:var(--foreground)]",
    muted: "text-[color:var(--muted-foreground)]",
    accent: "text-[color:var(--primary)]",
  };

  return (
    <Component className={cn("text-base leading-7", toneClasses[tone], className)} {...props}>
      {children}
    </Component>
  );
}
