# Treści aplikacji — jedno źródło prawdy (Excel → aplikacja)

Wszystkie teksty serwisu **oraz pytania do administracji** żyją w jednym pliku i są z niego
generowane do aplikacji. **W kodzie nie ma żadnego tekstu na sztywno.**

## Pliki

| Plik | Rola |
|---|---|
| `../docs/zdjecia-do-zebrania.xlsx` | Ten sam układ. Podpisy zdjęć galerii i nazwy wszystkich plików zdjęć, zakładka = placówka. |
| `../docs/pliki-do-zebrania.xlsx` | Ten sam układ. Nazwy, opisy, daty i pliki dokumentów PDF, do tego decyzje. |
| `../docs/tresci-aplikacji.xlsx` | **ŹRÓDŁO PRAWDY.** Leży w głównym `docs/` repozytorium, obok list zdjęć i dokumentów. Zakładka = strona serwisu, do tego „START" i „Techniczne". |
| `data/tresci.generated.json` | Wygenerowany z Excela — to czyta aplikacja. Nie edytować ręcznie. |
| `data/tresci.status.json` | Raport statusów (do bramki wdrożeniowej) + `doPrzeniesienia`: odpowiedzi administracji czekające na zamianę w tekst. |
| `data/dane.ts` | Cienka warstwa: typy, interfejsy, funkcje. Czyta JSON. Zero tekstu. |
| `data/tresci.ts` | Struktura stron + wstrzykiwanie faktów referencją. Czyta JSON. Zero tekstu. |
| `scripts/lib-arkusz.mjs` | Wspólny odczyt trzech plików: kolumny po nazwie, przypisanie kluczy do zakładek. |
| `scripts/zbuduj-tresci.mjs` | Generator Excel → JSON (`npm run tresci`). |
| `scripts/eksport-excel.mjs` | Dokłada wiersze dla nowych kluczy z manifestu (`npm run tresci:reset-excel`). Niczego nie nadpisuje ani nie usuwa. |
| `scripts/ustaw-tresc.mjs` | Ustawia wartość + status po kluczu (`node scripts/ustaw-tresc.mjs "klucz=wartość"`) — używa go `/uzupelnij-dane`. |
| `scripts/tresci-meta.json` | Struktura (klucz/sekcja/etykieta/typ) — manifest wszystkich kluczy i ich kolejności. |
| `scripts/zmierz-pliki.mjs` | Mierzy pliki z `public/pliki/` (`npm run pliki`) → `data/pliki.generated.json`. Ostrzega o dokumentach zapowiedzianych w Excelu, których nie ma na dysku. |
| `data/pliki.generated.json` | Rozmiary plików do pobrania (bajty). Czyta je `lib/pliki.ts`. Nie edytować ręcznie. |
| `scripts/atrapy-pdf.mjs` | **Tylko development** (`npm run pliki:atrapy`) — tworzy w `public/pliki/` atrapy PDF z ostrzeżeniem „to nie jest dokument", żeby strona `/pliki` wyglądała docelowo przed dostarczeniem plików przez dyrekcję. Prawdziwy plik nadpisuje atrapę. |

## Codzienny obieg pracy

1. **Administracja** wypełnia w trzech plikach z `../docs/` tylko żółte kolumny —
   przede wszystkim **Odpowiedź administracji**: „OK", gdy tekst jest prawdziwy, albo krótką odpowiedź.
2. **My** zamieniamy odpowiedzi inne niż „OK" na tekst w kolumnie **Tekst na stronie**
   i ustawiamy **Status** = `GOTOWE` (ręcznie albo `/uzupelnij-dane`).
3. Zapisz i zamknij Excela, uruchom `npm run tresci` — przebuduje `data/tresci.generated.json`.
   `npm run dev` i `npm run build` robią to same przy starcie.
4. `npm run dev` / `npm run build` — aplikacja widzi nowe teksty.

`npm run build` odpala generator automatycznie (`prebuild`), więc wdrożenie zawsze
bierze teksty z Excela. `prebuild` mierzy też pliki do pobrania
(`npm run pliki`) — rozmiaru pliku nie wpisujemy do Excela, bo rozjechałby się
przy pierwszej aktualizacji dokumentu.

## Zakładki i kolumny

- **START** — instrukcja dla administracji, kto co wypełnia, postęp (formuły).
- **Strona główna … Polityka prywatności** — u góry pytania, na dole zwinięta grupa
  „Pozostałe teksty tej strony" (nagłówki, etykiety).
