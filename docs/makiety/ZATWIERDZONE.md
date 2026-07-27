# Zatwierdzony design — źródło prawdy

> Do tego pliku odwołuje się generowanie kodu (tokeny Tailwind, komponenty).

**Status:** ✅ zatwierdzone
**Link do projektu Stitch/Figma:** `[DO UZUPEŁNIENIA — wklej link do projektu Stitch]`
(eksporty lokalne: katalogi w `docs/makiety/`, każdy z `code.html` + `screen.png`)
**Data zatwierdzenia:** 2026-07-19

Pełny design system ze Stitcha (wszystkie tokeny, zasady layoutu, cienie, kształty):
`celestial_nursery/DESIGN.md`. Poniżej wyciąg obowiązujący przy budowie.

## Kolory (finalne)

| Token | Hex | Zastosowanie |
|---|---|---|
| `primary` | `#F5A623` | przyciski CTA (tekst na nich: granat), gwiazdki, akcenty |
| `primary-dark` | `#835500` | hover/aktywny stan CTA, drobne akcenty na kremowym tle |
| `secondary` | `#1F3A5F` | nagłówki, tekst na przyciskach primary, stopka, pasek CTA |
| `accent` | `#2EC4B6` | badge/chipsy (biały tekst), ikony, obramowania kart |
| `bg-soft` | `#FFF9EF` | naprzemienne kremowe tła sekcji (przeplatane z białym) |
| `surface` | `#FFFFFF` | tła kart, inputów, sekcji „białych" |
| `text` | `#1E1B14` | tekst podstawowy (ciepła czerń) |
| `text-muted` | `#524534` | tekst drugorzędny, opisy |

## Typografia (finalna)

| Rola | Font | Uwagi |
|---|---|---|
| Nagłówki | **Nunito Sans** | wagi 700/800, lekko ujemny letter-spacing (−0.02em na display) |
| Tekst | **Plus Jakarta Sans** | wagi 400/600, generous line-height (28px przy 18px) |

Skala (desktop): display 48/56 · h2 32/40 (mobile 28/36) · h3 24/32 ·
body-lg 18/28 · body 16/24 · label 14/20 (letter-spacing 0.05em).
Ładowanie przez `next/font/google` (nie przez `<link>` jak w makietach).

## Layout i kształty

- Kontener treści: **max 1200 px**, gutter 24 px (mobile: 16 px marginesy)
- Odstępy sekcji: 80 px pionowego paddingu; sekcje przeplatane biały/krem,
  rozdzielane subtelnymi falami SVG („Soft Wave", niska amplituda)
- Zaokrąglenia: inputy 8 px · karty/przyciski 16 px · hero/duże bloki 24 px;
  **zdjęcia nigdy z ostrymi rogami** (min. 16 px)
- Cienie: bardzo miękkie, z odcieniem granatu (`y:4 blur:20 opacity:0.05`);
  hover = lekkie uniesienie karty
- Gwiazdka (5-ramienna, zaokrąglona, kolor primary) jako bullet list i akcent kart

## Zatwierdzone widoki

| Widok | Katalog w `makiety/` | Zatwierdzono |
|---|---|---|
| Strona główna | `gwiazdeczka_landing_page/` | ✅ |
| Podstrona placówki (szablon) | `gwiazdeczka_kra_nik_plac_wka/` | ✅ |
| Lista placówek | `nasze_plac_wki_gwiazdeczka/` | ✅ |
| Oferta — przedszkole | `oferta_przedszkola_gwiazdeczka/` | ✅ |
| Oferta — żłobek | `oferta_obka_gwiazdeczka/` | ✅ |
| O nas | `o_nas_gwiazdeczka/` | ✅ |
| Rekrutacja | `rekrutacja_gwiazdeczka/` | ✅ |
| Galeria | `galeria_gwiazdeczka/` | ✅ |
| Kontakt | `kontakt_gwiazdeczka/` | ✅ |
| Logo | `gwiazdeczka_logo/screen.png` | ✅ |

Każdy katalog zawiera `screen.png` (wygląd) i `code.html` (struktura sekcji —
traktować jako referencję, nie kopiować 1:1; kod piszemy wg konwencji projektu).

## Decyzje i odstępstwa od briefu

- **Fonty inne niż w briefie:** brief zakładał Nunito + Nunito Sans; obowiązuje
  para z makiet — Nunito Sans (nagłówki) + Plus Jakarta Sans (tekst).
- **Tło kremowe:** `#FFF9EF` z makiet zamiast `#FFF8EC` z briefu.
- **Nazewnictwo tokenów Stitch:** w `DESIGN.md` Stitch nazywa `primary` kolor
  `#835500` (Material), ale w makietach CTA używają `#F5A623` — w kodzie
  obowiązuje tabela powyżej (`primary` = `#F5A623`, `primary-dark` = `#835500`).
- **Zakres makiet:** powstały makiety wszystkich 9 widoków (nie tylko 3
  planowanych) — każda podstrona ma swój wzorzec w `makiety/`.
- Ikony w makietach: Material Symbols Outlined — w kodzie zastąpić inline SVG
  lub biblioteką ikon (bez ładowania fontu ikon z Google).
