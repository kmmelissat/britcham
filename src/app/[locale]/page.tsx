import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { home, homeMeta } from "@content/home";
import { contact, SITE_URL } from "@content/site";
import { Benefits } from "@/components/home/Benefits";
import { Committees } from "@/components/home/Committees";
import { Contact } from "@/components/home/Contact";
import { Events } from "@/components/home/Events";
import { Hero } from "@/components/home/Hero";
import { Guide } from "@/components/home/Guide";
import { News } from "@/components/home/News";
import { JsonLd } from "@/components/seo/JsonLd";
import type { Locale } from "@/i18n/routing";

const paths: Record<Locale, string> = { es: "/", en: "/en/home/" };

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const { title, description } = homeMeta[locale];

  return {
    title,
    description,
    alternates: { canonical: paths[locale], languages: { ...paths, "x-default": paths.es } },
    openGraph: {
      title,
      description,
      url: paths[locale],
      siteName: "BRITCHAM El Salvador",
      locale: locale === "es" ? "es_SV" : "en_GB",
      type: "website",
      images: [{ url: "/images/brand/og-britcham.jpg", width: 1296, height: 864 }],
    },
  };
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const content = home[locale];
  // The other slides repeat what the Events and News sections already list; only the guide is unique.
  const [intro, ...rest] = content.slides;
  const guide = rest.find((slide) => slide.cta.href.endsWith(".pdf"));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "BRITCHAM El Salvador",
          url: SITE_URL,
          logo: `${SITE_URL}/images/brand/logo-britcham.png`,
          email: contact.email,
          telephone: contact.phone,
          sameAs: contact.social.map((s) => s.href),
        }}
      />
      <Hero slide={intro} />
      <Benefits {...content.benefits} />
      <Committees {...content.committees} />
      <Events {...content.events} />
      <News {...content.news} />
      {guide && <Guide slide={guide} />}
      <Contact />
    </>
  );
}