- **Techniczne** — menu, przyciski, SEO, komunikaty formularzy, `aria-label`.

| Kolumna | Kto zmienia | Znaczenie |
|---|---|---|
| Tekst na stronie | my | Jedyna kolumna, którą widać na stronie. |
| Odpowiedź administracji | administracja | Nigdy nie trafia na stronę bezpośrednio. |
| Status | my | `DO UZUPEŁNIENIA` → `PRZYKŁADOWE (do potwierdzenia)` → `GOTOWE`. |
| Klucz, Typ (ukryte) | nikt | Łączą tekst z aplikacją. |

Jedno pytanie może dotyczyć kilku tekstów — komórki pytania i odpowiedzi są wtedy scalone.

**„OK" liczy się jak `GOTOWE`** dla wszystkich tekstów pytania. Wyjątek: wartości jawnie
zmyślone (lista `ZMYSLONE` w `zbuduj-tresci.mjs`) pozostają niegotowe nawet po „OK".

Generator przerywa pracę i niczego nie zapisuje, gdy brakuje wiersza, klucz się powtarza
albo jest zmieniony, lub gdy Excel zamienił wpis na datę.

## Bramka wdrożeniowa

Zastępuje dawny mechanizm `mock(...)`. Zamiast szukać znaczników w kodzie, liczymy
statusy faktów z Excela:

- `npm run sprawdz-podzial` — raport (ile GOTOWE / przykładowe / do uzupełnienia).
- `npm run tresci -- --sprawdz` — **twarda bramka**: kod wyjścia 1, dopóki
  jakikolwiek fakt lub tekst z pytaniem nie jest `GOTOWE`. Używać przed wdrożeniem (/weryfikuj).

## Trzy pliki, jeden układ

Każdy klucz jest dokładnie w jednym z trzech plików, więc nikt nie odpowiada dwa razy na
to samo. Generator czyta je razem. Plik ze zdjęciami ma kolumnę „Podpis i nazwa pliku"
zamiast „Tekst na stronie"; kolumny „Podpowiedź" i „Wysłane?" są tylko dla ludzi.
Pytania bez klucza (np. „Decyzje") znikają z `doPrzeniesienia` po „OK" albo po ręcznym
ustawieniu statusu `GOTOWE`.

## Dokumenty PDF

Wgraj prawdziwy plik do `public/pliki/` pod nazwą z `../docs/pliki-do-zebrania.xlsx`
(zastąpi atrapę), uruchom `npm run tresci` i `npm run pliki`. Gotowość pliku sprawdza
skrypt: atrapa z `npm run pliki:atrapy` nie liczy się jako `GOTOWE`.

## Zdjęcia

Excel trzyma tylko **oczekiwaną nazwę pliku**, np. `/galeria/krasnik-3.jpg`. Dopóki pliku
nie ma w `public/`, strona pokazuje placeholder.

1. Wgraj zdjęcie do `public/strony/`, `public/placowki/` albo `public/galeria/` pod nazwą
   z `../docs/zdjecia-do-zebrania.xlsx` (jpg, jpeg, png lub webp).
2. Uruchom `npm run tresci` — wypisze, ile zdjęć brakuje i które pliki mają złą nazwę.

W Excelu niczego nie zmieniasz: zdjęcie jest `GOTOWE`, gdy plik istnieje. Wgrywaj więc
wyłącznie prawdziwe, zaakceptowane zdjęcia.

## Ważne zasady

- Nie usuwaj wierszy i nie zmieniaj ukrytych kolumn **Klucz** i **Typ**.
- Fakty są w Excelu **raz** — te same wartości (np. godziny, ceny) aplikacja
  wstrzykuje w wielu miejscach z jednego wiersza (zero duplikacji, pełna spójność).
- Zmiana **układu** strony (nowa sekcja, przestawienie) to zmiana w `data/tresci.ts`
  (struktura), nie w Excelu. Excel trzyma wyłącznie treść.
- `[DO UZUPEŁNIENIA]` widoczne na stronie = fakt bez sensownej wartości przykładowej
  (np. dane administratora RODO).
- **Współrzędne placówek** (`dane.placowki.N.geo`) to jedna komórka w formacie
  `szerokość,długość` (np. `50.930341,22.225890`) — dokładnie tak, jak kopiuje się
  je z Google Maps (prawy przycisk na pinezce → kliknięcie we współrzędne kopiuje
  je do schowka). Pusta komórka = mapa pokazuje placeholder zamiast embeda.
