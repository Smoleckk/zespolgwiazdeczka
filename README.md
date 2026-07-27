# Przedszkole i Żłobek „Gwiazdeczka" — strona internetowa

Projekt strony internetowej dla sieci prywatnych przedszkoli i żłobków **Gwiazdeczka**
(4 placówki: Kraśnik, Kraśnik Fabryczny, Janów Lubelski, Wierzbica; działa od 2016 r.).

Placówka nie ma obecnie żadnej strony — budujemy ją od zera.

## Stan projektu

**Faza 1 — Dokumentacja i makiety (obecna).**
Kod aplikacji powstanie dopiero po zatwierdzeniu dokumentacji i widoków.

## Struktura repozytorium

```
docs/
  01-plan-pracy.md            # podział prac na fazy, kolejność działań
  02-architektura-strony.md   # mapa strony (sitemap) + przegląd wszystkich podstron
  03-seo.md                   # strategia SEO: słowa kluczowe, SEO lokalne, techniczne
  04-design-brief.md          # brief pod makiety w Figmie: styl, komponenty, tokeny
  05-materialy-checklist.md   # lista materiałów do zebrania od przedszkola
  06-stitch-prompty.md        # gotowe prompty do generowania widoków w Stitch
  makiety/                    # wygenerowane widoki + ZATWIERDZONE.md (finalne kolory/fonty)
  strony/                     # szczegółowa specyfikacja każdej podstrony (sekcja po sekcji)
    strona-glowna.md
    o-nas.md
    oferta-przedszkole.md
    oferta-zlobek.md
    placowki-lista.md
    placowka-szablon.md       # wspólny szablon dla 4 placówek + dane każdej z nich
    rekrutacja.md
    kontakt.md
    galeria.md
.claude/skills/
  nowa-podstrona/SKILL.md     # skill: generowanie podstron Next.js ze specyfikacji + makiety
CLAUDE.md                     # konwencje projektu dla Claude Code
```

## Workflow

1. **Dokumentacja** (ten etap) — przejrzyj i popraw specyfikacje w `docs/strony/`.
2. **Materiały** — zbierz treści wg `docs/05-materialy-checklist.md` i uzupełnij
   wszystkie pola `[DO UZUPEŁNIENIA]` w specyfikacjach.
3. **Makiety** — wygeneruj widoki w Stitch promptami z `docs/06-stitch-prompty.md`
   (strona główna, podstrona placówki, oferta), ewentualnie dopracuj w Figmie.
   Zatwierdzone widoki i finalne kolory zapisz w `docs/makiety/`. Reszta stron
   powstanie na bazie wypracowanego systemu — bez makiet.
4. **Kod** — projekt Next.js; podstrony generowane skillem `nowa-podstrona`
   (specyfikacja + makieta/istniejące strony → gotowa podstrona z SEO).
5. **SEO i wdrożenie** — wg `docs/03-seo.md`.

## Przyszłość (poza zakresem MVP)

- Panel dla rodziców: zgłaszanie nieobecności, komunikacja z placówką (osobna aplikacja).
- Sekcja Aktualności z CMS.
- Galerie zdjęć per placówka.
