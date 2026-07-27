---
name: fundament
description: Buduje fundament serwisu Gwiazdeczka w przedszkole-gwiazdeczka-fe — tokeny designu z ZATWIERDZONE.md, fonty, globalny layout (nagłówek + stopka), plik danych placówek i sitemap. Użyj raz na starcie Fazy 3 albo ponownie, gdy trzeba poprawić tokeny/layout globalny.
---

# Fundament serwisu (tokeny + layout + dane)

Pracujesz w aplikacji `przedszkole-gwiazdeczka-fe/` (Next.js App Router + TS +
Tailwind 4). **Zanim napiszesz kod: przeczytaj `przedszkole-gwiazdeczka-fe/AGENTS.md`
i odpowiednie przewodniki w `node_modules/next/dist/docs/`** — ta wersja Next.js
ma zmiany łamiące względem wiedzy z treningu.

Źródła prawdy:
- `docs/makiety/ZATWIERDZONE.md` — kolory, fonty, layout, kształty (obowiązuje!)
- `docs/makiety/celestial_nursery/DESIGN.md` — pełny design system (szczegóły)
- `docs/makiety/gwiazdeczka_landing_page/code.html` + `screen.png` — wzorzec
  nagłówka, stopki i paska CTA
- `docs/strony/placowka-szablon.md` — struktura danych placówki
- `docs/02-architektura-strony.md` — pozycje nawigacji i stopki

## Kroki

1. **Tokeny designu** w `app/globals.css` przez `@theme` (Tailwind 4 — konfiguracja
   w CSS, bez tailwind.config): kolory z tabeli w `ZATWIERDZONE.md`
   (`primary`, `primary-dark`, `secondary`, `accent`, `bg-soft`, `surface`,
   `text`, `text-muted`), promienie (8/16/24 px), miękki cień kart z odcieniem
   granatu. Usuń tryb ciemny i domyślne tokeny z create-next-app — strona jest
   tylko jasna.
2. **Fonty** przez `next/font/google` w `app/layout.tsx`: Nunito Sans (700/800,
   nagłówki) + Plus Jakarta Sans (400/600, tekst), z `subsets: ["latin-ext"]`
   (polskie znaki!). Podepnij jako zmienne CSS do tokenów `--font-*`.
3. **Root layout**: `lang="pl"`, metadata z szablonem tytułu
   `{ default: ..., template: "%s | Gwiazdeczka" }` (default wg
   `docs/strony/strona-glowna.md`), `metadataBase` z placeholderem domeny.
4. **Treść serwisu — pipeline z Excela** (jedyne źródło prawdy; pełny opis:
   `docs/pipeline-tresci.md`). Cała treść (fakty + copy + SEO + interfejs) żyje
   w `docs/tresci-aplikacji.xlsx` — 5 sekcji: `1. FAKTY`, `2. TEKSTY OGÓLNE`,
   `3. TEKSTY STRON`, `4. SEO / meta stron`, `5. INTERFEJS` — i jest z niego generowana:
   - **Generator** `scripts/zbuduj-tresci.mjs` (exceljs) czyta arkusz →
     `data/tresci.generated.json` (to czyta aplikacja). Skrypty w `package.json`:
     `tresci` (generacja), `tresci:reset-excel` (odtworzenie arkusza ze
     `scripts/tresci-meta.json`), `prebuild` (odpala generator, więc build
     zawsze bierze teksty z Excela).
   - **`data/dane.ts` — FAKTY** (typ `Placowka` + 4 placówki: Kraśnik, Kraśnik
     Fabryczny, Janów Lubelski, Wierzbica; cenniki, plan dnia, FAQ, dane
     rejestrowe, zdjęcia) i **`data/tresci.ts` — COPY + kompozycja stron**
     (grupy `ui` = interfejs, `seo` = meta) to CIENKIE warstwy: importują
     `tresci.generated.json`, trzymają tylko strukturę, typy, funkcje
     i wstrzykiwanie faktów referencją. **Zero literałów tekstu, zero `mock(`.**
     `tresci.ts` robi `export * from "./dane"`, więc kod importuje wszystko
     z `@/data/tresci`.
   - **Status faktu** (kolumna w Excelu: `DO UZUPEŁNIENIA` → `PRZYKŁADOWE` →
     `GOTOWE`) zastępuje dawny mechanizm `mock(...)`. Generator liczy statusy do
     `data/tresci.status.json`; skrypt `sprawdz-podzial` raportuje, a
     `npm run tresci -- --sprawdz` blokuje wdrożenie, dopóki nie wszystko `GOTOWE`.
5. **Komponenty globalne** w `components/` wg makiety landing page:
   - `Header` — logo (tekstowe z gwiazdką, dopóki brak pliku logo), nawigacja
     wg architektury, CTA zapisu (etykieta z `ui.przyciski` w Excelu) →
     `/rekrutacja`; mobile: menu hamburgerowe (mały komponent `"use client"`);
   - `Footer` — granatowa stopka: 4 placówki z `data/tresci.ts`, nawigacja,
     dane kontaktowe, link do polityki prywatności;
   - `CtaBar` — wspólny pasek CTA końcowego (użyje go każda podstrona);
   - `WaveDivider` — falujący separator SVG (niska amplituda, kolor sekcji);
   - `StarIcon` / gwiazdkowy bullet listy.
6. **`app/sitemap.ts`** — statyczne trasy + placówki z pliku danych.
7. **Strona główna zostaje na razie nietknięta** (placeholder z create-next-app
   można zastąpić prostym „w budowie" z użyciem Header/Footer) — właściwą stronę
   główną generuje `/nowa-podstrona strona-glowna`.

## Na koniec — wypisz komendy, nie uruchamiaj ich

Nie uruchamiaj sam `npm run dev` / `build` / `lint` ani innych długich komend.
Zamiast tego zakończ odpowiedź blokiem do skopiowania przez użytkownika:

```bash
cd przedszkole-gwiazdeczka-fe
npm run dev      # podgląd: http://localhost:3000
npm run lint
npm run build
```

Dopisz krótko, co sprawdzić: nagłówek i stopka względem
`docs/makiety/gwiazdeczka_landing_page/screen.png`, polskie znaki w fontach,
menu mobilne od 390px. Wyjątek: użytkownik wprost prosi, żebyś uruchomił build.

## Czego nie robić

- Nie instaluj bibliotek UI ani ikon — inline SVG + Tailwind.
- Nie ładuj fontów przez `<link>` do Google (tylko `next/font`).
- Nie hardkoduj żadnego tekstu w JSX — wszystko przez `@/data/tresci`
  (generowane z Excela).
- Nie wpisuj wartości ani literałów tekstu do `data/dane.ts` / `data/tresci.ts` —
  to cienkie warstwy czytające `tresci.generated.json`; źródłem jest Excel
  (zmiany w kodzie i tak zniknęłyby przy `npm run tresci`).
- Fakty niepotwierdzone oznaczaj w Excelu statusem `PRZYKŁADOWE`/`DO UZUPEŁNIENIA`
  — nie ustawiaj `GOTOWE` na wartość, której dyrekcja nie potwierdziła.
