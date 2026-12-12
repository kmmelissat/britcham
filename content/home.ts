import type { Locale } from "@/i18n/routing";
import en from "./home.en.json";
import es from "./home.es.json";
import type { HomeContent } from "./types";

export const home: Record<Locale, HomeContent> = { es, en };

export const homeMeta: Record<Locale, { title: string; description: string }> = {
  es: {
    title: "Inicio - BRITCHAM El Salvador",
    description:
      "Somos una asociación con el fin de promover relaciones comerciales entre El Salvador y el Reino Unido.",
  },
  en: {
    title: "Home - BRITCHAM El Salvador",
    description:
      "Somos una asociación con el fin de promover relaciones comerciales entre El Salvador y el Reino Unido.",
  },
};
