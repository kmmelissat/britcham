import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";

// Full URLs per language. When more pages exist, map each route to its pair.
const links = [
  { locale: "es", label: "ES", href: "/" },
  { locale: "en", label: "EN", href: "/en/home/" },
];

export function LanguageSwitcher() {
  const t = useTranslations();
  const current = useLocale();

  return (
    <ul aria-label={t("language")} className="flex text-xs font-bold">
      {links.map((l) => (
        <li key={l.locale}>
          <Link href={l.href} hrefLang={l.locale} lang={l.locale} aria-current={l.locale === current ? "true" : undefined} className="block px-2 py-1 aria-[current]:bg-navy aria-[current]:text-white">
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
