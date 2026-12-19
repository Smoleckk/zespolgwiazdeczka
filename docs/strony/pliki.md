# Pliki do pobrania `/pliki`

## Cel strony

Jedno miejsce, w którym rodzic (obecny i nowy) w kilka sekund znajduje i pobiera
dokument: kartę zgłoszenia, umowę, regulamin, upoważnienie do odbioru, zgodę,
jadłospis. Odciąża telefon w placówce („proszę mi wysłać kartę zapisu") i skraca
ścieżkę rekrutacji — rodzic może wypełnić zgłoszenie w domu.

Strona **nie zastępuje** `/rekrutacja` (tam jest formularz online i wyjaśnienie
procesu) — jest jej uzupełnieniem dla rodziców, którzy wolą papier.

## SEO

- **Title:** `Pliki do pobrania — Przedszkole i Żłobek Gwiazdeczka`
- **Description:** `Karta zgłoszenia dziecka, regulaminy, upoważnienia i zgody — wszystkie dokumenty Gwiazdeczki do pobrania w jednym miejscu (PDF).`
- **H1:** `Pliki do pobrania`
- Strona nie jest celem SEO (nikt nie szuka „pliki przedszkole”) — indeksowana
  normalnie, ale bez rozbudowanego copy pod frazy. Same pliki PDF: nagłówek
  `X-Robots-Tag: noindex` nie jest potrzebny, ale pliki **nie mogą** być jedynym
  miejscem ważnych informacji (cennik, godziny) — te muszą być jako HTML na stronie.

## Sekcje

### 1. Hero (kompaktowy)
Breadcrumb `Strona główna / Pliki do pobrania`, `<h1>`, jedno zdanie wprowadzenia:
„Tu znajdziesz wszystkie dokumenty — pobierz, wydrukuj i przynieś do placówki
albo odeślij mailem."
Pod spodem krótka informacja pomocnicza: „Wszystkie pliki są w formacie PDF.
Nie możesz czegoś otworzyć albo brakuje dokumentu? Zadzwoń: [telefon główny]."

### 2. Najczęściej pobierane (wyróżnione)
2–3 kafle z najważniejszymi dokumentami, wizualnie mocniejsze od listy niżej:
- **Karta zgłoszenia dziecka** (rekrutacja)
- **Regulamin przedszkola / żłobka**
- **Upoważnienie do odbioru dziecka**

Każdy kafel: ikona typu pliku, nazwa, jedno zdanie „do czego to jest",
przycisk pobrania.

### 3. Wszystkie dokumenty — pogrupowane
Grupy (kolejność jak niżej), każda z nagłówkiem `<h2>` i listą plików:

1. **Rekrutacja i zapisy** — karta zgłoszenia dziecka, wzór umowy,
   lista dokumentów potrzebnych przy zapisie
2. **Regulaminy** — regulamin przedszkola, regulamin żłobka, statut,
   procedura przyprowadzania i odbierania dzieci, procedura postępowania
   w razie choroby
3. **Zgody i oświadczenia** — upoważnienie do odbioru dziecka, zgoda na
   publikację zdjęć, zgoda na wycieczki i wyjścia, oświadczenie o stanie zdrowia,
   zgoda na podanie leków
4. **Wyżywienie** — jadłospis (aktualny), informacja o alergenach,
   zasady odliczania posiłków przy nieobecności
5. **Opłaty** — cennik, informacja o dofinansowaniu żłobkowym,
   zasady zniżki na rodzeństwo
6. **RODO** — informacja o przetwarzaniu danych, polityka prywatności (link do
   `/polityka-prywatnosci`, nie plik)

Grupy bez ani jednego pliku **nie są wyświetlane** (nie zostawiamy pustych
sekcji z napisem „wkrótce").

### 4. Dokumenty per placówka (tylko jeśli się różnią)
Jeśli placówki mają różne regulaminy/cenniki: zakładki lub filtr
`Wszystkie · Kraśnik · Kraśnik Fabryczny · Janów Lubelski · Wierzbica`,
a pliki wspólne dla sieci widoczne przy każdym wyborze.
**Decyzja do potwierdzenia przez dyrekcję** — jeśli dokumenty są wspólne,
sekcja i filtr nie powstają (prościej = lepiej).

### 5. Sekcja CTA
Standardowy pas CTA jak na pozostałych stronach, w wariancie:
„Nie wiesz, który dokument wypełnić? Zadzwoń, przeprowadzimy Cię krok po kroku."
+ telefon i przycisk do `/rekrutacja`.

## Element „wiersz pliku" (wzorzec)

Jeden wiersz listy zawiera:

| Element | Uwagi |
|---|---|
| Ikona typu | PDF / DOC / XLS — wizualnie odróżnia typ |
| Nazwa dokumentu | Konkretna, po polsku, bez skrótów typu „karta_zgl_v2" |
| Krótki opis (1 zdanie) | „Wypełnij, jeśli zapisujesz dziecko na nowy rok." — opcjonalny |
| Metadane | `PDF · 240 kB · aktualizacja: 03.2026` |
| Przycisk „Pobierz" | Główna akcja, wyróżniony |

Zasady dostępności i UX:
- Link musi mieć sensowną treść dla czytnika ekranu — nie samo „Pobierz”, a
  `Pobierz: Karta zgłoszenia dziecka (PDF, 240 kB)` (np. przez `aria-label`).
- Format i rozmiar podajemy **zawsze** — rodzic na telefonie wie, na co się godzi.
- `download` na linku dla plików, których nie chcemy otwierać w przeglądarce;
  PDF-y mogą otwierać się w nowej karcie (`target="_blank"` + `rel="noopener"`).
- Data aktualizacji przy regulaminach i cennikach jest obowiązkowa — rodzic musi
  wiedzieć, że patrzy na aktualną wersję.

## Implementacja (techniczne)

- Pliki fizycznie w `public/pliki/` — nazwy bez polskich znaków i spacji
  (`karta-zgloszenia-dziecka.pdf`), bez numerów wersji w nazwie (link nie może się
  psuć przy aktualizacji dokumentu).
- **Lista plików w Excelu** `docs/pliki-do-zebrania.xlsx` (zakładka `Dokumenty na stronie` —
  to fakty do potwierdzenia przez dyrekcję): dla każdego dokumentu nazwa, opis,
  grupa, nazwa pliku, data aktualizacji. Status `DO UZUPEŁNIENIA`, dopóki
  dyrekcja nie dostarczy prawdziwego pliku — **nie wymyślamy dokumentów**.
- Rozmiar pliku odczytujemy przy buildzie z `public/pliki/` (nie wpisujemy ręcznie
  do Excela — rozjedzie się przy pierwszej aktualizacji pliku).
- Dokument zapowiedziany w Excelu, którego nie ma w `public/pliki/`, **nie jest
  renderowany**, a build wypisuje ostrzeżenie (żadnych linków 404).
- Strona statyczna (SSG). Filtr per placówka — jeśli powstanie — to mały
  komponent `"use client"`.

## Nawigacja i linkowanie

- Menu główne jest już pełne — link **w stopce** (Szybkie linki) i z:
  - `/rekrutacja` — „Wolisz papier? Pobierz kartę zgłoszenia"
  - `/kontakt` — sekcja pomocnicza
  - podstron placówek — przy informacji o zapisach
- Jeśli dyrekcja uzna to za priorytet dla obecnych rodziców, można dodać
  `Dla rodziców ▾ (Pliki do pobrania)` w nagłówku — wtedy aktualizacja
  `02-architektura-strony.md`.

## Materiały potrzebne od dyrekcji

- Komplet dokumentów w PDF (nie skany zdjęciami telefonem — skan płaski lub
  eksport z Worda; skan podpisanej wersji tylko jeśli inaczej nie ma).
- Potwierdzenie, czy regulaminy i cenniki są **wspólne dla sieci**, czy per placówka.
- Data ostatniej aktualizacji każdego dokumentu.
- Wskazanie, które dokumenty rodzic ma odesłać mailem, a które przynieść osobiście.
