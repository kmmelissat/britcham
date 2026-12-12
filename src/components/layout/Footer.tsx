import Image from "next/image";
import { contact, site } from "@content/site";
import type { Locale } from "@/i18n/routing";

export function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="relative isolate overflow-hidden bg-navy text-white">
      <Image src="/images/home/fondo-big-ben.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-15" />
      <div aria-hidden className="h-1.5 bg-red" />
      <div className="container-page grid gap-10 py-16 md:grid-cols-[auto_1fr_auto] md:gap-16">
        <Image src="/images/brand/icono-britcham.png" alt="BritCham El Salvador" width={96} height={96} />
        <p className="max-w-xl text-sm leading-relaxed text-white/85">{site[locale].about}</p>
        <div className="text-sm">
          <address className="space-y-2 text-lg font-semibold not-italic">
            <a href={`tel:${contact.phone.replaceAll(" ", "")}`} className="block hover:underline">
              {contact.phone}
            </a>
            <a href={`mailto:${contact.email}`} className="block break-all text-base hover:underline">
              {contact.email}
            </a>
          </address>
          <ul className="mt-6 flex flex-wrap gap-4 text-white/80">
            {contact.social.map((s) => (
              <li key={s.name}>
                <a href={s.href} className="hover:text-white hover:underline">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
