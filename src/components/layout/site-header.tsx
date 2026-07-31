"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { primaryNavigation } from "@/constants/navigation";
import { Button } from "@/components/ui/button";
import { externalLinks } from "@/config/external-links";
import { WebAppLink } from "@/components/ui/web-app-link";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo acting as Home button */}
        <Link
          href="/"
          aria-label="ProfitFlow home"
          className="flex items-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)] focus-visible:ring-offset-2"
        >
          <Image
            src="/assets/logo/profitflow-logo-horizontal-light.png"
            alt="ProfitFlow"
            width={220}
            height={72}
            priority
            sizes="(max-width: 640px) 140px, (max-width: 1024px) 170px, 220px"
            className="h-auto w-[140px] max-w-[140px] object-contain sm:w-[170px] sm:max-w-[170px] lg:w-[220px] lg:max-w-[220px]"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex lg:gap-8">
          {primaryNavigation.map((item) => {
            const isActive = pathname === item.href;
            if (item.href === externalLinks.webApp) {
              return (
                <WebAppLink
                  key={item.href}
                  className="relative rounded py-1 text-sm font-medium text-slate-600 transition-colors duration-200 hover:text-[color:var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)] focus-visible:ring-offset-4"
                >
                  {item.label}
                </WebAppLink>
              );
            }
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative rounded py-1 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)] focus-visible:ring-offset-4 ${
                  isActive
                    ? "text-[color:var(--primary)] font-semibold"
                    : "text-slate-600 hover:text-[color:var(--primary)]"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-[color:var(--primary)]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Primary CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <Button href={externalLinks.webApp}>Get Started</Button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          type="button"
          className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)] focus-visible:ring-offset-2 lg:hidden"
          aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div id="mobile-navigation" className="border-t border-slate-200 bg-white/95 px-4 py-6 shadow-xl backdrop-blur-xl lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {primaryNavigation.map((item) => {
              const isActive = pathname === item.href;
              if (item.href === externalLinks.webApp) {
                return (
                  <WebAppLink
                    key={item.href}
                    onNavigate={() => setMobileMenuOpen(false)}
                    className="rounded-xl px-3 py-2.5 text-base font-medium text-slate-700 transition-colors hover:bg-slate-100/70"
                  >
                    {item.label}
                  </WebAppLink>
                );
              }
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`text-base font-medium py-2.5 px-3 rounded-xl transition-colors ${
                    isActive
                      ? "bg-[color:var(--primary)]/10 text-[color:var(--primary)] font-semibold"
                      : "text-slate-700 hover:bg-slate-100/70"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-2">
              <Button href={externalLinks.webApp} onNavigate={() => setMobileMenuOpen(false)}>
                Get Started
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
