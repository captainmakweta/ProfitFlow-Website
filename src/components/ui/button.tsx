import type { ComponentPropsWithoutRef } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/utils/cn";
import { externalLinks } from "@/config/external-links";
import { WebAppLink } from "@/components/ui/web-app-link";

/**
 * Purpose: The primary action primitive for CTAs, form submissions, and navigation calls to action.
 */
type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  href?: string;
  variant?: "primary" | "secondary" | "inverse" | "inverseOutline";
  onNavigate?: () => void;
};

export function Button({
  className,
  href,
  variant = "primary",
  onNavigate,
  ...props
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-[background-color,box-shadow,transform,color] duration-[var(--transition-base)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)] focus-visible:ring-offset-2";
  const variantClasses = {
    primary:
      "bg-[color:var(--primary)] text-[color:var(--primary-foreground)] hover:opacity-90",
    secondary:
      "border border-[color:var(--border)] bg-[color:var(--surface)] text-[color:var(--foreground)] hover:border-[color:var(--primary)] hover:text-[color:var(--primary)]",
    inverse:
      "border border-white/80 bg-white text-[color:var(--primary)] shadow-lg hover:-translate-y-0.5 hover:bg-indigo-50 hover:text-[color:var(--primary)] focus-visible:ring-white focus-visible:ring-offset-slate-950",
    inverseOutline:
      "border border-white bg-transparent text-white shadow-lg hover:-translate-y-0.5 hover:bg-white/10 hover:text-white focus-visible:ring-white focus-visible:ring-offset-slate-950",
  }[variant];

  const classes = cn(baseClasses, variantClasses, className);

  if (href) {
    if (href === externalLinks.webApp || href === "/login") {
      return (
        <WebAppLink
          className={classes}
          onNavigate={onNavigate}
          ariaLabel={props["aria-label"]}
        >
          {props.children}
        </WebAppLink>
      );
    }
    return (
      <Link href={href} className={classes} onClick={onNavigate}>
        {props.children}
      </Link>
    );
  }

  return <button className={classes} {...props} />;
}
