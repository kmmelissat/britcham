import type { MetadataRoute } from "next";
import { SITE_URL } from "@content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { es: `${SITE_URL}/`, en: `${SITE_URL}/en/home/` };
  return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
}
