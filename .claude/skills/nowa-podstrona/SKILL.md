---
name: nowa-podstrona
description: Generuje podstronę Next.js dla strony Gwiazdeczki na podstawie specyfikacji z docs/strony/ oraz makiety lub istniejących stron. Użyj, gdy trzeba stworzyć nową podstronę serwisu lub przebudować istniejącą wg specyfikacji.
---

# Generowanie podstrony serwisu Gwiazdeczka

Tworzysz podstronę serwisu przedszkola Gwiazdeczka w Next.js (App Router),
w aplikacji `przedszkole-gwiazdeczka-fe/`. **Zanim napiszesz kod: przeczytaj
`przedszkole-gwiazdeczka-fe/AGENTS.md` i odpowiedni przewodnik w
`node_modules/next/dist/docs/`** — ta wersja Next.js ma zmiany łamiące.
Argument wywołania: nazwa strony (np. `o-nas`, `rekrutacja`) albo ścieżka do speca.

Wymaga zbudowanego fundamentu (tokeny, Header/Footer, `data/dane.ts` +
`data/tresci.ts`) —
jeśli go nie ma, najpierw uruchom skill `fundament`.

## Procedura

1. **Przeczytaj specyfikację strony** w `docs/strony/<nazwa>.md` — zawiera cel,
   meta SEO (title, description, H1) i listę sekcji w kolejności. Pola oznaczone
   w specu `[DO UZUPEŁNIENIA]` / `[DO POTWIERDZENIA]` implementuj jako wpisy
   w Excelu (krok 4) ze statusem:
   - fakt da się wypełnić sensownym przykładem (adres, telefon, liczba) → wpisz
     przykład, status `PRZYKŁADOWE (do potwierdzenia)`;
   - brak sensownego przykładu (współrzędne geo, treść dokumentu prawnego) →
     wartość `[DO UZUPEŁNIENIA]`, status `DO UZUPEŁNIENIA`;
   - copy (nagłówki, akapity, etykiety) piszesz sam → status `GOTOWE`.
2. **Ustal wzorzec wizualny** — w tej kolejności:
   - **makieta strony w `docs/makiety/`** — obejrzyj `screen.png` (źródło prawdy
     dla wyglądu) i przejrzyj `code.html` (referencja struktury sekcji — nie
     kopiuj 1:1, kod piszesz wg konwencji projektu). Mapowanie stron na katalogi:

     | Strona (spec) | Katalog makiety |
     |---|---|
     | `strona-glowna` | `gwiazdeczka_landing_page/` |
     | `placowka-szablon` | `gwiazdeczka_kra_nik_plac_wka/` |
     | `placowki-lista` | `nasze_plac_wki_gwiazdeczka/` |
     | `oferta-przedszkole` | `oferta_przedszkola_gwiazdeczka/` |
     | `oferta-zlobek` | `oferta_obka_gwiazdeczka/` |
     | `o-nas` | `o_nas_gwiazdeczka/` |
     | `rekrutacja` | `rekrutacja_gwiazdeczka/` |
     | `galeria` | `galeria_gwiazdeczka/` |
     | `kontakt` | `kontakt_gwiazdeczka/` |

   - tokeny kolorów/fontów zawsze z `docs/makiety/ZATWIERDZONE.md` (nie wyciągaj
     hexów z `code.html` — tam bywa paleta Material ze Stitcha);
   - gdy makiety brak — odwzoruj strukturę i styl 1–2 istniejących stron
     w `app/`. **Nie wymyślaj nowego stylu.**
3. **Reużywaj komponentów** z `components/` (lub `src/components/`): Hero podstrony,
   pasek CTA końcowy, karty placówek, akordeon FAQ, formularz itd. Nowy komponent
   twórz tylko, gdy żaden istniejący nie pasuje — wtedy w konwencji istniejących.
