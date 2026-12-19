# Gwiazdeczka — strona sieci przedszkoli i żłobków

Strona internetowa dla sieci 4 prywatnych przedszkoli/żłobków „Gwiazdeczka"
(Kraśnik, Kraśnik Fabryczny, Janów Lubelski, Wierzbica; od 2016 r.). Język: polski.

## Stan projektu

**Faza 3 — budowa.** Dokumentacja i makiety zatwierdzone 2026-07-19
(`docs/makiety/ZATWIERDZONE.md`). Kod aplikacji: `przedszkole-gwiazdeczka-fe/`
(Next.js 16 + TS + Tailwind 4) — **przed pisaniem kodu przeczytaj tamtejszy
`AGENTS.md`** (zmiany łamiące w tej wersji Next.js). Postęp faz: `plan/1-co-dalej.md`.

## Skille projektu (workflow budowy)

Pełna instrukcja pracy (kolejność, rytm, komendy terminalowe): `docs/07-jak-pracowac.md`.

- `/fundament` — tokeny designu, layout globalny, `data/dane.ts` + `data/tresci.ts` (raz, na start)
- `/nowa-podstrona <nazwa>` — generuje podstronę ze speca + makiety
- `/weryfikuj [nazwa]` — audyt strony/serwisu względem speców, makiet i SEO; zapisuje raport do `docs/audyty/`
- `/napraw-audyt [plik]` — naprawia w kodzie ustalenia z raportu `/weryfikuj`; resztę zostawia oznaczoną jako czekającą na decyzję
- `/formularz` — formularz kontaktowy/zapisu (Resend + antyspam + RODO)
- `/uzupelnij-dane` — zamienia odpowiedzi administracji z Excela na teksty strony i ustawia status GOTOWE
- `/kampania [placówka]` — etapowy plan kampanii reklamowej (Meta Ads, Google Ads,
  SEO lokalne, checklista Profilu Firmy w Google, kanały bezpłatne) z budżetami,
  bramkami między etapami i właścicielami zadań; zapisuje do `plan/`

## Źródła prawdy

- `docs/02-architektura-strony.md` — sitemap, nawigacja, ścieżki użytkownika
- `docs/strony/*.md` — zatwierdzone specyfikacje podstron (sekcje, SEO meta);
  zmiany w zakresie stron najpierw w specach, potem w kodzie
- `docs/03-seo.md` — wymagania SEO (obowiązkowe przy każdej stronie)
- `docs/04-design-brief.md` — styl, kolory, typografia, lista komponentów
- **Wszystkie teksty serwisu żyją w Excelu**
  `docs/tresci-aplikacji.xlsx` (główny `docs/`) — jedyne źródło prawdy
  dla treści (pełny opis pipeline'u: `przedszkole-gwiazdeczka-fe/docs/pipeline-tresci.md`).
  Fakty, których nie znamy (adresy, ceny, telefony), wypełniamy przykładowymi
  wartościami i oznaczamy w kolumnie **Status** = `PRZYKŁADOWE (do potwierdzenia)`,
  żeby strona wyglądała docelowo już podczas developmentu. Przed wdrożeniem każdy
  fakt musi mieć status `GOTOWE` (`/uzupelnij-dane` uzupełnia, `/weryfikuj` blokuje
  release, dopóki są niepotwierdzone). Status `DO UZUPEŁNIENIA` (widoczny na
  stronie placeholder `[DO UZUPEŁNIENIA]`) zostaje tam, gdzie nie ma sensownej
  wartości przykładowej (np. dane administratora RODO).

## Konwencje (obowiązują od fazy budowy)

- Stack: Next.js App Router + TypeScript + Tailwind CSS; hosting Vercel
- Wszystkie strony statyczne (SSG); `"use client"` tylko w małych komponentach interaktywnych
- **Cała treść serwisu (fakty + copy + SEO + interfejs) jest generowana z Excela**
  `docs/tresci-aplikacji.xlsx` — komponenty i strony NIGDY nie hardkodują tekstu
  w JSX. Pełny opis: `docs/pipeline-tresci.md`.
  - **Źródło:** trzy pliki w głównym `docs/` o tym samym układzie: teksty
    (`tresci-aplikacji`), zdjęcia (`zdjecia-do-zebrania`) i dokumenty
    (`pliki-do-zebrania`). W tekstach zakładka = strona serwisu (każda placówka osobno),
    plus `START` (instrukcja, postęp) i `Techniczne` (interfejs, SEO, komunikaty).
    Strona czyta kolumnę `Tekst na stronie`; administracja wypełnia wyłącznie
    `Odpowiedź administracji`. Odpowiedź „OK" = tekst potwierdzony (jak `GOTOWE`).
  - **Generacja:** `npm run tresci` (`scripts/zbuduj-tresci.mjs`) →
    `data/tresci.generated.json` (to czyta aplikacja). Odpala się też
    automatycznie w `prebuild`, więc build zawsze bierze teksty z Excela.
  - `data/dane.ts` (fakty) i `data/tresci.ts` (copy + kompozycja stron) to
    **cienkie warstwy**: czytają JSON, trzymają wyłącznie strukturę, typy,
    funkcje i wstrzykiwanie faktów referencją. **Zero literałów tekstu, zero `mock(`.**
  - W kodzie importujesz wszystko z jednego miejsca: `@/data/tresci`
    (re-eksportuje `dane.ts`). Grupy: `ui` (interfejs), `seo` (meta), plus obiekty per strona.
  - **Aby zmienić dowolny tekst:** edytuj Excel → `npm run tresci`. Zmiana
    UKŁADU strony (nie treści) → `data/tresci.ts` (struktura) lub `page.tsx`.
- Podstrony placówek z dynamicznego routingu — nigdy 4 osobne skopiowane strony
- Nowe podstrony generuj skillem `nowa-podstrona` (czyta spec + odwzorowuje istniejące strony)
- URL: polskie sługi bez znaków diakrytycznych (`/placowki/janow-lubelski`)
- Teksty widoczne dla użytkownika: poprawna polszczyzna, forma „Państwo" → nie,
  piszemy bezpośrednio per „Ty" do rodzica
