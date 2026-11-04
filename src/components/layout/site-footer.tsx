import { useTranslations } from "next-intl";
import { CONTACT_EMAILS } from "@/constants/site";
import { footerNavigation, legalNavigation } from "@/constants/navigation";
import { SOCIAL_URLS } from "@/constants/site";
import { externalLinks } from "@/config/external-links";
import { WebAppLink } from "@/components/ui/web-app-link";
import { Logo } from "@/components/ui/logo";
import { Link } from "@/i18n/navigation";

const socialLinks = [
  ["Instagram", SOCIAL_URLS[0]],
  ["Threads", SOCIAL_URLS[1]],
  ["X", SOCIAL_URLS[2]],
  ["TikTok", SOCIAL_URLS[3]],
  ["Facebook", SOCIAL_URLS[4]],
  ["YouTube", SOCIAL_URLS[5]],
] as const;

export function SiteFooter() {
  const t = useTranslations("nav");
  const tFooter = useTranslations("footer");

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
          <div>
            <div className="mb-5 flex items-center">
              <Link
                href="/"
                aria-label={t("homeAriaLabel")}
                className="inline-flex rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-slate-950"
              >
                <Logo theme="on-dark" size="lg" />
              </Link>
            </div>
            <p className="max-w-md text-sm leading-7 text-slate-400">
              {tFooter("tagline")}
            </p>
            <p className="mt-4 text-sm">
              <a href={externalLinks.supportEmail} className="text-slate-300 underline-offset-4 transition hover:text-white hover:underline">
                {CONTACT_EMAILS.support}
              </a>
            </p>
            <nav aria-label={tFooter("socialAriaLabel")} className="mt-6 flex flex-wrap gap-3">
              {socialLinks.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-400 transition hover:border-slate-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>

          {footerNavigation.map((group) => (
            <div key={group.titleKey}>
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-100">
                {tFooter(group.titleKey)}
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {group.links.map((link) => (
                  <li key={link.href}>
                    {link.href === externalLinks.webApp ? (
                      <WebAppLink className="transition hover:text-white">{t(link.labelKey)}</WebAppLink>
                    ) : (
                      <Link href={link.href} className="transition hover:text-white">
                        {t(link.labelKey)}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-slate-800 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>{tFooter("copyright")}</p>
          <div className="flex flex-wrap gap-4">
            {legalNavigation.map((link) => (
              <Link key={link.href} href={link.href} className="transition hover:text-white">
                {t(link.labelKey)}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
