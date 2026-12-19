"use client";

import { useSyncExternalStore } from "react";

/**
 * Zgoda na pliki cookies Map Google. Trzymana tylko w przeglądarce (localStorage),
 * nic nie trafia na serwer. `null` = jeszcze nie wybrano → pokazujemy baner.
 * Odczyt i zapis w try/catch: w trybie prywatnym localStorage potrafi rzucać.
 */
export type Zgoda = "tak" | "nie" | null;

const KLUCZ = "gwiazdeczka-zgoda-cookies";
const ZDARZENIE = "gwiazdeczka-zgoda";

function odczytaj(): Zgoda {
  try {
    const v = window.localStorage.getItem(KLUCZ);
    return v === "tak" || v === "nie" ? v : null;
  } catch {
    return null;
  }
}

export function ustawZgode(zgoda: Zgoda): void {
  try {
    if (zgoda === null) window.localStorage.removeItem(KLUCZ);
    else window.localStorage.setItem(KLUCZ, zgoda);
  } catch {
    /* brak dostępu do localStorage — wybór obowiązuje do przeładowania strony */
  }
  pamiec = zgoda;
  window.dispatchEvent(new Event(ZDARZENIE));
}

let pamiec: Zgoda | undefined;

function subskrybuj(cb: () => void): () => void {
  const przyZmianie = () => {
    pamiec = undefined;
    cb();
  };
  window.addEventListener(ZDARZENIE, cb);
  window.addEventListener("storage", przyZmianie);
  return () => {
    window.removeEventListener(ZDARZENIE, cb);
    window.removeEventListener("storage", przyZmianie);
  };
}

function migawka(): Zgoda {
  if (pamiec === undefined) pamiec = odczytaj();
  return pamiec;
}

/**
 * Aktualna zgoda. Na serwerze i przy pierwszym renderze zwraca `"brak-danych"`,
 * żeby baner nie mignął, zanim przeczytamy wybór z przeglądarki.
 */
export function useZgoda(): Zgoda | "brak-danych" {
  return useSyncExternalStore<Zgoda | "brak-danych">(subskrybuj, migawka, () => "brak-danych");
}
