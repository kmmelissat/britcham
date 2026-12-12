import type { MetadataRoute } from "next";
import { SITE_URL } from "@content/site";

const pages = [
  { es: "/", en: "/en/home/" },
  { es: "/membresia-es/", en: "/en/membership/" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap((paths) => {
    const languages = { es: `${SITE_URL}${paths.es}`, en: `${SITE_URL}${paths.en}` };
    return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
  });
}
