import type { MetadataRoute } from "next";
import { SITE_URL, indeksowanieWlaczone } from "@/lib/site";

/**
 * Generuje `/robots.txt`. Dopóki `INDEKSOWANIE` nie ma wartości `tak`
 * (czyli na wszystkich adresach testowych), zabrania crawlowania całego
 * serwisu i nie zdradza lokalizacji mapy strony.
 *
 * Sama blokada w robots.txt nie wystarcza — meta `noindex` w `app/layout.tsx`
 * pilnuje przypadku, w którym crawler trafi na adres z zewnętrznego linku.
 */
export default function robots(): MetadataRoute.Robots {
  if (!indeksowanieWlaczone) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
