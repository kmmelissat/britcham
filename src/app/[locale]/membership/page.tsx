import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { membership } from "@content/membership";
import { Contact } from "@/components/home/Contact";
import { PageHeader } from "@/components/layout/PageHeader";
import { Benefits } from "@/components/membership/Benefits";
import { Plans } from "@/components/membership/Plans";
import type { Locale } from "@/i18n/routing";

const paths: Record<Locale, string> = { es: "/membresia-es/", en: "/en/membership/" };

export async function generateMetadata({ params }: PageProps<"/[locale]/membership">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  return {
    title: `${membership[locale].title} - BRITCHAM El Salvador`,
    alternates: { canonical: paths[locale], languages: { ...paths, "x-default": paths.es } },
  };
}

export default async function MembershipPage({ params }: PageProps<"/[locale]/membership">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const content = membership[locale];

  return (
    <>
      <PageHeader title={content.title} image="/images/home/portada/encuentro-de-miembros.jpg" />
      <Plans eligibility={content.eligibility} plans={content.plans} />
      <Benefits {...content.benefits} />
      <Contact />
    </>
  );
}
