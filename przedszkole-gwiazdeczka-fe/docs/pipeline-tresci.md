# Treści aplikacji — jedno źródło prawdy (Excel → aplikacja)

Wszystkie teksty serwisu (fakty i copy) żyją w jednym arkuszu i są z niego
generowane do aplikacji. **W kodzie nie ma żadnego tekstu na sztywno.**

## Pliki

| Plik | Rola |
|---|---|
| `docs/tresci-aplikacji.xlsx` | **ŹRÓDŁO PRAWDY.** Tu edytuje się każdy tekst. Arkusz „Treści" + „Instrukcja". |
| `data/tresci.generated.json` | Wygenerowany z Excela — to czyta aplikacja. Nie edytować ręcznie. |
| `data/tresci.status.json` | Raport statusów faktów (do bramki wdrożeniowej). |
| `data/dane.ts` | Cienka warstwa: typy, interfejsy, funkcje. Czyta JSON. Zero tekstu. |
| `data/tresci.ts` | Struktura stron + wstrzykiwanie faktów referencją. Czyta JSON. Zero tekstu. |
| `scripts/zbuduj-tresci.mjs` | Generator Excel → JSON (`npm run tresci`). |
| `scripts/eksport-excel.mjs` | Dobudowuje/odtwarza arkusz ze struktury (`npm run tresci:reset-excel`). **Scala** — istniejąca treść w Excelu zostaje, dokładane są tylko nowe wiersze. |
| `scripts/ustaw-tresc.mjs` | Ustawia wartość + status po kluczu (`node scripts/ustaw-tresc.mjs "klucz=wartość"`) — używa go `/uzupelnij-dane`. |
| `scripts/tresci-meta.json` | Struktura (klucz/sekcja/etykieta/typ) — manifest do (od)budowy arkusza. |

## Codzienny obieg pracy

1. Otwórz `docs/tresci-aplikacji.xlsx`, edytuj kolumnę **Wartość** (i **Status** przy faktach).
2. Uruchom `npm run tresci` — przebuduje `data/tresci.generated.json`.
3. `npm run dev` / `npm run build` — aplikacja widzi nowe teksty.

`npm run build` odpala generator automatycznie (`prebuild`), więc wdrożenie zawsze
bierze teksty z Excela.

## Sekcje arkusza

- **1. FAKTY — do potwierdzenia przez dyrekcję** — adresy, telefony, godziny, ceny,
  plan dnia, FAQ, zdjęcia, dane rejestrowe. Każdy ma **Status**:
  `DO UZUPEŁNIENIA` → `PRZYKŁADOWE (do potwierdzenia)` → `GOTOWE`.
- **2. TEKSTY OGÓLNE** — stopka, wezwania do kontaktu, komunikaty formularza, etykiety typów.
- **3. TEKSTY STRON** — nagłówki i akapity poszczególnych podstron.
- **4. SEO / meta stron** — tytuły i opisy (`meta title`/`description`) każdej strony,
  szablony meta podstron placówek (tokeny `{typ}`, `{miasto}`…) i nazwa organizacji
  do danych strukturalnych JSON-LD.
- **5. INTERFEJS** — etykiety wspólne dla całego interfejsu: nawigacja (menu,
  stopka), przyciski („Zapisz dziecko"…), marka, `aria-label` (czytniki ekranu),
  tytuły map, nagłówki sekcji. Grupa `ui` — patrz `data/tresci.ts` → `export const ui`.

## Bramka wdrożeniowa

Zastępuje dawny mechanizm `mock(...)`. Zamiast szukać znaczników w kodzie, liczymy
statusy faktów z Excela:

- `npm run sprawdz-podzial` — raport (ile GOTOWE / przykładowe / do uzupełnienia).
- `npm run tresci -- --sprawdz` — **twarda bramka**: kod wyjścia 1, dopóki
  jakikolwiek fakt nie jest `GOTOWE`. Używać przed wdrożeniem (/weryfikuj).

## Ważne zasady

- **Klucz** i **Typ** w arkuszu są techniczne — nie zmieniaj ich. Łączą tekst z aplikacją.
- Fakty są w Excelu **raz** — te same wartości (np. godziny, ceny) aplikacja
  wstrzykuje w wielu miejscach z jednego wiersza (zero duplikacji, pełna spójność).
- Zmiana **układu** strony (nowa sekcja, przestawienie) to zmiana w `data/tresci.ts`
  (struktura), nie w Excelu. Excel trzyma wyłącznie treść.
- `[DO UZUPEŁNIENIA]` widoczne na stronie = fakt bez sensownej wartości przykładowej
  (np. współrzędne mapy, dane administratora RODO).
