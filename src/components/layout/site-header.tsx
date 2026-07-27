"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";
import { primaryNavigation } from "@/constants/navigation";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center">
          <Image
            src="/assets/logo/profitflow-logo-horizontal.png"
            alt="ProfitFlow logo"
            width={220}
            height={60}
            priority
            sizes="(max-width: 640px) 150px, (max-width: 1024px) 180px, 220px"
            className="h-auto w-[150px] object-contain sm:w-[180px] lg:w-[220px]"
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {primaryNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition hover:text-[#5B5BD6]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button href="/login" variant="secondary">
            Login
          </Button>
          <Button href="/pricing">Get Started</Button>
        </div>

        <button className="rounded-full border border-slate-200 p-2 text-slate-700 md:hidden" aria-label="Open navigation">
          <Menu size={20} />
        </button>
      </div>
    </header>
  );
}
