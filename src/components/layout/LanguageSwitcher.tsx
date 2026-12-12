"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";

// Full URLs per language, one entry per page. The first is the fallback.
const pages = [
  { es: "/", en: "/en/home/" },
  { es: "/membresia-es/", en: "/en/membership/" },
];

export function LanguageSwitcher() {
  const t = useTranslations();
  const current = useLocale();
  const pathname = usePathname();
  const page = pages.find((p) => p.es === pathname || p.en === pathname) ?? pages[0];

  return (
    <ul aria-label={t("language")} className="flex text-xs font-bold">
      {(["es", "en"] as const).map((locale) => (
        <li key={locale}>
          <Link href={page[locale]} hrefLang={locale} lang={locale} aria-current={locale === current ? "true" : undefined} className="block px-2 py-1 aria-[current]:bg-navy aria-[current]:text-white">
            {locale.toUpperCase()}
          </Link>
        </li>
      ))}
    </ul>
  );
}
