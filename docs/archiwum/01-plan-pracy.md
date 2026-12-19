# Plan pracy

Podział projektu na fazy. Każda faza kończy się konkretnym, zatwierdzalnym efektem —
nie przechodzimy dalej, dopóki poprzednia nie jest zaakceptowana.

## Faza 0 — Dokumentacja ✅ (zakończona 2026-07-19)

**Efekt:** komplet specyfikacji w `docs/`, zatwierdzony zakres MVP.

- [x] Ustalenie zakresu MVP (bez aktualności, z formularzem kontaktowym/zapisu)
- [x] Mapa strony i specyfikacje podstron (`docs/strony/`)
- [x] Brief designerski pod Figmę
- [x] Strategia SEO
- [x] Przegląd i akceptacja dokumentacji

## Faza 1 — Zbieranie materiałów

**Efekt:** uzupełnione wszystkie `[DO UZUPEŁNIENIA]` w specyfikacjach.

- [ ] Dane placówek: dokładne adresy, telefony, e-maile, godziny otwarcia
- [ ] Logo i kolorystyka (lub decyzja: projektujemy od zera)
- [ ] Zdjęcia placówek (+ zgody na wizerunek dzieci, jeśli mają być na stronie)
- [ ] Cennik, oferta, plan dnia, informacje o kadrze
- [ ] Teksty: historia, misja (albo szkice — dopracujemy przy pisaniu treści)

Szczegółowa lista: `05-materialy-checklist.md`. Tę fazę można prowadzić równolegle
z fazą 2 — makiety mogą powstawać na placeholderach.

## Faza 2 — Makiety (Stitch → ew. Figma) ✅ (zakończona 2026-07-19)

**Efekt:** zatwierdzone makiety kluczowych widoków + wypełnione `makiety/ZATWIERDZONE.md`.

Powstały makiety **wszystkich 9 widoków** (nie tylko 3 planowanych) — każdy
katalog w `makiety/` zawiera `code.html` + `screen.png`:

- [x] **Strona główna** (`gwiazdeczka_landing_page/`) — definiuje styl całości
- [x] **Podstrona placówki** (`gwiazdeczka_kra_nik_plac_wka/` — szablon dla 4 lokalizacji)
- [x] **Strony treściowe** (oferty, o nas, rekrutacja, galeria, kontakt, lista placówek)
- [x] Zatwierdzenie: zrzuty w `makiety/`, finalne kolory/fonty w `makiety/ZATWIERDZONE.md`

Wejście: `04-design-brief.md` + `06-stitch-prompty.md` + specyfikacje z `docs/strony/`.

## Faza 3 — Budowa (Next.js) ⬅️ FAZA BIEŻĄCA

**Efekt:** działająca strona na środowisku testowym.

- [x] Setup projektu: Next.js (App Router) + TypeScript + Tailwind CSS
      → `przedszkole-gwiazdeczka-fe/` (Next 16.2.10, Tailwind 4)
- [ ] Layout globalny: nagłówek z nawigacją, stopka, tokeny z design systemu
- [ ] Strona główna (z makiety)
- [ ] Podstrony placówek — jeden szablon + dane 4 placówek (dynamiczny routing)
- [ ] Pozostałe podstrony — generowane skillem `nowa-podstrona` na bazie
      specyfikacji i już istniejących stron (bez makiet)
- [ ] Formularz kontaktowy/zapisu (wysyłka e-mail, np. Resend + ochrona antyspamowa)
- [ ] Polityka prywatności + informacja RODO (formularz zbiera dane osobowe)

## Faza 4 — SEO i wdrożenie

**Efekt:** strona publiczna, zaindeksowana, z profilami Google.

- [ ] Meta tagi, Open Graph, dane strukturalne (schema.org `Preschool`) — wg `03-seo.md`
- [ ] `sitemap.xml`, `robots.txt`, canonical
- [ ] Audyt Lighthouse (wydajność, dostępność, SEO — cel: 90+)
- [ ] Domena + hosting (rekomendacja: Vercel; domena np. `gwiazdeczka.edu.pl` — do sprawdzenia dostępność)
- [ ] Google Search Console + zgłoszenie sitemap
- [ ] **Google Business Profile dla każdej z 4 placówek** (kluczowe dla SEO lokalnego!)
      z linkiem do odpowiedniej podstrony placówki

## Faza 5 — Po wdrożeniu (przyszłość, poza MVP)

- Sekcja Aktualności (headless CMS lub markdown)
- Galerie zdjęć per placówka
- Panel rodzica: zgłaszanie nieobecności, ogłoszenia — jako osobna aplikacja,
  ale współdzieląca domenę (np. `panel.gwiazdeczka.pl`) i design system

## Decyzje podjęte

| Temat | Decyzja |
|---|---|
| Struktura placówek | Osobna podstrona dla każdej z 4 placówek (SEO lokalne) |
| Aktualności | Poza MVP |
| Formularze | Formularz kontaktowy + zgłoszenie zainteresowania zapisem |
| Stack | Next.js App Router + TypeScript + Tailwind, hosting Vercel |
| Treści | Statyczne w repo (bez CMS w MVP) |
