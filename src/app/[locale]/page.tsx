import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { home, homeMeta } from "@content/home";
import { contact, site, SITE_URL } from "@content/site";
import { Marquee } from "@/components/animation/Marquee";
import { Benefits } from "@/components/home/Benefits";
import { Committees } from "@/components/home/Committees";
import { Events } from "@/components/home/Events";
import { Hero } from "@/components/home/Hero";
import { Highlights } from "@/components/home/Highlights";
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
  const [intro, ...rest] = content.slides;
  // Two slide images are broken at the source: fall back to the same article's news image.
  const highlights = rest.map((slide) => ({
    ...slide,
    image: slide.image ?? content.news.items.find((n) => n.href === slide.cta.href)?.image ?? null,
  }));
  const membership = site[locale].nav.find((item) => item.href?.includes("/membres") || item.href?.includes("/membership"))!;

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
      <Hero slide={intro} membership={{ label: membership.label, href: membership.href! }} />
      <Highlights slides={highlights} />
      <Marquee words={content.committees.items.map((c) => c.title)} />
      <Benefits {...content.benefits} />
      <Events {...content.events} />
      <Committees {...content.committees} />
      <News {...content.news} />
    </>
  );
}
