import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/utils/cn";

/**
 * Purpose: The primary action primitive for CTAs, form submissions, and navigation calls to action.
 */
type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  href?: string;
  variant?: "primary" | "secondary";
};

export function Button({
  className,
  href,
  variant = "primary",
  ...props
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-[background-color,box-shadow,transform,color] duration-[var(--transition-base)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)] focus-visible:ring-offset-2";
  const variantClasses =
    variant === "primary"
      ? "bg-[color:var(--primary)] text-[color:var(--primary-foreground)] hover:opacity-90"
      : "border border-[color:var(--border)] bg-[color:var(--surface)] text-[color:var(--foreground)] hover:border-[color:var(--primary)] hover:text-[color:var(--primary)]";

  const classes = cn(baseClasses, variantClasses, className);

  if (href) {
    return (
      <Link href={href} className={classes}>
        {props.children}
      </Link>
    );
  }

  return <button className={classes} {...props} />;
}
