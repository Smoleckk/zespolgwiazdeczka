---
name: napraw-audyt
description: Czyta raport z `docs/audyty/` wygenerowany przez `/weryfikuj` i naprawia w kodzie to, co da się naprawić bez decyzji dyrekcji/danych (SEO techniczne, niezgodność ze specem, literały tekstu, brak next/image itp.). Punkty wymagające danych/decyzji zostawia i oznacza w pliku jako czekające. Użyj po `/weryfikuj`, gdy chcesz od razu domknąć znalezione usterki.
---

# Naprawa ustaleń z audytu

Czytasz plik audytu (`docs/audyty/*.md`, wygenerowany przez skill `weryfikuj`)
i naprawiasz w kodzie `przedszkole-gwiazdeczka-fe/` to, co jest czysto
techniczne — bez pytania o każdy punkt osobno. Punktów wymagających decyzji
biznesowej albo prawdziwych danych **nie zgadujesz** — zostawiasz i oznaczasz
w pliku jako czekające.

## Który plik

Argument = nazwa/ścieżka pliku w `docs/audyty/` (dopasuj częściowo, np. `rekrutacja`
albo `2026-07-24`). Bez argumentu: weź najnowszy plik po dacie w nazwie
(`YYYY-MM-DD-*.md`). Jeśli `docs/audyty/` jest puste lub nie istnieje, powiedz
o tym i zaproponuj uruchomienie `/weryfikuj` najpierw — nie improwizuj audytu
od zera.

## Procedura

1. **Wczytaj plik i sparsuj checkboxy** (`- [ ]`) w sekcjach 🔴/🟡/⚪. Zignoruj
   już odznaczone (`- [x]`) — to poprzednie przebiegi.
2. **Rozklasyfikuj każdy otwarty punkt:**
   - **Do naprawy teraz** — czysto kodowe/techniczne, bez potrzeby danych
     nieznanych z repo: brakujące pliki/metadane wymagane przez `03-seo.md`
     (np. `app/robots.ts`, `canonical`, `openGraph`), niezgodność ze specem
     w strukturze/kolejności sekcji, tekst na sztywno w JSX zamiast
     `@/data/tresci`, brak `next/image`/`alt`, zła hierarchia `h1`/`h2`,
     zbędny `"use client"`, literały niepolskie w `aria-label`/`placeholder`,
     brak strony w `app/sitemap.ts`, drobne odstępstwa od tokenów designu
     z makiety (kolor/odstęp zamiast wartości ad hoc).
   - **Czeka na decyzję** — wymaga danych od dyrekcji, wyboru narzędzia,
     zakupu/konfiguracji zewnętrznej: fakty `PRZYKŁADOWE`/`DO UZUPEŁNIENIA`
     (sekcja ⚪ — to zawsze czeka, nigdy nie zgaduj danych), domena/`SITE_URL`,
     wybór analityki, treści merytoryczne wymagające akceptacji dyrekcji,
     klucze API/sekrety.
   - W razie wątpliwości, do której grupy należy punkt — traktuj jako
     "czeka na decyzję" i wyjaśnij dlaczego w komentarzu przy punkcie.
3. **Napraw punkty z grupy "do naprawy teraz":** edytuj kod zgodnie z zasadami
   z `CLAUDE.md`/`AGENTS.md` projektu (treść tylko z `@/data/tresci`, zero
   `mock(` poza `data/dane.ts`, statyczne strony, polskie sługi). Jeśli spec
   danej strony (`docs/strony/<nazwa>.md`) się zmienił lub punkt wymaga
   interpretacji specyfikacji — sprawdź go przed edycją kodu.
4. **Zweryfikuj naprawy:** w `przedszkole-gwiazdeczka-fe/` uruchom `npm run tresci`,
   `npm run lint`, `npm run build` (i `npm run sprawdz-podzial` jeśli ruszałeś
   dane). Jeśli coś nie przechodzi — popraw, zanim przejdziesz dalej; nie
   zostawiaj repo w stanie gorszym niż zastałeś.
5. **Zaktualizuj plik audytu** (edytuj ten sam plik, nie twórz nowego):
   - punkt naprawiony → `- [x] <oryginalny opis>` + dopisz na końcu linii
     `— ✅ naprawione (YYYY-MM-DD)` i krótko co zmieniono/w którym pliku;
   - punkt czekający na decyzję → zostaw `- [ ]`, dopisz
     `— ⏳ czeka na decyzję: <jednym zdaniem, na co dokładnie>`;
   - jeśli coś się nie udało naprawić (np. build się psuje po próbie) →
     zostaw `- [ ]`, dopisz `— ❌ nie naprawiono: <powód>`.
   Nie usuwaj i nie przepisuj historii — tylko dopisuj status przy punktach.
   Zaktualizuj też sekcję „Werdykt” na dole, jeśli zmieniła się odpowiedź.
6. **Podsumowanie na czacie:** krótka lista — ile naprawiono, ile czeka na
   decyzję (i na co dokładnie), ile się nie udało. Bez powtarzania całej
   treści pliku — użytkownik może go otworzyć.

## Zasady

- **Nie zgaduj danych.** Fakty `PRZYKŁADOWE (do potwierdzenia)`/`DO UZUPEŁNIENIA`
  to zawsze „czeka na decyzję" — od tego jest `/uzupelnij-dane`, nie ten skill.
- **Nie dotykaj plików Excela** (`docs/tresci-aplikacji.xlsx`) — jeśli punkt
  wymaga zmiany treści/SEO meta, edytuj tam, gdzie jest źródło (Excel dla
  treści widocznych na stronie, kod dla struktury/logiki), i pamiętaj że
  zmiana w Excelu wymaga `npm run tresci` żeby się przełożyła na build.
- Jeśli po naprawach lint/build nadal nie przechodzi mimo prób — zatrzymaj się,
  zostaw jasny opis błędu w pliku i w podsumowaniu, nie commituj/nie idź dalej.
- Nie commituj automatycznie — to osobna decyzja użytkownika (patrz zasady
  gita w `docs/07-jak-pracowac.md`).
