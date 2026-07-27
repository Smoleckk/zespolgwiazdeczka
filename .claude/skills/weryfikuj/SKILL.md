---
name: weryfikuj
description: Weryfikuje zbudowane strony Gwiazdeczki względem specyfikacji, makiet i wymogów SEO/jakości; uruchamia lint i build. Zapisuje raport do pliku w docs/audyty/ do późniejszej analizy (poprawki wprowadza skill `napraw-audyt`). Użyj po wygenerowaniu podstrony albo przed commitem/wdrożeniem. Argument - nazwa strony (np. rekrutacja) albo bez argumentu = cały serwis.
---

# Weryfikacja strony / serwisu

Sprawdzasz aplikację `przedszkole-gwiazdeczka-fe/` względem dokumentacji.
Argument: nazwa strony (np. `rekrutacja`, `strona-glowna`) — bez argumentu
sprawdź wszystkie istniejące strony w `app/`.

**To jest przegląd — raportujesz, nie naprawiasz.** Poprawki wprowadzasz dopiero,
gdy użytkownik je zaakceptuje (chyba że wprost prosił „sprawdź i napraw").

## Procedura

1. **Treści, lint, build:** `npm run tresci` (regeneruje `data/tresci.generated.json`
   z Excela), `npm run lint`, `npm run sprawdz-podzial` (raport statusów faktów)
   oraz `npm run build` w `przedszkole-gwiazdeczka-fe/`. Twarda bramka
   wdrożeniowa: `npm run tresci -- --sprawdz` (kod 1, dopóki jakiś fakt nie jest
   `GOTOWE`). Błędy raportuj z treścią komunikatu.
2. **Zgodność ze specem:** porównaj stronę z `docs/strony/<nazwa>.md` —
   obecność i kolejność sekcji, poprawne linki CTA, meta title/description
   zgodne ze specem.
3. **Zgodność z makietą:** porównaj z `docs/makiety/<katalog>/screen.png`
   (mapowanie nazw stron na katalogi — patrz skill `nowa-podstrona`):
   układ sekcji, kolory tokenów (nie wartości ad hoc), naprzemienne tła
   biały/krem, zaokrąglenia zdjęć i kart.
4. **Checklist SEO/jakości** (wg `docs/03-seo.md`):
   - dokładnie jeden `<h1>`, logiczna hierarchia h2/h3;
   - `export const metadata` bez sufiksu w title (szablon jest w root layout);
   - obrazy przez `next/image` z polskim `alt`;
   - brak zbędnego `"use client"` (strona ma być statyczna);
   - klikalne `tel:` / `mailto:`; polskie sługi bez diakrytyków;
   - strona jest w `app/sitemap.ts` i (jeśli spec wymaga) w nawigacji/stopce;
   - JSON-LD tam, gdzie wymaga go spec lub `03-seo.md`;
   - **żadnego tekstu na sztywno w JSX** — cała treść z `@/data/tresci`
     (generowana z Excela `docs/tresci-aplikacji.xlsx`). Zweryfikuj audytem: brak
     polskiego literału w `aria-label`/`alt`/`title`/`placeholder` oraz brak
     węzłów tekstowych JSX z polskim tekstem w `app/`+`components/`. `data/dane.ts`
     i `data/tresci.ts` to cienkie warstwy czytające JSON — nie zawierają
     literałów tekstu ani `mock(`;
   - brak wymyślonych danych podanych za prawdziwe — sprawdź statusy faktów
     (`data/tresci.status.json` lub `npm run sprawdz-podzial`). To jest
     **blokada wdrożenia**: dopóki którykolwiek fakt ma status
     `PRZYKŁADOWE (do potwierdzenia)` albo `DO UZUPEŁNIENIA`, strona nie jest
     gotowa do publikacji, nawet jeśli build przechodzi
     (`npm run tresci -- --sprawdz` zwraca wtedy kod 1).
5. **Polszczyzna:** teksty per „Ty" (nie „Państwo"), poprawne polskie znaki
   (jeśli krzaczki — sprawdź `subsets: ["latin-ext"]` w next/font).
6. **Raport — zapis do pliku** (nie tylko na czacie): `docs/audyty/YYYY-MM-DD-<zakres>.md`
   (data bieżąca, `<zakres>` = nazwa strony albo `caly-serwis` gdy bez argumentu;
   jeśli plik na dziś już istnieje, nadpisz go). Katalog `docs/audyty/` utwórz,
   jeśli nie istnieje. Struktura pliku — trzymaj się dokładnie tego formatu
   (checkboxy `- [ ]`, żeby `napraw-audyt` mógł je maszynowo odczytać i odznaczyć):

   ```markdown
   # Audyt: <zakres> — <YYYY-MM-DD>

   ## 🔴 Błędy
   - [ ] <opis ustalenia — plik/lokalizacja, jeśli dotyczy konkretnego miejsca w kodzie>

   ## 🟡 Odstępstwa od makiety
   - [ ] <opis>

   ## ⚪ Fakty nie-GOTOWE
   - [ ] <fakt> — status: PRZYKŁADOWE (do potwierdzenia) / DO UZUPEŁNIENIA

   ## Werdykt
   - Gotowe do commita (roboczego): TAK/NIE
   - Gotowe do wdrożenia: TAK/NIE
   ```

   Sekcję pomiń (albo wpisz „Brak ustaleń”), jeśli jest pusta — nie zostawiaj
   checkboxów bez treści. 🔴 = błędy (build/lint/SEO/niezgodność ze specem),
   🟡 = odstępstwa od makiety, ⚪ = fakty `PRZYKŁADOWE`/`DO UZUPEŁNIENIA`
   czekające na dane od dyrekcji (OK do podglądu/commitu roboczego, blokują
   tylko wdrożenie). Po zapisie pliku streść werdykt na czacie w 2-3 zdaniach
   i podaj ścieżkę do pliku — poprawki z niego wprowadza skill `napraw-audyt`.