4. **Cała treść strony w Excelu** `docs/tresci-aplikacji.xlsx` (jedyne źródło;
   nic nie hardkoduj w JSX; pełny opis: `docs/pipeline-tresci.md`). Nowa strona =
   nowe klucze — dodaj je tak:
   1. **Dopisz liście do `scripts/tresci-meta.json`** — po jednym wpisie na tekst:
      `{ klucz, sekcja, grupa, etykieta, status, typ: "string", wartosc }`. Klucze i sekcje:
      - copy strony → `tresci.<nazwa>.*`, sekcja `3. TEKSTY STRON`, grupa `<nazwa>`;
      - SEO (title/description) → `tresci.seo.<nazwa>.*`, sekcja `4. SEO / meta stron`, grupa `seo`;
      - wspólne etykiety UI (przyciski, aria, nawigacja) → `tresci.ui.*`, sekcja `5. INTERFEJS`, grupa `ui`;
      - FAKTY (adresy, ceny, godziny, FAQ…) → `dane.*`, sekcja `1. FAKTY`, status `PRZYKŁADOWE`/`DO UZUPEŁNIENIA`.
   2. **`npm run tresci:reset-excel`** — dokłada nowe wiersze do arkusza
      (scala: dotychczasowa treść w Excelu zostaje nienaruszona).
   3. **`npm run tresci`** — regeneruje `data/tresci.generated.json`.
   4. **Kompozycja w `data/tresci.ts`** (struktura, NIE literały): dodaj eksport
      obiektu strony czytający z `c.<nazwa>` i wstrzykujący fakty referencją
      z `dane.ts` (np. `podtytul: przedszkoleWiekIGodziny`) — na wzór istniejących
      stron. `page.tsx` importuje wszystko z `@/data/tresci`.

   Po zmianach `npm run sprawdz-podzial` pokazuje, ile faktów tej strony czeka
   jeszcze na potwierdzenie (status inny niż `GOTOWE`).
5. **SEO — obowiązkowo na każdej stronie:**
   - `export const metadata` z `title`/`description` czytanymi z `seo.<nazwa>`
     (`@/data/tresci`) — teksty SEO żyją w Excelu (sekcja 4), NIE wpisane w
     `page.tsx`; title bez sufiksu (szablon `%s | Gwiazdeczka` jest w root layout),
   - dokładnie jeden `<h1>`, hierarchia h2/h3 zgodna z sekcjami speca,
   - obrazy przez `next/image` z polskim `alt`,
   - strona statyczna (SSG) — bez zbędnego `"use client"`; interaktywne fragmenty
     (akordeon, lightbox, formularz) wydziel do osobnych komponentów klienckich,
   - JSON-LD jeśli spec/`docs/03-seo.md` tego wymaga (placówki: `Preschool`; FAQ: `FAQPage`).
6. **Wymogi jakościowe:** mobile-first (sprawdź układ od 390px), semantyczny HTML
   (`<main>`, `<section>`, `<nav>`), klikalne `tel:`/`mailto:`, kontrast WCAG AA,
   polskie sługi URL bez znaków diakrytycznych.
7. **Po wygenerowaniu:** dopisz stronę do `app/sitemap.ts` (jeśli nie jest dynamiczny),
   podlinkuj w nawigacji/stopce jeśli spec tego wymaga.

## Na koniec — wypisz komendy, nie uruchamiaj ich

Nie uruchamiaj sam `npm run dev` / `build` / `lint` ani innych długich komend.
Zamiast tego zakończ odpowiedź blokiem do skopiowania przez użytkownika:

```bash
cd przedszkole-gwiazdeczka-fe
npm run dev      # podgląd: http://localhost:3000<ścieżka-strony>
npm run lint
npm run build
```

Dopisz krótko: pod jakim adresem obejrzeć nową stronę, co porównać z makietą
(`docs/makiety/<katalog>/screen.png`) i które fakty na niej czekają na
potwierdzenie (status inny niż `GOTOWE` — z `npm run sprawdz-podzial`). Wyjątek:
użytkownik wprost prosi, żebyś uruchomił build.

## Czego nie robić

- Nie odbiegaj od kolejności i zawartości sekcji ze speca bez zgody użytkownika —
  spec jest zatwierdzonym dokumentem.
- Nie instaluj nowych bibliotek UI — stack to Tailwind + własne komponenty.
- Nie hardkoduj żadnego tekstu w JSX — każdy tekst strony ma być w Excelu
  i czytany z `@/data/tresci`.
- Nie wpisuj wartości ani literałów tekstu do `data/dane.ts` / `data/tresci.ts` —
  to cienkie warstwy czytające `tresci.generated.json`; treść dodajesz do Excela
  (przez `scripts/tresci-meta.json` + `npm run tresci:reset-excel`).
- Fakty niepotwierdzone oznaczaj w Excelu statusem `PRZYKŁADOWE`/`DO UZUPEŁNIENIA`,
  nie `GOTOWE` — inaczej wyjadą na produkcję jako prawdziwe.
- Nie kopiuj tych samych akapitów między podstronami placówek (duplicate content).
