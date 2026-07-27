# Design brief — makiety w Figmie

Wejście do fazy 2 (makiety). Wraz ze specyfikacjami z `docs/strony/` stanowi
komplet informacji do projektowania.

## Odbiorca

Rodzice dzieci 1–6 lat (głównie 25–40 lat) z Kraśnika, Janowa Lubelskiego i okolic.
Wchodzą przeważnie **z telefonu**, często z Google Maps / wyszukiwarki. Szukają:
zaufania (zdjęcia, historia od 2016), konkretów (adres, godziny, cena) i łatwego kontaktu.

## Charakter marki

- Nazwa „Gwiazdeczka" → naturalny motyw: **gwiazdki** (subtelnie — akcenty, bullet
  pointy, dekoracje sekcji; nie tapeta z gwiazdek).
- Ton: ciepły, radosny, profesjonalny. Strona ma mówić „tu jest bezpiecznie i wesoło",
  ale wyglądać wiarygodnie dla rodzica — nie jak plakat z klipartami.
- `[DO USTALENIA: czy istnieje logo? Jeśli tak — kolory wyprowadzamy z logo.
  Jeśli nie — poniższa propozycja od zera.]`

## Propozycja kolorystyki (placeholder do czasu logo)

| Rola | Kolor | Uwagi |
|---|---|---|
| Primary | ciepły żółty/bursztynowy `#F5A623` | gwiazdka; CTA wyróżnione |
| Secondary | granat `#1F3A5F` | tekst nagłówków, stopka — daje powagę |
| Akcent | np. koral `#FF6B6B` lub turkus `#2EC4B6` | badge, ikony |
| Tła sekcji | biel + bardzo jasny krem/błękit | naprzemienne pasy sekcji |

Wymóg: kontrast tekstu min. WCAG AA (żółty nigdy jako kolor tekstu na białym).

## Typografia

- Nagłówki: przyjazny zaokrąglony sans (np. **Nunito**, Baloo 2, Quicksand)
- Tekst: czytelny sans (np. **Nunito Sans**, Inter)
- Oba dostępne w Google Fonts z polskimi znakami; w Next.js przez `next/font`.

## Komponenty do zaprojektowania (mini design system)

Priorytet — z nich składają się wszystkie strony:

1. **Nagłówek**: logo, nawigacja z dropdownami (Oferta, Placówki), CTA „Zapisz dziecko";
   wariant mobile z hamburgerem
2. **Stopka**: 4 kolumny placówek + linki (spec w `02-architektura-strony.md`)
3. **Hero**: wariant strony głównej (duży) i podstron (mniejszy, z breadcrumbem)
4. **Karta placówki**: warianty mały (home) / duży (lista placówek)
5. **Karta oferty** (żłobek/przedszkole)
6. **Sekcja wyróżników**: ikona + tytuł + opis (grid 3–4)
7. **Pasek CTA końcowy** (na każdej stronie)
8. **Formularz**: pola, select, radio, checkbox zgody, stany błędów, komunikat sukcesu
9. **Oś czasu / plan dnia** (oferta) i **kroki rekrutacji** (1-2-3-4)
10. **Akordeon FAQ**
11. **Galeria/siatka zdjęć + lightbox**
12. Drobne: przyciski (primary/secondary), badge typu placówki, cytat-opinia, mapa embed

## Widoki do zmakietowania (tylko 3!)

1. **Strona główna** — mobile 390px + desktop 1440px
2. **Podstrona placówki** — mobile + desktop (szablon dla wszystkich 4)
3. **Strona oferty** — może być tylko desktop (mobile wyniknie z systemu)

Pozostałe strony (o nas, rekrutacja, kontakt, galeria) budujemy w kodzie
z komponentów powyżej, bez makiet — spec + istniejące strony wystarczą.

## Zasady layoutu

- Mobile-first; kontener max ~1200px na desktop
- Sekcje naprzemienne (biała / jasne tło) dla rytmu
- Duże, klikalne telefony na mobile (przyciski, nie sam tekst)
- Zaokrąglone rogi (kartki, zdjęcia, przyciski) — miękki, przyjazny charakter
- Ilustracje/dekoracje SVG (gwiazdki, fale między sekcjami) zamiast ciężkich grafik
