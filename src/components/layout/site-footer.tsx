import Image from "next/image";
import Link from "next/link";
import { footerNavigation, legalNavigation } from "@/constants/navigation";
import { externalLinks } from "@/config/external-links";
import { WebAppLink } from "@/components/ui/web-app-link";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
          <div>
            <div className="mb-5 flex items-center">
              <Link
                href="/"
                aria-label="ProfitFlow home"
                className="inline-flex rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-slate-950"
              >
                <Image
                  src="/assets/logo/profitflow-logo-horizontal.png?v=46f0a6e4"
                  alt="ProfitFlow logo"
                  width={185}
                  height={78}
                  priority={false}
                  sizes="(min-width: 640px) 185px, 170px"
                  unoptimized
                  className="h-auto w-[170px] object-contain sm:w-[185px]"
                />
              </Link>
            </div>
            <p className="max-w-md text-sm leading-7 text-slate-400">
              Premium operating software for modern retail, wholesale, and growing businesses across Africa.
            </p>
          </div>

          {footerNavigation.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-100">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {group.links.map((link) => (
                  <li key={link.href}>
                    {link.href === externalLinks.webApp ? (
                      <WebAppLink className="transition hover:text-white">{link.label}</WebAppLink>
                    ) : (
                      <Link href={link.href} className="transition hover:text-white">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-slate-800 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 ProfitFlow. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            {legalNavigation.map((link) => (
              <Link key={link.href} href={link.href} className="transition hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
