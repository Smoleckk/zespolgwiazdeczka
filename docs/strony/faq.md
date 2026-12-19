# Pytania i odpowiedzi `/faq`

## Cel strony

Jedno miejsce, w którym rodzic znajduje odpowiedź na swoje pytanie — bez
zgadywania, na której podstronie jej szukać. Dziś te same pytania są rozrzucone
po trzech stronach (`/rekrutacja`, `/oferta/przedszkole`, `/oferta/zlobek`),
więc rodzic, który chce wiedzieć „czy odliczacie nieobecności", musi trafić
w odpowiednią zakładkę albo dzwonić.

Strona **nie zastępuje** sekcji FAQ na stronach tematycznych — one zostają tam,
gdzie rodzic czyta o ofercie. `/faq` jest ich zbiorczym widokiem i punktem
wejścia z wyszukiwarki oraz z menu.

Druga rola: odciążenie telefonu w placówce. Pytania o wyprawkę, odbiór dziecka
przez babcię czy dyżur wakacyjny to najczęstsze telefony, a odpowiedź jest
zawsze taka sama.

## Zakres treści

**Nie wymyślamy nowych pytań.** Strona agreguje wyłącznie pytania, które już
istnieją w Excelu jako FAKTY (`dane.faqRekrutacja`, `dane.faqPrzedszkole`,
`dane.faqZlobek`) — obecnie 15 pozycji. Nowe pytanie dodaje się w Excelu i
pojawia się automatycznie zarówno na stronie tematycznej, jak i tutaj.

## SEO

