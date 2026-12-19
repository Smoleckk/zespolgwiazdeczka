# Architektura strony — mapa i przegląd podstron

Jedna wspólna strona dla całej sieci Gwiazdeczka z wyróżnionymi placówkami.
Szczegółowa specyfikacja każdej podstrony: katalog `docs/strony/`.

## Mapa strony (sitemap)

```
/                               Strona główna
/o-nas                          O nas (historia od 2016, misja, wartości)
/oferta/przedszkole             Oferta przedszkola
/oferta/zlobek                  Oferta żłobka
/placowki                       Nasze placówki (lista 4 lokalizacji)
/placowki/krasnik               Placówka Kraśnik
/placowki/krasnik-fabryczny     Placówka Kraśnik Fabryczny
/placowki/janow-lubelski        Placówka Janów Lubelski
/placowki/wierzbica             Placówka Wierzbica
/rekrutacja                     Rekrutacja i zapisy (+ formularz zgłoszeniowy)
/galeria                        Galeria (opcjonalnie w MVP — zależnie od zdjęć)
/kontakt                        Kontakt (wszystkie placówki + formularz)
/faq                            Pytania i odpowiedzi (zbiorczo, wszystkie sekcje FAQ)
/pliki                          Pliki do pobrania (zgłoszenia, regulaminy, zgody)
/polityka-prywatnosci           Polityka prywatności / RODO
```

## Nawigacja główna (nagłówek)

`O nas` · `Oferta ▾ (Przedszkole / Żłobek)` · `Placówki ▾ (4 lokalizacje)` ·
`Rekrutacja` · `Galeria` · `Dla rodziców ▾ (Pytania i odpowiedzi / Pliki do pobrania)` ·
`Kontakt`

Grupa `Dla rodziców` jest adresowana przede wszystkim do rodziców, których
dzieci już chodzą do placówki (dokumenty i sprawy bieżące) — w odróżnieniu od
reszty menu, która prowadzi rodzica rozważającego zapis. Wyjątkiem jest
`Pytania i odpowiedzi`: obsługuje obie grupy, ale to jedyne miejsce w menu,
w którym rodzic intuicyjnie szuka odpowiedzi na konkretne pytanie.

Do tego w nagłówku: logo (link do `/`) i wyróżniony przycisk CTA **„Zapisz dziecko"**
→ `/rekrutacja`. Na mobile menu hamburgerowe.

## Stopka (wspólna dla wszystkich stron)

- Logo + jedno zdanie o sieci („Prywatne przedszkola i żłobki na Lubelszczyźnie od 2016 r.")
- 4 kolumny placówek: nazwa miasta, adres, telefon (klikalne `tel:`)
- Szybkie linki: Oferta, Rekrutacja, Pytania i odpowiedzi, Pliki do pobrania,
  Kontakt, Polityka prywatności
- Link do social media `[DO UZUPEŁNIENIA — czy placówka ma Facebooka?]`

## Przegląd podstron

| Strona | Cel | Priorytet | Spec |
|---|---|---|---|
| Strona główna | Pierwsze wrażenie, kierowanie do placówek i rekrutacji | MVP | `strony/strona-glowna.md` |
| O nas | Zaufanie: historia, misja, doświadczenie od 2016 | MVP | `strony/o-nas.md` |
| Oferta: Przedszkole | Co dostaje dziecko 2,5–6 lat, plan dnia, zajęcia | MVP | `strony/oferta-przedszkole.md` |
| Oferta: Żłobek | Opieka dla najmłodszych, adaptacja | MVP | `strony/oferta-zlobek.md` |
| Placówki (lista) | Rozdzielnik do 4 lokalizacji | MVP | `strony/placowki-lista.md` |
| Placówka ×4 | SEO lokalne + praktyczne info o konkretnej lokalizacji | MVP | `strony/placowka-szablon.md` |
| Rekrutacja | Konwersja: jak zapisać dziecko + formularz | MVP | `strony/rekrutacja.md` |
| Kontakt | Wszystkie dane kontaktowe + formularz + mapy | MVP | `strony/kontakt.md` |
| Galeria | Zdjęcia budują zaufanie rodziców | MVP jeśli będą zdjęcia | `strony/galeria.md` |
| Pytania i odpowiedzi | Jedno miejsce na wszystkie FAQ; odciąża telefon | MVP | `strony/faq.md` |
| Pliki do pobrania | Dokumenty dla rodziców w jednym miejscu, odciąża telefon | MVP jeśli dyrekcja da pliki | `strony/pliki.md` |
| Polityka prywatności | Wymóg prawny (formularze = dane osobowe) | MVP | tekst prawny, bez speca |

## Kluczowe ścieżki użytkownika

1. **Rodzic szuka przedszkola w swoim mieście (z Google):** ląduje na
   `/placowki/krasnik` → widzi zdjęcia, godziny, ofertę → CTA „Zapisz dziecko" → formularz.
   *Dlatego podstrony placówek muszą być samowystarczalne — to najczęstsze strony wejścia.*
2. **Rodzic wchodzi na stronę główną (z polecenia):** strona główna → wybór
   placówki lub oferty → rekrutacja.
3. **Rodzic obecnego dziecka:** szuka telefonu/godzin → kontakt lub podstrona placówki
   (dane kontaktowe muszą być maksymalnie 2 kliknięcia od wejścia; telefon też w stopce).

## Zasady wspólne dla wszystkich podstron

- Każda strona ma dokładnie jeden `<h1>` i logiczną hierarchię nagłówków.
- Każda strona kończy się sekcją CTA (zapisy/kontakt) — spec w `strony/strona-glowna.md`.
- Każda strona ma unikalny `title` i `meta description` (zdefiniowane w specach, zasady w `03-seo.md`).
- Mobile-first — większość rodziców wejdzie z telefonu.
