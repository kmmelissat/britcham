import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["es", "en"],
  defaultLocale: "es",
  localePrefix: "as-needed",
  localeDetection: false,
  alternateLinks: false,
  localeCookie: false,
  pathnames: {
    "/": { es: "/", en: "/home" },
    "/membership": { es: "/membresia-es", en: "/membership" },
    "/playground": "/playground",
  },
});

export type Locale = (typeof routing.locales)[number];
