# Jak pracować nad budową strony (Faza 3+)

Instrukcja codziennej pracy z Claude Code przy budowie serwisu Gwiazdeczka.
Stan projektu i postęp faz: `../plan/1-co-dalej.md`.

## Struktura projektu

```
przedszkole_gwiazdeczka/
├── docs/                       ← dokumentacja (źródła prawdy)
│   ├── strony/*.md             ← specyfikacje podstron
│   └── makiety/                ← zatwierdzone makiety ze Stitcha
│       └── ZATWIERDZONE.md     ← finalne kolory, fonty, zasady designu
├── przedszkole-gwiazdeczka-fe/ ← aplikacja Next.js
└── .claude/skills/             ← skille (komendy /nazwa w Claude Code)
```

Całość (dokumentacja + kod) leży w **jednym repozytorium git** zainicjowanym
w katalogu głównym — spec i implementacja trafiają do tego samego commita.
Hosting, domena i indeksowanie: `08-wdrozenie.md`.

Sesje Claude Code uruchamiaj w katalogu głównym `przedszkole_gwiazdeczka/`
(skille i dokumentacja są widoczne stąd).

## Skille — Twoje komendy budowy

| Komenda | Co robi | Kiedy użyć |
|---|---|---|
| `/fundament` | Tokeny designu, fonty, nagłówek + stopka, `data/dane.ts` + `data/tresci.ts`, sitemap | Raz na start; ponownie przy poprawkach layoutu globalnego |
| `/nowa-podstrona <nazwa>` | Generuje podstronę ze speca (`docs/strony/`) + makiety (`docs/makiety/`) | Dla każdej kolejnej strony |
| `/weryfikuj [nazwa]` | Audyt: lint, build, zgodność ze specem/makietą, SEO; bez argumentu — cały serwis. Zapisuje raport do `docs/audyty/YYYY-MM-DD-<zakres>.md` | Po wygenerowaniu strony, przed commitem — i w dowolnym momencie, żeby mieć stan projektu na piśmie |
| `/napraw-audyt [plik]` | Czyta najnowszy (albo wskazany) raport z `docs/audyty/` i naprawia w kodzie to, co techniczne; punkty wymagające danych/decyzji zostawia oznaczone w pliku | Po `/weryfikuj`, gdy chcesz od razu domknąć znalezione usterki |
| `/formularz` | Formularz kontaktowy/zapisu: Resend, antyspam, RODO | Gdy strony kontakt i rekrutacja już istnieją |
| `/uzupelnij-dane` | Podmienia `mock(...)` i placeholdery `[DO UZUPEŁNIENIA]` na prawdziwe dane | Gdy dostaniesz materiały od dyrekcji |

## Kolejność budowy

1. + `/fundament`
2. + `/nowa-podstrona strona-glowna`
3. + `/nowa-podstrona placowka-szablon` — szablon `/placowki/[slug]` dla 4 lokalizacji
4. + `/nowa-podstrona placowki-lista`
5. + `/nowa-podstrona oferta-przedszkole`
6. + `/nowa-podstrona oferta-zlobek`
7. + `/nowa-podstrona rekrutacja`
8. + `/nowa-podstrona kontakt`
9. + `/nowa-podstrona o-nas`
10. + `/nowa-podstrona galeria`
11. + `/formularz`
12. `/weryfikuj` (całość) → Faza 4 (SEO i wdrożenie, wg `../plan/1-co-dalej.md`)

## Rytm pracy nad jedną stroną

1. **Wygeneruj:** `/nowa-podstrona rekrutacja`
2. **Obejrzyj** na `http://localhost:3000` (dev-serwer — patrz niżej);
   porównaj z `docs/makiety/<katalog>/screen.png`
3. **Poprawki** zgłaszaj zwykłą wiadomością („przyciski w hero za małe,
   sekcja FAQ ma być nad CTA") — Claude poprawi
4. **Sprawdź:** `/weryfikuj rekrutacja`
5. **Commit** w repo aplikacji (patrz niżej)

## Komendy terminalowe

W terminalu (albo w Claude Code z prefiksem `!`):

```powershell
cd przedszkole-gwiazdeczka-fe
npm run dev      # podgląd na http://localhost:3000 — zostaw uruchomione w tle
npm run lint     # sprawdzenie jakości kodu
npm run build    # pełna weryfikacja produkcyjna (musi przejść przed commitem)
```

Zapis pracy (repo git jest w `przedszkole-gwiazdeczka-fe/`):

```powershell
cd przedszkole-gwiazdeczka-fe
git status                          # co się zmieniło
git add -A; git commit -m "Strona główna z makiety"
```

Commituj po każdej ukończonej stronie — łatwo wrócić, gdy coś pójdzie nie tak.

## Zasady, które zawsze obowiązują

- **Źródła prawdy:** wygląd — `docs/makiety/ZATWIERDZONE.md` + `screen.png`;
  treść i sekcje — `docs/strony/*.md`; SEO — `docs/03-seo.md`.
  Zmiana zakresu strony = najpierw edycja speca, potem kod.
- **Prawdziwe dane** (adresy, telefony, ceny), których jeszcze nie znamy, na
  czas budowy wypełniamy przykładowymi danymi `mock(...)` w `data/dane.ts`
  (strona ma wyglądać docelowo już podczas developmentu) — dopiero
  `/uzupelnij-dane` podmienia je na prawdziwe. Tylko gdy nie ma nawet sensownej
  wartości przykładowej, zostaje widoczny placeholder `[DO UZUPEŁNIENIA]`.
  `/weryfikuj` blokuje wdrożenie, dopóki jakiekolwiek `mock(...)` albo
  `[DO UZUPEŁNIENIA]` zostały. Czego brakuje: `docs/*.xlsx`.
- **Cała treść serwisu** (dane placówek + copy podstron) tylko w `data/` —
  nigdy wpisana wprost w kod strony. Podział na dwa pliki:
  - `data/dane.ts` — **fakty do potwierdzenia przez dyrekcję** (adresy,
    telefony, godziny, ceny, plan dnia, FAQ, dane rejestrowe, zdjęcia).
    Tu i tylko tu żyje `mock(...)` i `DO_UZUPELNIENIA`.
  - `data/tresci.ts` — **copy** (nagłówki, akapity, etykiety, komunikaty).
    Piszemy je swobodnie, fakty wstrzykujemy importem; zero `mock(`.

  Kontrola: `npm run sprawdz-podzial` failuje, gdy fakt wyciekł do copy,
  i pokazuje, ile wartości zostało do uzupełnienia. W kodzie stron nadal
  importujesz wszystko z `@/data/tresci` (re-eksportuje `dane.ts`).
- Teksty per „Ty" do rodzica, poprawna polszczyzna, sługi bez diakrytyków.

## Co jeszcze przed publikacją (Faza 4)

- Podmienić wszystkie `mock(...)` i `[DO UZUPEŁNIENIA]` (dane, zdjęcia, teksty)
- Klucz API Resend do formularza (`.env.local`) + adres docelowy e-mail
- Link do projektu Stitch w `makiety/ZATWIERDZONE.md`
- Domena, Vercel, Search Console, profile Google placówek — checklist w `../plan/1-co-dalej.md`
