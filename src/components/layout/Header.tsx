import Image from "next/image";
import { useTranslations } from "next-intl";
import { site } from "@content/site";
import type { Locale } from "@/i18n/routing";
import { ScrollProgress } from "@/components/animation/ScrollProgress";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { NavList } from "./NavList";

export function Header({ locale }: { locale: Locale }) {
  const t = useTranslations();
  const { nav } = site[locale];

  return (
    <header className="sticky top-0 z-50 border-b border-navy/10 bg-white">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:bg-navy focus:p-3 focus:text-white">
        {t("skip")}
      </a>
      <div className="container-page flex h-20 items-center justify-between gap-6">
        <a href={nav[0].href} className="shrink-0">
          <Image src="/images/brand/logo-britcham.png" alt="BritCham El Salvador" width={180} height={128} preload className="h-14 w-auto" />
        </a>
        <nav aria-label={t("nav")} className="ml-auto hidden xl:block">
          <NavList items={nav} variant="bar" />
        </nav>
        <div className="flex items-center gap-4">
          <LanguageSwitcher />
          {/* Native disclosure: the menu works without JavaScript. */}
          <details className="group xl:hidden">
            <summary className="flex size-10 cursor-pointer list-none items-center justify-center rounded-sm border border-navy/20 [&::-webkit-details-marker]:hidden">
              <span className="sr-only">{t("menu")}</span>
              <span aria-hidden className="h-0.5 w-5 bg-navy shadow-[0_6px_0_var(--color-navy),0_-6px_0_var(--color-navy)]" />
            </summary>
            <nav aria-label={t("nav")} className="absolute inset-x-0 top-20 max-h-[calc(100dvh-5rem)] overflow-y-auto border-b border-navy/10 bg-white px-5 py-6 sm:px-8">
              <NavList items={nav} variant="stack" />
            </nav>
          </details>
        </div>
      </div>
      <ScrollProgress />
    </header>
  );
}
