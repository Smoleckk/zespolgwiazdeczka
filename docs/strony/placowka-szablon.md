# Podstrona placówki — szablon `/placowki/<slug>`

Jeden szablon (w Next.js: dynamiczny routing + dane placówek w pliku danych)
renderuje 4 podstrony:

| slug | nazwa |
|---|---|
| `krasnik` | Gwiazdeczka Kraśnik |
| `krasnik-fabryczny` | Gwiazdeczka Kraśnik Fabryczny |
| `janow-lubelski` | Gwiazdeczka Janów Lubelski |
| `wierzbica` | Gwiazdeczka Wierzbica |

## Cel strony

**Najważniejsze strony wejścia z Google** („przedszkole Kraśnik", „żłobek Janów Lubelski").
Muszą być samowystarczalne: rodzic, który nie widział reszty serwisu, ma tu znaleźć
wszystko co praktyczne i CTA do zapisu.

## SEO (wzór dla każdej placówki)

- **Title:** `Przedszkole i Żłobek Kraśnik — Gwiazdeczka | ul. [Adres]`
  (typ dopasowany do placówki: samo „Przedszkole", jeśli nie ma żłobka)
- **Description:** `Prywatne przedszkole [i żłobek] Gwiazdeczka w Kraśniku, ul. [Adres]. Godziny [X–Y], mała grupa, domowa atmosfera. Zadzwoń: [telefon] lub zapisz dziecko online.`
- **H1:** `Gwiazdeczka Kraśnik — przedszkole i żłobek`
- **Schema.org:** `Preschool` (dane: nazwa, adres, geo, telefon, godziny) — szczegóły w `03-seo.md`

## Sekcje

### 1. Hero placówki
Zdjęcie budynku/sali, H1, typ placówki (badge „Przedszkole + Żłobek"),
adres + klikalny telefon + godziny otwarcia — widoczne bez scrollowania.

### 2. Pasek szybkich informacji
Wiek dzieci · godziny otwarcia · liczba grup `[DO POTWIERDZENIA]` · telefon

### 3. O placówce
2–3 akapity unikalnego tekstu o **tej konkretnej** placówce: od kiedy działa,
czym się wyróżnia, jakie ma sale/plac zabaw, okolica
`[DO UZUPEŁNIENIA ×4 — ważne dla SEO: teksty NIE mogą być kopiami między placówkami]`

### 4. Galeria placówki
4–8 zdjęć tej lokalizacji `[DO UZUPEŁNIENIA ×4]`

### 5. Oferta w tej placówce
Karty linkujące do `/oferta/przedszkole` i/lub `/oferta/zlobek` (zależnie od typu placówki)
+ ewentualne różnice lokalne (godziny, zajęcia dostępne tylko tutaj).

### 6. Kadra placówki (opcjonalnie)
Dyrektor/opiekunki tej placówki `[DO UZUPEŁNIENIA — jeśli zgody, inaczej pomijamy]`

### 7. Mapa i dojazd
Google Maps embed z pinezką + adres, wskazówki dojazdu/parking `[DO UZUPEŁNIENIA]`

### 8. CTA końcowe (wspólny komponent, z telefonem TEJ placówki)

## Dane placówek `[DO UZUPEŁNIENIA — kluczowa tabela]`

| Pole | Kraśnik | Kraśnik Fabryczny | Janów Lubelski | Wierzbica |
|---|---|---|---|---|
| Typ (przedszkole/żłobek/oba) | ? | ? | ? | ? |
| Adres | ? | ? | ? | ? |
| Telefon | ? | ? | ? | ? |
| E-mail | ? | ? | ? | ? |
| Godziny otwarcia | ? | ? | ? | ? |
| Rok otwarcia | ? | ? | ? | ? |
| Liczba grup / miejsc | ? | ? | ? | ? |
| Współrzędne (geo do mapy/schema) | ? | ? | ? | ? |

> Uwaga: „Wierzbica" — do potwierdzenia, o którą Wierzbicę chodzi (jest kilka
> miejscowości o tej nazwie; zakładam gminę Wierzbica w lubelskim) oraz czy
> Kraśnik Fabryczny to dzielnica Kraśnika (wpływa na treść adresu i SEO).
