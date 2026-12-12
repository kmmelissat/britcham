import type { Locale } from "@/i18n/routing";

export const SITE_URL = "https://britchamsv.com";

export const contact = {
  phone: "+503 7881 6234",
  email: "administracion@britchamsv.com",
  social: [
    { name: "Facebook", href: "https://www.facebook.com/britchamsv/" },
    { name: "Instagram", href: "https://instagram.com/britchamsv" },
    { name: "X", href: "https://x.com/britchamsv" },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/c%C3%A1mara-de-comercio-brit%C3%A1nico-salvadore%C3%B1a-06b59a1a0/",
    },
  ],
};

type NavItem = { label: string; href?: string; children?: { label: string; href: string }[] };

export const site: Record<Locale, { nav: NavItem[]; about: string }> = {
  es: {
    nav: [
      { label: "Inicio", href: "/" },
      {
        label: "Nosotros",
        children: [
          { label: "Sobre nosotros", href: "/sobre-nosotros/" },
          { label: "Agenda Institucional 2021-2024", href: "/agenda-institucional-2021-2024/" },
        ],
      },
      { label: "Membresía", href: "/membresia-es/" },
      { label: "Eventos", href: "/category/eventos/" },
      { label: "Aliados", href: "/aliados/" },
      {
        label: "Comités",
        children: [
          { label: "Comercio e Inversión", href: "/comite-de-comercio-e-inversion/" },
          { label: "Legal", href: "/comite-legal/" },
          { label: "Innovación y Tecnología", href: "/comite-de-innovacion-y-tecnologia/" },
          { label: "Membresía", href: "/comite-de-membresia/" },
          { label: "ESG", href: "/comite-de-esg/" },
          { label: "Impuestos", href: "/comite-de-impuestos/" },
        ],
      },
      { label: "Britcham News", href: "/britcham-news/" },
    ],
    about:
      "La Cámara de Comercio Británico Salvadoreña es una asociación privada, sin fines de lucro, políticos o religiosos, que se constituyó el 16 de junio de 2016 y fue autorizada para operar en febrero de 2018, con el fin de promover relaciones comerciales y de inversión entre El Salvador y el Reino Unido.",
  },
  en: {
    nav: [
      { label: "Home", href: "/en/home/" },
      {
        label: "About Us",
        children: [
          { label: "About Us", href: "/en/about-us/" },
          { label: "Institutional Agenda 2021-2024", href: "/en/institutional-agenda-2021-2024/" },
        ],
      },
      { label: "Membership", href: "/en/membership/" },
      { label: "Events", href: "/en/category/events/" },
      { label: "Allies", href: "/en/allies/" },
      {
        label: "Committees",
        children: [
          { label: "Trade & Investment", href: "/en/trade-investment/" },
          { label: "Legal Committee", href: "/en/legal-committee/" },
          { label: "Innovation & Technology", href: "/en/innovation-technology/" },
          { label: "Membership  Committee", href: "/en/membership-committee/" },
          { label: "Taxes", href: "/en/taxes-en/" },
          { label: "ESG", href: "/en/esg-en/" },
        ],
      },
      { label: "BritCham News", href: "/en/britcham-news-en/" },
    ],
    about:
      "The British Chamber of Commerce of El Salvador is a private association that was established on June 16, 2016 and authorized to operate in February 2018 in order to promote commercial relations between El Salvador and the United Kingdom.",
  },
};
