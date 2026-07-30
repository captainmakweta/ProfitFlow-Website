"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import { externalLinks } from "@/config/external-links";
import { cn } from "@/utils/cn";

type WebAppLinkProps = {
  children: ReactNode;
  className?: string;
  openingLabel?: string;
  onNavigate?: () => void;
  ariaLabel?: string;
};

export function WebAppLink({
  children,
  className,
  openingLabel = "Opening ProfitFlow…",
  onNavigate,
  ariaLabel,
}: WebAppLinkProps) {
  const [opening, setOpening] = useState(false);

  return (
    <a
      href={externalLinks.webApp}
      aria-label={ariaLabel}
      aria-busy={opening}
      onClick={() => {
        setOpening(true);
        onNavigate?.();
      }}
      className={cn(className, opening && "pointer-events-none opacity-80")}
    >
      {opening ? (
        <>
          <span
            className="mr-2 h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent motion-reduce:animate-none"
            aria-hidden="true"
          />
          <span aria-live="polite">{openingLabel}</span>
        </>
      ) : children}
    </a>
  );
}