- **Title:** `Pytania i odpowiedzi — przedszkole i żłobek`
  (bez „Gwiazdeczka" — sufiks `| Gwiazdeczka` dokłada szablon z root layoutu)
- **Description:** `Odpowiadamy na najczęstsze pytania rodziców — zapisy, opłaty, wyprawka, adaptacja, nieobecności i dyżur wakacyjny w przedszkolach i żłobkach Gwiazdeczka.`
- **H1:** `Pytania i odpowiedzi`
- Adres `/faq` zamiast polskiego sluga to świadomy wyjątek od konwencji URL-i
  (`CLAUDE.md`): skrót jest krótki, powszechnie rozumiany i rodzice wpisują go
  w wyszukiwarkę („faq przedszkole"). Etykieta w menu i H1 są po polsku.

### Dane strukturalne — `FAQPage` tylko tutaj

`/faq` jest **jedyną** stroną serwisu z JSON-LD `FAQPage` (wszystkie 15 pytań)
plus `BreadcrumbList`. Znaczniki `FAQPage` zostają **usunięte** z
`/rekrutacja`, `/oferta/przedszkole` i `/oferta/zlobek`, ponieważ Google wprost
zabrania oznaczania tego samego pytania i tej samej odpowiedzi na wielu
adresach — dublowanie to nie jest wzmocnienie, tylko błąd. Sekcje FAQ na tych
stronach zostają widoczne dla użytkownika, tracą wyłącznie znacznik.

Uczciwie o spodziewanym efekcie: od sierpnia 2023 Google pokazuje wyniki
rozszerzone z `FAQPage` tylko serwisom rządowym i medycznym, więc **nie
liczymy na gwiazdki w wynikach**. Wartość tej strony to nawigacja dla rodzica
i treść pod długi ogon zapytań; poprawny znacznik jest higieną, nie dźwignią.

## Sekcje

### 1. Hero (kompaktowy)
Breadcrumb `Strona główna / Pytania i odpowiedzi`, `<h1>`, jedno zdanie
wprowadzenia. Pod spodem informacja pomocnicza z telefonem głównym:
„Nie ma tu Twojego pytania? Zadzwoń — odpowiemy od ręki: [telefon]".

Bez zdjęcia — strona jest użytkowa, rodzic przyszedł po konkret.

### 2. Spis sekcji (skoki kotwicowe)
Trzy linki kotwicowe (`#zapisy`, `#przedszkole`, `#zlobek`) z liczbą pytań
w każdej grupie. Czysty HTML, bez JavaScriptu — działa też przy wyłączonych
skryptach i pozwala udostępnić link do konkretnej grupy.

### 3–5. Grupy pytań
Kolejność odpowiada ścieżce rodzica: najpierw decyzja o zapisie, potem życie
codzienne w placówce.

| Kotwica | Nagłówek `<h2>` | Źródło pytań | Link „zobacz więcej" |
|---|---|---|---|
| `#zapisy` | Zapisy i rekrutacja | `dane.faqRekrutacja` (4) | `/rekrutacja` |
| `#przedszkole` | Przedszkole | `dane.faqPrzedszkole` (5) | `/oferta/przedszkole` |
| `#zlobek` | Żłobek | `dane.faqZlobek` (6) | `/oferta/zlobek` |

Każda grupa: `<h2>`, jedno zdanie kontekstu, akordeon z pytaniami
(komponent `FaqAkordeon`), link do strony tematycznej.

Pytanie o odliczanie nieobecności celowo występuje w grupie przedszkolnej
i żłobkowej — odpowiedzi dotyczą różnych umów, a rodzic czyta tylko swoją
sekcję. Nie scalamy ich w jedną pozycję.

### 6. Nadal masz pytanie?
Krótki blok: nagłówek, zdanie i przycisk do `/kontakt` (formularz).
Bez powtarzania telefonu — jest w hero i w pasku CTA niżej.

### 7. Sekcja CTA
Standardowy `CtaBar` jak na pozostałych stronach.

## Zachowanie akordeonu

- Reużywamy `components/FaqAkordeon.tsx` bez zmian — jedna otwarta pozycja
  naraz, `aria-expanded` / `aria-controls`, obsługa klawiatury.
- Każda grupa to osobna instancja akordeonu, więc otwarcie pytania
  w „Przedszkolu" nie zamyka pytania w „Żłobku".
- Pytania są w DOM zawsze (akordeon zwija je wysokością, nie usuwa) — robot
  i `Ctrl+F` widzą pełną treść odpowiedzi.

## Nawigacja i linkowanie

- **Menu główne:** `Dla rodziców ▾` dostaje drugą pozycję — `Pytania i odpowiedzi`
  (przed `Pliki do pobrania`). Grupa była projektowana dla rodziców dzieci już
  zapisanych, ale FAQ obsługuje obie grupy i to jedyne miejsce w menu, gdzie
  rodzic intuicyjnie szuka odpowiedzi. Aktualizacja `02-architektura-strony.md`.
- **Stopka:** pozycja w „Na skróty", między `Rekrutacja` a `Galeria`.
- **Strony tematyczne:** pod sekcją FAQ na `/rekrutacja`,
  `/oferta/przedszkole` i `/oferta/zlobek` link „Zobacz wszystkie pytania
  i odpowiedzi" → `/faq`.
- **Sitemap:** `/faq` w `app/sitemap.ts`.

## Implementacja (techniczne)

- Strona statyczna (SSG), bez `"use client"` — interaktywny jest wyłącznie
  akordeon (istniejący komponent kliencki).
- Treść z Excela: copy strony → `tresci.faq.*` (sekcja `3. TEKSTY STRON`),
  meta → `tresci.seo.faq.*` (sekcja `4. SEO`), etykieta linku →
  `tresci.ui.linki.faq` i `tresci.ui.przyciski.wszystkiePytania`
  (sekcja `5. INTERFEJS`). Pytania NIE są kopiowane — `data/tresci.ts`
  wstrzykuje je referencją z `dane.ts`.
- Identyfikatory kotwic (`zapisy`, `przedszkole`, `zlobek`) to struktura,
  nie treść — żyją w `data/tresci.ts`, nie w Excelu.
- `scroll-margin-top` na sekcjach — nagłówek jest `sticky`, bez tego kotwica
  chowa nagłówek grupy pod paskiem menu.

## Materiały potrzebne od dyrekcji

- Potwierdzenie 15 istniejących odpowiedzi (dziś status
  `PRZYKŁADOWE (do potwierdzenia)`) — to treści merytoryczne, nie copy.
- Lista pytań, które faktycznie padają przez telefon, a których tu nie ma
  (kandydaci: godziny odbioru dziecka, jadłospis i alergie, ubezpieczenie,
  zajęcia dodatkowe płatne czy w cenie).
