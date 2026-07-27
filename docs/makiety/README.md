# Makiety — wygenerowane widoki

Tu trafiają widoki wygenerowane w Stitch (i ewentualnie dopracowane w Figmie).
**Ten katalog + `ZATWIERDZONE.md` to źródło prawdy wizualnej** przy generowaniu
kodu — skill `nowa-podstrona` i Claude będą się odwoływać do tych plików.

## Jak zapisywać

Eksportuj z Stitch zrzuty ekranów (PNG) i nazywaj wg wzoru:

```
strona-glowna.desktop.png
strona-glowna.mobile.png
placowka.desktop.png
placowka.mobile.png
oferta.desktop.png
```

Wersje robocze (jeszcze niezatwierdzone) trzymaj z sufiksem `.draft.png` —
po akceptacji zmień nazwę na docelową, starą usuń.

## Po zatwierdzeniu widoków

1. Uzupełnij `ZATWIERDZONE.md` (kolory, fonty, decyzje) — na jego podstawie
   powstaną tokeny Tailwind.
2. Wklej tam też link do projektu Stitch/Figmy, żeby dało się wrócić do źródła.
3. Jeśli finalna kolorystyka różni się od propozycji z `../04-design-brief.md` —
   nie edytuj briefu; obowiązuje `ZATWIERDZONE.md`.
