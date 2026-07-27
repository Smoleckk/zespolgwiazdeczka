---
name: formularz
description: Buduje formularz kontaktowy/zapisu Gwiazdeczki z wysyłką e-mail przez Resend, ochroną antyspamową i zgodą RODO. Użyj, gdy strony kontakt/rekrutacja już istnieją i trzeba podpiąć działającą wysyłkę.
---

# Formularz kontaktowy / zgłoszenie zapisu (Resend)

Pracujesz w `przedszkole-gwiazdeczka-fe/`. **Najpierw przeczytaj
`AGENTS.md` i przewodniki w `node_modules/next/dist/docs/`** (Server Actions /
route handlers mogły się zmienić w tej wersji Next.js).

Zakres wg `docs/strony/kontakt.md` i `docs/strony/rekrutacja.md`:
formularz kontaktowy + zgłoszenie zainteresowania zapisem (pole wyboru placówki
z `data/tresci.ts`).

## Kroki

1. **Zależności:** `npm install resend` + walidacja danych (preferuj `zod`,
   jeśli nie ma go w projekcie — doinstaluj tylko jego).
2. **Server Action** (lub route handler — wg aktualnej konwencji Next):
   walidacja pól (imię, e-mail lub telefon, treść, wybór placówki, zgoda RODO
   wymagana), wysyłka przez Resend na adres z env, odpowiedź sukces/błąd
   po polsku.
3. **Antyspam bez zewnętrznych usług:** pole honeypot (ukryte, wypełnione =
   odrzuć), minimalny czas wypełniania (timestamp w ukrytym polu), limit
   długości pól. Bez reCAPTCHA (RODO/UX).
4. **Env:** `RESEND_API_KEY`, `CONTACT_EMAIL_TO`, `CONTACT_EMAIL_FROM` —
   dopisz do `.env.local` z placeholderami i utwórz `.env.example`.
   **Nie commituj `.env.local`.** Jeśli klucza brak — formularz ma się
   budować, a przy wysyłce logować błąd konfiguracji; powiedz użytkownikowi,
   że klucz trzeba wygenerować na resend.com i wkleić.
5. **RODO:** checkbox zgody (wymagany) z linkiem do `/polityka-prywatnosci`;
   jeśli ta strona nie istnieje — utwórz szkic z placeholderami
   `[DO UZUPEŁNIENIA — dane administratora]`. W e-mailu wysyłanym do placówki
   nie przekazuj nic ponad to, co wpisał rodzic.
6. **Komponent formularza** jako mały komponent kliencki (stany: wysyłanie /
   sukces / błąd, komunikaty po polsku, dostępne etykiety `<label>`,
   walidacja HTML + serwerowa). Reszta strony zostaje statyczna.

## Na koniec — wypisz komendy, nie uruchamiaj ich

Nie uruchamiaj sam `npm run dev` / `build` / `lint` ani nie wysyłaj testowego
e-maila. Zamiast tego zakończ odpowiedź blokiem do skopiowania:

```bash
cd przedszkole-gwiazdeczka-fe
npm run dev      # formularz: http://localhost:3000/kontakt i /rekrutacja
npm run lint
npm run build
```

Dopisz krótko, jak przetestować: co wpisać w `.env.local` (klucz z resend.com),
że bez klucza wysyłka ma pokazać komunikat błędu konfiguracji, oraz jak sprawdzić
honeypot i wymagalność zgody RODO. Wyjątek: użytkownik wprost prosi, żebyś
uruchomił build albo podaje klucz do testowej wysyłki.

## Czego nie robić

- Nie wysyłaj e-maili klienckim JS-em (klucz API tylko po stronie serwera).
- Nie loguj danych osobowych z formularza do konsoli/analityki.
- Nie dodawaj bazy danych — MVP tylko wysyła e-mail.
- Nie hardkoduj etykiet ani komunikatów formularza w JSX — biorą się z Excela
  przez `@/data/tresci` (`ui.formularz`, `formularzKomunikaty`, pola z
  `kontakt.formularz` / `rekrutacja.formularz`). Nowe teksty dodaj do arkusza
  `docs/tresci-aplikacji.xlsx` (patrz `docs/pipeline-tresci.md`), nie do kodu.
