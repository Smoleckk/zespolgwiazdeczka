/**
 * Adres publiczny serwisu i przełącznik indeksowania.
 *
 * Obie wartości są czytane w czasie BUILDU (`SITE_URL` zasila `metadataBase`,
 * kanoniczne linki, JSON-LD i `sitemap.xml` — wszystko generowane statycznie).
 * Dlatego ustawia się je w `.env.local` albo w zmiennych środowiskowych CI,
 * a NIE przez `wrangler secret` — sekrety Workera istnieją dopiero w runtime,
 * czyli długo po tym, jak strony zostały wygenerowane.
 *
 * Pełna procedura wdrożenia: `docs/08-wdrozenie.md` w katalogu głównym repo.
 */

/** Domyślny adres dla `next dev` — każdy publiczny build musi ustawić `SITE_URL`. */
const ADRES_DEWELOPERSKI = "http://localhost:3000";

/**
 * Indeksowanie jest domyślnie WYŁĄCZONE i włącza je wyłącznie `INDEKSOWANIE=tak`.
 *
 * Kierunek bezpieczny jest tu asymetryczny: strona z przykładowymi adresami,
 * telefonami i cenami czterech realnych placówek nie może trafić do Google.
 * Zapomniana blokada na produkcji to opóźnione wejście do wyszukiwarki —
 * odwracalne. Zaindeksowany nieprawdziwy cennik odwracalny nie jest.
 */
export const indeksowanieWlaczone = process.env.INDEKSOWANIE === "tak";

/** Bez końcowego ukośnika — wszystkie użycia doklejają ścieżki przez `${SITE_URL}/...`. */
export const SITE_URL = (process.env.SITE_URL ?? ADRES_DEWELOPERSKI).replace(/\/+$/, "");

// Nie da się opublikować indeksowanej strony z adresem deweloperskim w canonicalach.
if (indeksowanieWlaczone && !process.env.SITE_URL) {
  throw new Error(
    "Ustawiono INDEKSOWANIE=tak, ale brakuje SITE_URL. Build przerwany, żeby " +
      "kanoniczne linki i sitemap.xml nie wskazywały na localhost. " +
      "Ustaw SITE_URL na docelową domenę (np. https://gwiazdeczka.pl).",
  );
}
