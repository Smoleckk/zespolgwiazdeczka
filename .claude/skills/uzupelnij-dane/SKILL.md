---
name: uzupelnij-dane
description: Wpisuje prawdziwe dane placówek Gwiazdeczka do arkusza docs/tresci-aplikacji.xlsx (sekcja FAKTY) i ustawia status GOTOWE. Użyj, gdy dyrekcja/użytkownik dostarczy komplet lub część materiałów (adresy, telefony, godziny, cennik, dane rejestrowe).
---

# Uzupełnianie prawdziwych danych (Excel)

Wszystkie teksty serwisu żyją w jednym arkuszu `przedszkole-gwiazdeczka-fe/docs/tresci-aplikacji.xlsx`
i są z niego generowane (`npm run tresci` → `data/tresci.generated.json`; pełny
opis: `docs/pipeline-tresci.md`). Twoje zadanie: wpisać dostarczone dane w sekcję
**„1. FAKTY"** i oznaczyć je statusem **`GOTOWE`** — i nigdzie niczego nie zmyślać.

Pracujesz w `przedszkole-gwiazdeczka-fe/`.

## Procedura

1. **Zbierz listę roboczą.** Uruchom `npm run tresci`, potem przeczytaj
   `data/tresci.status.json` → pole `doPoprawy`: to każdy fakt, który NIE jest
   jeszcze `GOTOWE` (klucz + etykieta + aktualny status). To jest cała robota —
   nie musisz niczego grepować w kodzie (`data/dane.ts` nie zawiera już wartości
   ani `mock(`; wszystko jest w Excelu).

2. **Dopasuj dostarczone dane do kluczy.** Klucze faktów zaczynają się od
   `dane.` (np. `dane.placowki.0.telefon`, `dane.cennikPrzedszkole.pozycje.0.kwota`,
   `dane.daneFirmy.nip`). Kolejność placówek w tablicy: 0 = Kraśnik,
   1 = Kraśnik Fabryczny, 2 = Janów Lubelski, 3 = Wierzbica. Jeśli nie masz
   pewności, który klucz to co — otwórz arkusz albo sprawdź kolumnę „Etykieta"
   dla danego wiersza (czytelny opis po ludzku).

3. **Wpisz wartości** skryptem (ustawia wartość + status `GOTOWE` dla faktów):

   ```bash
   node scripts/ustaw-tresc.mjs \
     "dane.placowki.0.telefon=+48 501 234 567" \
     "dane.placowki.0.email=krasnik@gwiazdeczka.pl" \
     "dane.cennikPrzedszkole.pozycje.0.kwota=850"
   ```

   Skrypt zgłasza błąd, jeśli klucz nie istnieje (literówka). Wartości
   przykładowe, których dyrekcja jeszcze nie potwierdziła, ustawiaj z
   `--status "PRZYKŁADOWE (do potwierdzenia)"`. Dla braków bez sensownej
   wartości (np. współrzędne geo, dane administratora RODO) użyj
   `--status "DO UZUPEŁNIENIA"` i wartości `[DO UZUPEŁNIENIA]`.

4. **Zregeneruj:** `npm run tresci`.

5. **Waliduj format:** telefony `+48 XXX XXX XXX` (link `tel:` powstaje bez
   spacji automatycznie), e-maile poprawne, godziny spójnie (np. `6:30–17:00`),
   ceny jako sama liczba (jednostka jest osobno). Sługi/nazwy plików bez diakrytyków.

6. **Niczego nie dopowiadaj.** Uzupełnij tylko to, co dostarczono; reszta zostaje
   z dotychczasowym statusem. Gdy dane są niejednoznaczne (np. dwa różne telefony
   do tej samej placówki) — zapytaj, zamiast wybierać.

7. **Odhacz postęp:** zaktualizuj `docs/05-materialy-checklist.md` i, jeśli to
   domyka punkt, `docs/01-plan-pracy.md`.

8. **Raport końcowy:** co uzupełniono (klucz → wartość) + ile faktów nadal nie
   jest `GOTOWE` (z `npm run sprawdz-podzial`).

## Na koniec — wypisz komendy, nie uruchamiaj ich

Poza `npm run tresci` (potrzebnym do odświeżenia listy i wygenerowania danych)
nie uruchamiaj `npm run dev` / `build`. Zakończ blokiem do skopiowania:

```bash
cd przedszkole-gwiazdeczka-fe
npm run tresci            # regeneracja z Excela + świeży raport statusów
npm run sprawdz-podzial   # ile faktów nadal do potwierdzenia
npm run dev               # podgląd podmienionych danych
```

Wyjątek: użytkownik wprost prosi o build.

## Czego nie robić

- Nie edytuj wartości w `data/dane.ts` / `data/tresci.ts` — to cienkie warstwy
  czytające JSON; źródłem jest Excel. Zmiany tam i tak zniknęłyby przy `npm run tresci`.
- Nie ustawiaj statusu `GOTOWE` dla wartości, której dyrekcja nie potwierdziła —
  `GOTOWE` odblokowuje wdrożenie.
- Nie zmyślaj danych, których nie dostarczono. Braki zostają jako
  `PRZYKŁADOWE` albo `DO UZUPEŁNIENIA`.
