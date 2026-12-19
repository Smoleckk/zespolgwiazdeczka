# Strategia SEO

Cel: wysoka widoczność na frazy lokalne typu „przedszkole Kraśnik", „żłobek Janów
Lubelski". Konkurencja w małych miastach jest niska — dobrze zrobiona strona +
Google Business Profile realnie dają top 3.

## 1. Słowa kluczowe

Frazy główne (per placówka — dlatego każda ma własną podstronę):

| Fraza | Strona docelowa |
|---|---|
| przedszkole Kraśnik / prywatne przedszkole Kraśnik | `/placowki/krasnik` |
| żłobek Kraśnik | `/placowki/krasnik` (lub fabryczny) |
| przedszkole Kraśnik Fabryczny | `/placowki/krasnik-fabryczny` |
| przedszkole Janów Lubelski / żłobek Janów Lubelski | `/placowki/janow-lubelski` |
| przedszkole Wierzbica | `/placowki/wierzbica` |
| przedszkole Gwiazdeczka | `/` (fraza brandowa) |
| przedszkole Kraśnik cennik | `/oferta/przedszkole` |
| zapisy do przedszkola Kraśnik | `/rekrutacja` |
| dofinansowanie żłobek [miasto] | `/oferta/zlobek` |

Zasady: jedna strona = jedna intencja wyszukiwania; miasto w `title`, `h1` i treści;
**unikalne teksty per placówka** (żadnego kopiuj-wklej między podstronami placówek —
duplicate content zabija SEO lokalne).

## 2. SEO techniczne (Next.js)

- **Rendering:** wszystkie strony statyczne (SSG) — pełny HTML dla Googlebota, szybkie TTFB.
- **Metadata API:** `title`, `description`, `openGraph` per strona (wartości w specach `docs/strony/`);
  szablon tytułu: `%s | Gwiazdeczka` w root layout.
- **`sitemap.xml` i `robots.txt`** — generowane (`app/sitemap.ts`, `app/robots.ts`).
- **Canonical** na każdej stronie; domena tylko w jednej wersji (https + bez www lub z www, 301 na drugą).
- **Obrazy:** `next/image` (WebP/AVIF, lazy), sensowne `alt` z frazami naturalnie.
- **Core Web Vitals:** cel Lighthouse 90+; hero bez layout shift (wymiary obrazów),
  font z `next/font` (bez FOIT), minimum JS klienckiego.
- **Język:** `<html lang="pl">`, polskie sługi URL (bez znaków diakrytycznych: `/placowki/janow-lubelski`).

## 3. Dane strukturalne (schema.org)

JSON-LD na podstronach placówek — typ `Preschool` (dziedziczy z `LocalBusiness`):

```json
{
  "@context": "https://schema.org",
  "@type": "Preschool",
  "name": "Przedszkole i Żłobek Gwiazdeczka — Kraśnik",
  "address": { "@type": "PostalAddress", "streetAddress": "…", "addressLocality": "Kraśnik", "postalCode": "…", "addressCountry": "PL" },
  "geo": { "@type": "GeoCoordinates", "latitude": 0, "longitude": 0 },
  "telephone": "+48 …",
  "openingHours": "Mo-Fr 06:30-17:00",
  "url": "https://…/placowki/krasnik",
  "foundingDate": "2016"
}
```

Dodatkowo: `Organization` na stronie głównej i `BreadcrumbList` na podstronach.

`FAQPage` **tylko na `/faq`** — Google zabrania oznaczania tego samego pytania
i tej samej odpowiedzi pod wieloma adresami, a te same pytania pokazujemy też
na `/rekrutacja` i stronach oferty. Tam sekcje FAQ zostają widoczne dla
rodzica, ale bez znacznika (szczegóły: `strony/faq.md`).

## 4. SEO lokalne — poza stroną (kluczowe!)

- **Google Business Profile × 4** — osobny profil dla każdej placówki, z linkiem do jej
  podstrony, zdjęciami, godzinami. To da większość ruchu lokalnego („mapki" w Google).
- Spójny NAP (nazwa/adres/telefon) wszędzie: strona, GBP, Facebook, katalogi.
- Prośby do rodziców o opinie w Google — opinie to najsilniejszy lokalny czynnik rankingowy.
- Wpisy w katalogach: panoramafirm, pkt.pl, znanyzlobek itp. (link do strony).

## 5. Po wdrożeniu

- Google Search Console: weryfikacja domeny, zgłoszenie sitemap, monitoring fraz.
- Prosta analityka bez banera cookies (np. Plausible/Umami) lub GA4 + baner zgód —
  `[DECYZJA do podjęcia; rekomendacja: Plausible/Umami — mniej RODO-formalności]`.
- Docelowo (faza 5): sekcja Aktualności — świeże treści wzmacniają domenę.
