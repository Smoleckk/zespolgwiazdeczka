# TODO — poprawki po pierwszym przeglądzie strony

Zbieramy tu wszystko, co trzeba poprawić. **Nic stąd nie realizujemy od razu:**
najpierw powstaje plan realizacji, Kamil go zatwierdza, dopiero potem zmiany.

Statusy: 🟡 zebrane · 📝 plan gotowy · ✅ zatwierdzone · 🔨 w realizacji · ✔️ zrobione

---

## 1. Cennik bez konkretnych cen 🟡
*Zgłoszone: 2026-12-18*

**Cel:** strona ma wymagać jak najmniej obsługi. Ceny się zmieniają, a każda zmiana
oznaczałaby poprawianie strony. Aktualności i bieżące informacje są na Facebooku
i Instagramie.

**Zamiast cen:** krótka informacja, że koszty podajemy telefonicznie (numer placówki,
przycisk „Zadzwoń”) oraz link do FB/IG.

**Do sprawdzenia przy planie:**
- Gdzie dziś są kwoty: sekcje cennika na `/oferta/przedszkole` i `/oferta/zlobek`,
  dokument `cennik.pdf`, odpowiedzi w FAQ (wpisowe, zniżka na rodzeństwo,
  odliczanie posiłków), opis dofinansowania.
- Pytania o ceny w Excelu `docs/tresci-aplikacji.xlsx` (zakładki Przedszkole, Żłobek)
  — usunąć albo zmienić na „czy podajecie ceny przez telefon i kto odbiera?”.
- Czy zostawiamy `cennik.pdf` w „Plikach do pobrania” (też wymaga aktualizacji).
- Uwaga: `promocja-pelny-plan.md` (sekcja 3.2) zakłada pokazanie
  „0 zł za pobyt w żłobku” jako głównego argumentu. To nie jest cena, tylko skutek
  programu państwowego — do decyzji, czy taki komunikat zostaje (patrz punkt 2).

---

## 2. Strona / sekcja o dofinansowaniu 🟡
*Zgłoszone: 2026-12-18*

**Sprawdzone w internecie (2026-12-18):**

| | Żłobek | Przedszkole |
|---|---|---|
| Co to jest | Świadczenie **„Aktywnie w żłobku”** z programu „Aktywny Rodzic” (ZUS) | Brak świadczenia dla rodzica. Gmina daje **dotację placówce**, nie rodzicowi |
| Ile | do **1500 zł/mies.** (do 1900 zł przy orzeczeniu o niepełnosprawności) | dotacja dla niepublicznego przedszkola: co do zasady 75% podstawowej kwoty dotacji na dziecko |
| Komu wypłacane | **Prosto na konto żłobka** — obniża opłatę rodzica, rodzic nie dostaje gotówki | gminie → placówce |
| Warunki | Żłobek w rejestrze; opłata za pobyt nie wyższa niż limit **2200 zł** (do 31.03.2027); nie pokrywa wyżywienia | — |
| Wniosek | Tylko elektronicznie (PUE/eZUS, bankowość, gov.pl). Wniosek do 2 mies. od startu = świadczenie od pierwszego dnia | — |
| Nie łączy się z | „Aktywni rodzice w pracy” i „Aktywnie w domu” — za ten sam miesiąc tylko jedno | — |

Źródła: zus.pl/aktywnyrodzic (Świadczenie aktywnie w żłobku), gov.pl
(Uzyskaj świadczenie Aktywnie w żłobku), gov.pl/web/edukacja (Finansowanie placówek
wychowania przedszkolnego).

**Propozycja (do planu):**
- Sekcja „Dofinansowanie do żłobka” na `/oferta/zlobek` + krótka wzmianka na stronie
  głównej i w rekrutacji. Ewentualnie osobna podstrona `/dofinansowanie`, jeśli ma
  służyć też jako cel reklam (patrz punkt 3).
- Treść bez kwot czesnego: „pobyt w żłobku może być w całości lub w dużej części
  pokryty przez państwo, pomożemy złożyć wniosek — zadzwoń”.
- Kwotę programu (1500 zł) podawać jako fakt o programie z linkiem do ZUS.
  Zmienia się rzadko, ale **raz w roku (kwiecień) sprawdzić limit opłaty**.
- Usunąć nieaktualne „800 zł” z Excela i dokumentu `dofinansowanie-zlobkowe.pdf`.

**Do potwierdzenia z administracją:**
- Czy wszystkie żłobki są w rejestrze i czy opłata mieści się w limicie 2200 zł.
- Czy pomagacie rodzicom złożyć wniosek (kto?).
- Czy gminy (Kraśnik, Janów Lubelski, Urzędów) dokładają coś rodzicom do żłobka.
- Biznesowo, poza stroną: czy Gwiazdeczka pobiera gminną dotację na przedszkolaków
  (plan marketingowy, sekcja 3.4).

---

## 3. Podstrona pod reklamy rekrutacyjne (FB/IG, Google) 🟡
*Zgłoszone: 2026-12-18*

**Pomysł:** jedna podstrona pod kampanię „zapisy na rok szkolny 2027/28”, na którą
kierują reklamy z Facebooka/Instagrama i Google.

**Wstępne podejście (do omówienia przy planie):**
- **Landing page** bez menu rozpraszającego uwagę: jedno hasło, 3–4 powody,
  dofinansowanie do żłobka, wybór placówki, krótki formularz albo „Zadzwoń”.
- **Dwa warianty treści**: żłobek (cały rok) i przedszkole (sezon wiosenny) — tak
  zakłada plan kampanii (`promocja-pelny-plan.md`, Etap 3).
- Treści z Excela jak reszta strony; adres np. `/zapisy` — stały, co roku tylko
  zmiana tekstów, a nie nowa strona.
- Ukryta przed Google (`noindex`), żeby nie konkurowała z `/rekrutacja`.
- **Pomiar:** Piksel Meta + Google Analytics/Ads ze zdarzeniem „wysłany formularz”
  i „kliknięty telefon”, parametry UTM w linkach reklam. **Wymaga banera zgody
  na cookies** (dziś go nie ma).
- Kolejność z planu marketingowego: najpierw domena, wdrożenie i pomiar (Bramka 2),
  piksel zbiera dane ≥ 2 tygodnie, dopiero potem reklamy.

**Osobny agent do promocji:**
- Można dodać do projektu agenta/skill „marketing” w `.claude/`, który zna plan
  kampanii, kalendarz sezonów i dane placówek: przygotowuje teksty reklam i postów,
  przypomina o terminach (np. luty: start kampanii przedszkolnej), sprawdza, czy
  landing i wizytówki Google są spójne.
- Do decyzji: sam agent w repo (uruchamiany ręcznie) czy dodatkowo zaplanowane
  zadanie, np. raz w miesiącu przegląd „co teraz zrobić w promocji”.
- Agent **nie publikuje i nie wydaje pieniędzy** sam — tylko przygotowuje
  materiały do zatwierdzenia.

---

## Kolejne uwagi
<!-- Dopisuj tu nowe punkty: numer, krótki tytuł, status 🟡, data i opis. -->
