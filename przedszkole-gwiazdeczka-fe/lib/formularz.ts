/**
 * Wspólne typy i stałe formularza — dzielone przez Server Action
 * (`app/actions/formularz.ts`) i komponent kliencki (`components/Formularz.tsx`).
 *
 * Osobny plik, bo z modułu z dyrektywą `"use server"` wolno eksportować
 * wyłącznie funkcje asynchroniczne.
 */

/** Który zestaw pól renderujemy — copy każdego wariantu siedzi w `data/tresci.ts`. */
export type WariantFormularza = "rekrutacja" | "kontakt";

export type StanFormularza = {
  status: "poczatkowy" | "sukces" | "blad";
  /** Komunikat ogólny nad przyciskiem (tylko przy `blad`). */
  komunikat?: string;
  /** Błędy per pole — klucz to atrybut `name` inputa. */
  bledyPol?: Record<string, string>;
};

export const stanPoczatkowy: StanFormularza = { status: "poczatkowy" };

/* Antyspam bez zewnętrznych usług (RODO/UX) — weryfikacja w Server Action. */

/** Nazwa pola-pułapki. Ukryte w CSS — bot je wypełni, człowiek nie zobaczy. */
export const POLE_HONEYPOT = "strona-www";
/** Ukryty timestamp wyrenderowania formularza (ms). */
export const POLE_CZAS = "czas-otwarcia";
