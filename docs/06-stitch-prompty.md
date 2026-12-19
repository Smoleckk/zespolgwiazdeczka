# Prompty dla Stitch — generowanie widoków

Prompty do wygenerowania w [Stitch](https://stitch.withgoogle.com) ogólnego wyglądu
strony: **strona główna + 2 podstrony** (placówka, oferta). Cel: zatwierdzić jeden
spójny styl i kolorystykę, do których będziemy się odwoływać przy wszystkich
kolejnych widokach.

## Jak używać

1. Stitch generuje jeden ekran na prompt. Każdy prompt poniżej jest samodzielny —
   **blok STYL powtarza się w każdym**, żeby wszystkie ekrany wyszły spójne.
2. Prompty są po angielsku (Stitch daje wtedy lepsze wyniki), ale wymuszają
   **polskie teksty w UI** — konkretne napisy są podane w promptach.
3. Generuj w trybie **Web/Desktop**; wersję mobile rób jako drugi wariant tego samego
   ekranu (Stitch: „make a mobile version of this screen").
4. Wyniki (screeny + link do projektu Stitch) zapisuj w `docs/makiety/` — instrukcja
   w `docs/makiety/README.md`.
5. Po zatwierdzeniu wpisz finalne kolory/fonty do `docs/makiety/ZATWIERDZONE.md` —
   ten plik stanie się źródłem prawdy zamiast propozycji z `04-design-brief.md`.

---

## Blok STYL (wspólny — wklejany w każdym promptcie)

```
STYLE: Warm, friendly, trustworthy website for a private kindergarten & nursery
brand called "Gwiazdeczka" (means "little star" in Polish). Soft, rounded corners
everywhere (cards, buttons, images). Subtle star-shaped accents and decorative
soft wave dividers between sections — playful but professional, NOT childish
clipart. Colors: primary warm amber/yellow #F5A623 (CTA buttons, accents),
deep navy #1F3A5F (headings, footer background), soft teal #2EC4B6 (badges,
icons), backgrounds alternating white and very light cream #FFF8EC. Text dark
navy on light backgrounds, WCAG AA contrast. Typography: rounded friendly
sans-serif for headings (like Nunito), clean sans for body. Generous whitespace,
max content width ~1200px. All UI text in Polish.
```

---

## Prompt 1 — Strona główna

```
Design a desktop landing page for "Gwiazdeczka", a network of 4 private
kindergartens & nurseries in eastern Poland, operating since 2016.

[wklej blok STYL]

PAGE STRUCTURE, top to bottom:
1. Header: logo "Gwiazdeczka" with a small star icon on the left; nav links
   "O nas", "Oferta", "Placówki", "Rekrutacja", "Kontakt"; prominent amber
   CTA button "Zapisz dziecko".
2. Hero: large warm photo placeholder (happy kids in a bright classroom),
   heading "Przedszkole i żłobek, w którym Twoje dziecko rozbłyśnie",
   subheading "Prywatne przedszkola i żłobki w Kraśniku, Janowie Lubelskim
   i Wierzbicy. Od 2016 roku.", two buttons: "Zapisz dziecko" (primary amber)
   and "Nasze placówki" (secondary outline).
3. Trust bar: 4 short stats in one row: "Od 2016 roku", "4 placówki",
   "500+ wychowanków", "30+ opiekunów".
4. Section "Znajdź Gwiazdeczkę blisko siebie": 4 location cards in a 2x2 grid,
   each with photo placeholder, city name ("Kraśnik", "Kraśnik Fabryczny",
   "Janów Lubelski", "Wierzbica"), a small teal badge "Przedszkole + Żłobek",
   address line, phone, link "Zobacz placówkę →".
5. Section with two large side-by-side offer cards: "Żłobek (1–3 lata)" and
   "Przedszkole (2,5–6 lat)", each with an illustration placeholder, one
   sentence description and a link.
6. Section "Dlaczego Gwiazdeczka": 4 feature tiles with icons — "Małe grupy",
   "Doświadczona kadra", "Domowa atmosfera", "Zajęcia dodatkowe".
7. Testimonials: 2 parent quote cards with name and location.
8. Full-width CTA band on navy background: "Chcesz zapisać dziecko lub zobaczyć
   placówkę?" with amber button "Skontaktuj się z nami" and a phone number.
9. Footer (navy): logo, one-liner, 4 columns with the locations (address+phone),
   quick links, "Polityka prywatności".
```

## Prompt 2 — Podstrona placówki (szablon)

```
Design a desktop location detail page for one branch of the "Gwiazdeczka"
kindergarten network: the branch in Kraśnik. Same site as the landing page.

[wklej blok STYL]

Header and footer identical to the landing page.

PAGE STRUCTURE, top to bottom:
1. Compact hero: breadcrumb "Strona główna / Placówki / Kraśnik", heading
   "Gwiazdeczka Kraśnik — przedszkole i żłobek", teal badge
   "Przedszkole + Żłobek", and a wide photo placeholder of the building.
2. Quick info bar with icons: "Wiek: 1–6 lat", "Godziny: 6:30–17:00",
   "ul. Przykładowa 12, Kraśnik", "tel. 600 000 000" — phone as a
   click-to-call amber button.
3. Section "O naszej placówce": two paragraphs of text next to a photo
   placeholder.
4. Photo gallery: grid of 6 photo placeholders.
5. Section "Oferta w tej placówce": two cards linking to "Przedszkole"
   and "Żłobek" offer pages.
6. Section "Jak do nas trafić": embedded map placeholder with a pin,
   address and a short directions note.
7. Same full-width navy CTA band as the landing page, with this branch's
   phone number.
```

## Prompt 3 — Strona oferty (strona treściowa)

```
Design a desktop content page "Przedszkole" (kindergarten offer) for the
"Gwiazdeczka" website. Same site as the landing page. This layout is the
template for all text-heavy pages.

[wklej blok STYL]

Header and footer identical to the landing page.

PAGE STRUCTURE, top to bottom:
1. Compact hero: breadcrumb "Strona główna / Oferta / Przedszkole",
   heading "Przedszkole Gwiazdeczka", short intro sentence "Dla dzieci
   w wieku 2,5–6 lat. Otwarte 6:30–17:00."
2. Section "Co oferujemy": grid of 6 icon tiles: "Podstawa programowa",
   "Język angielski", "Rytmika", "Zajęcia plastyczne", "Gimnastyka",
   "Opieka logopedy".
3. Section "Plan dnia": vertical timeline with hours 6:30–17:00 and short
   activity labels ("Śniadanie", "Zajęcia edukacyjne", "Spacer", "Obiad",
   "Odpoczynek", "Zabawa swobodna", "Odbiór dzieci").
4. Section "Cennik": simple pricing card — "Czesne 850 zł/mies.",
   "Wpisowe 200 zł", "Wyżywienie 15 zł/dzień", note "Zniżka 10% na
   rodzeństwo".
5. FAQ accordion with 4 questions, first one expanded: "Jak wygląda
   adaptacja dziecka?".
6. Same full-width navy CTA band as the landing page.
```

---

## Pozostałe ekrany

Prompty 1–3 wystarczą do zatwierdzenia stylu. Poniższe generuj **dopiero po
zatwierdzeniu** pierwszych trzech (i po ewentualnej aktualizacji bloku STYL) —
inaczej poprawki stylu trzeba będzie nanosić na 9 ekranów zamiast 3.

## Prompt 4 — O nas

```
Design a desktop "About us" page for the "Gwiazdeczka" kindergarten website.
Same site as the landing page.

[wklej blok STYL]

Header and footer identical to the landing page.

PAGE STRUCTURE, top to bottom:
1. Compact hero: breadcrumb "Strona główna / O nas", heading "Poznaj
   Gwiazdeczkę", short intro sentence.
2. Section "Nasza historia": two paragraphs of text next to a photo
   placeholder, plus a horizontal timeline with 4 milestones:
   "2016 — pierwsza placówka w Kraśniku", "2018 — Kraśnik Fabryczny",
   "2020 — Janów Lubelski", "2022 — Wierzbica".
3. Section "Nasze wartości": 4 tiles with icons — "Bezpieczeństwo",
   "Indywidualne podejście", "Rozwój przez zabawę", "Partnerstwo z rodzicami".
4. Section "Nasza kadra": one paragraph about the team next to a group photo
   placeholder.
5. Section "Nasze placówki": compact row of 4 small location cards
   (city name + link "Zobacz →").
6. Same full-width navy CTA band as the landing page.
```

## Prompt 5 — Oferta: Żłobek

```
Design a desktop content page "Żłobek" (nursery offer) for the "Gwiazdeczka"
website. Same layout template as the "Przedszkole" offer page — identical
section rhythm, different content.

[wklej blok STYL]

Header and footer identical to the landing page.

PAGE STRUCTURE, top to bottom:
1. Compact hero: breadcrumb "Strona główna / Oferta / Żłobek", heading
   "Żłobek Gwiazdeczka", intro "Dla maluszków od 1 do 3 lat. Otwarte
   6:30–17:00."
2. Section "Co oferujemy": grid of 6 icon tiles: "Małe grupy", "Zajęcia
   sensoryczne", "Muzyka i czytanie", "Spacery", "Wyżywienie dla maluchów",
   "Raport dnia dla rodziców".
3. Section "Adaptacja krok po kroku": horizontal 4-step process:
   "1. Wizyta z rodzicem", "2. Krótkie pobyty", "3. Pierwsze dni",
   "4. Pełny dzień".
4. Section "Plan dnia": vertical timeline 6:30–17:00 with labels
   ("Powitanie", "Śniadanie", "Zabawy sensoryczne", "Spacer", "Obiad",
   "Drzemka", "Podwieczorek", "Odbiór dzieci").
5. Section "Cennik": pricing card "Czesne 900 zł/mies.", "Wyżywienie
   14 zł/dzień" plus a highlighted info box "Dofinansowanie — sprawdź,
   ile możesz otrzymać" with a short note.
6. FAQ accordion with 4 questions, first expanded: "Co gdy dziecko płacze
   przy rozstaniu?".
7. Same full-width navy CTA band as the landing page.
```

## Prompt 6 — Placówki (lista)

```
Design a desktop "Our locations" page for the "Gwiazdeczka" kindergarten
website. Same site as the landing page.

[wklej blok STYL]

Header and footer identical to the landing page.

PAGE STRUCTURE, top to bottom:
1. Compact hero: breadcrumb "Strona główna / Placówki", heading "Nasze
   placówki", intro "4 placówki blisko siebie — znajdź Gwiazdeczkę
   najbliżej Ciebie."
2. Wide map placeholder with 4 pins.
3. 4 large horizontal location cards stacked vertically, each with: photo
   placeholder on the left; on the right city name ("Gwiazdeczka Kraśnik",
   "Gwiazdeczka Kraśnik Fabryczny", "Gwiazdeczka Janów Lubelski",
   "Gwiazdeczka Wierzbica"), teal badge "Przedszkole + Żłobek", address
   line, opening hours "6:30–17:00", phone as amber click-to-call button,
   link "Zobacz placówkę →".
4. Same full-width navy CTA band as the landing page.
```

## Prompt 7 — Rekrutacja (formularz)

```
Design a desktop "Enrollment" page for the "Gwiazdeczka" kindergarten
website — the main conversion page. Same site as the landing page.

[wklej blok STYL]

Header and footer identical to the landing page.

PAGE STRUCTURE, top to bottom:
1. Compact hero: breadcrumb "Strona główna / Rekrutacja", heading "Zapisz
   dziecko do Gwiazdeczki", intro "Rekrutacja trwa cały rok — zgłoś się,
   a oddzwonimy."
2. Horizontal 4-step process: "1. Wyślij formularz lub zadzwoń",
   "2. Umów wizytę w placówce", "3. Podpisz umowę", "4. Adaptacja
   i pierwszy dzień".
3. Two-column layout:
   LEFT: enrollment form in a card — fields: "Imię i nazwisko rodzica*",
   "Telefon*", "E-mail", select "Wybierz placówkę", radio buttons
   "Przedszkole / Żłobek", "Wiek dziecka", textarea "Wiadomość",
   checkbox "Wyrażam zgodę na przetwarzanie danych osobowych...",
   amber submit button "Wyślij zgłoszenie".
   RIGHT: sidebar with "Wolisz porozmawiać?" — 4 locations with phone
   numbers as click-to-call rows, and a small FAQ teaser box.
4. FAQ accordion with 4 questions: "Czy jest wpisowe?", "Czy jest zniżka
   na rodzeństwo?", "Czy mogę zobaczyć placówkę przed zapisem?", "Jakie
   dokumenty są potrzebne?".
5. Same full-width navy CTA band as the landing page.
```

## Prompt 8 — Kontakt

```
Design a desktop "Contact" page for the "Gwiazdeczka" kindergarten website.
Same site as the landing page.

[wklej blok STYL]

Header and footer identical to the landing page.

PAGE STRUCTURE, top to bottom:
1. Compact hero: breadcrumb "Strona główna / Kontakt", heading "Kontakt",
   intro "Zadzwoń lub napisz — jesteśmy do dyspozycji od 6:30 do 17:00."
2. 4 contact cards in a 2x2 grid, one per location: city name, address,
   phone (click-to-call amber button), e-mail, opening hours, small map
   thumbnail placeholder, link "Zobacz placówkę →".
3. Two-column section:
   LEFT: simple contact form in a card — "Imię i nazwisko", "E-mail lub
   telefon", select "Placówka (opcjonalnie)", textarea "Wiadomość",
   RODO consent checkbox, amber button "Wyślij wiadomość".
   RIGHT: company info box ("Dane firmy": nazwa, NIP, adres siedziby)
   and social media links (Facebook icon).
4. Same full-width navy CTA band as the landing page.
```

## Prompt 9 — Galeria

```
Design a desktop "Gallery" page for the "Gwiazdeczka" kindergarten website.
Same site as the landing page.

[wklej blok STYL]

Header and footer identical to the landing page.

PAGE STRUCTURE, top to bottom:
1. Compact hero: breadcrumb "Strona główna / Galeria", heading "Galeria",
   intro "Zobacz nasze sale, place zabaw i codzienne życie Gwiazdeczki."
2. Filter tabs (pill-style): "Wszystkie" (active), "Kraśnik", "Kraśnik
   Fabryczny", "Janów Lubelski", "Wierzbica".
3. Masonry-style photo grid with 12 photo placeholders of varying heights,
   rounded corners.
4. Centered secondary button "Pokaż więcej".
5. Same full-width navy CTA band as the landing page.
```

## Prompt 10 — Pliki do pobrania

```
Design a desktop "Downloads / documents" page for the "Gwiazdeczka"
kindergarten website — a single place where parents find and download
forms, regulations and consent documents. Same site as the landing page.

[wklej blok STYL]

Header and footer identical to the landing page.

PAGE STRUCTURE, top to bottom:
1. Compact hero: breadcrumb "Strona główna / Pliki do pobrania", heading
   "Pliki do pobrania", intro "Pobierz, wydrukuj i przynieś do placówki
   albo odeślij mailem.", plus a small helper line with a phone number:
   "Nie możesz czegoś otworzyć? Zadzwoń: 600 000 000".
2. Section "Najczęściej pobierane": 3 highlighted cards in one row, each
   with a large PDF file icon, document name, one-sentence description and
   an amber button "Pobierz PDF" — "Karta zgłoszenia dziecka",
   "Regulamin przedszkola", "Upoważnienie do odbioru dziecka".
3. Section "Wszystkie dokumenty": vertically stacked groups, each group a
   card with a heading and a list of file rows. Groups: "Rekrutacja
   i zapisy", "Regulaminy", "Zgody i oświadczenia", "Wyżywienie", "Opłaty",
   "RODO" (2–5 rows each).
   Each file row (this is the key repeating element, design it carefully):
   small colored PDF/DOC icon on the left; document name in bold; one line
   of grey description underneath; on the right a small grey metadata line
   "PDF · 240 kB · aktualizacja: 03.2026" and an amber outline button
   "Pobierz". Rows separated by thin dividers, hover state highlights the
   whole row.
4. Optional filter row above the groups (pill-style tabs): "Wszystkie"
   (active), "Kraśnik", "Kraśnik Fabryczny", "Janów Lubelski", "Wierzbica"
   — for documents that differ between locations.
5. Full-width navy CTA band: "Nie wiesz, który dokument wypełnić?" with a
   phone number and amber button "Zadzwoń do nas".
```

---

## Po wygenerowaniu

- Iteruj w Stitch krótkimi poleceniami („make the hero taller", „change accent
  color to coral") — zmiany globalne (kolor, font) potem przepisz do bloku STYL,
  żeby kolejne ekrany były spójne.
- Zrzuty i decyzje → `docs/makiety/` (patrz README tam).
- Uwaga: liczby (500+ wychowanków, ceny, adresy, telefony) w promptach są
  **przykładowe, tylko do makiet** — prawdziwe dane wg `docs/*.xlsx`.
