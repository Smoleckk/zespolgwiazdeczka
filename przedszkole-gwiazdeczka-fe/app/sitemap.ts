import type { MetadataRoute } from "next";
import { placowki } from "@/data/tresci";
import { SITE_URL } from "@/lib/site";

const trasyStatyczne = [
  "",
  "/o-nas",
  "/oferta/przedszkole",
  "/oferta/zlobek",
  "/placowki",
  "/rekrutacja",
  "/kontakt",
  "/faq",
  "/pliki",
  "/polityka-prywatnosci",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...trasyStatyczne.map((sciezka) => ({
      url: `${SITE_URL}${sciezka}`,
      lastModified: new Date(),
    })),
    ...placowki.map((p) => ({
      url: `${SITE_URL}/placowki/${p.slug}`,
      lastModified: new Date(),
    })),
  ];
}
