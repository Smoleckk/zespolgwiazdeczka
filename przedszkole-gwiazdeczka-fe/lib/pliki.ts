/**
 * Dokumenty strony „Pliki do pobrania" — złożenie treści z Excela z tym, co
 * naprawdę leży w `public/pliki/`.
 *
 * Rozmiary plików mierzy przy buildzie `scripts/zmierz-pliki.mjs`
 * (→ `data/pliki.generated.json`). Dzięki temu ten moduł nie sięga do systemu
 * plików w czasie renderowania: strona jest statyczna i zachowuje się tak samo
 * lokalnie, jak w Workerze na Cloudflare.
 *
 * Dokument bez pliku nie trafia na stronę (żadnych linków 404) — build wypisuje
 * wtedy ostrzeżenie z listą braków.
 */

import rozmiaryPlikow from "@/data/pliki.generated.json";
import { dokumenty as wszystkieDokumenty, pliki, ui, type Dokument } from "@/data/tresci";

/** Ścieżka do polityki prywatności — struktura serwisu, nie treść. */
const SCIEZKA_POLITYKI = "/polityka-prywatnosci";

/** Grupa RODO ma stały link na stronę, nie plik — dlatego pokazujemy ją zawsze. */
const GRUPA_Z_LINKIEM = "rodo";

const rozmiary = rozmiaryPlikow.rozmiary as Record<string, number>;

export interface DokumentDoPobrania extends Dokument {
  /** Adres publiczny pliku (`/pliki/...`) */
  sciezka: string;
  /** Typ z rozszerzenia, wielkimi literami — „PDF", „DOC" */
  typ: string;
  /** Rozmiar dla rodzica — „240 kB", „1.2 MB" */
  rozmiar: string;
  /** Pełna treść linku dla czytnika ekranu (nie samo „Pobierz") */
  etykietaPobrania: string;
}

export interface LinkNaStrone {
  href: string;
  nazwa: string;
  opis: string;
}

export interface GrupaDokumentow {
  id: string;
  naglowek: string;
  dokumenty: DokumentDoPobrania[];
  /** Pozycja, która jest stroną, a nie plikiem do pobrania (RODO) */
  link: LinkNaStrone | null;
}

function czytelnyRozmiar(bajty: number): string {
  const kb = bajty / 1024;
  return kb < 1024 ? `${Math.max(1, Math.round(kb))} kB` : `${(kb / 1024).toFixed(1)} MB`;
}

function opisz(dokument: Dokument): DokumentDoPobrania | null {
  const bajty = rozmiary[dokument.plik];
  if (bajty === undefined) return null; // brak pliku → nie renderujemy

  const typ = (dokument.plik.split(".").pop() ?? "").toUpperCase();
  const rozmiar = czytelnyRozmiar(bajty);

  return {
    ...dokument,
    sciezka: `/pliki/${dokument.plik}`,
    typ,
    rozmiar,
    etykietaPobrania: ui.pliki.pobierzAria
      .replace("{nazwa}", dokument.nazwa)
      .replace("{typ}", typ)
      .replace("{rozmiar}", rozmiar),
  };
}

const dostepne: DokumentDoPobrania[] = wszystkieDokumenty
  .map(opisz)
  .filter((d): d is DokumentDoPobrania => d !== null);

/** Kafle „Najczęściej pobierane" — opis z Excela wygrywa nad opisem z listy. */
export const wyroznioneDokumenty: DokumentDoPobrania[] = pliki.wyroznione.lista
  .map((kafel) => {
    const dokument = dostepne.find((d) => d.id === kafel.id);
    return dokument ? { ...dokument, opis: kafel.opis } : null;
  })
  .filter((d): d is DokumentDoPobrania => d !== null);

/** Grupy w kolejności z Excela; grupa bez ani jednej pozycji nie jest zwracana. */
export const grupyDokumentow: GrupaDokumentow[] = pliki.grupy
  .map((grupa) => ({
    id: grupa.id,
    naglowek: grupa.naglowek,
    dokumenty: dostepne.filter((d) => d.grupa === grupa.id),
    link:
      grupa.id === GRUPA_Z_LINKIEM
        ? {
            href: SCIEZKA_POLITYKI,
            nazwa: ui.linki.politykaPrywatnosci,
            opis: pliki.linkPolityki.opis,
          }
        : null,
  }))
  .filter((grupa) => grupa.dokumenty.length > 0 || grupa.link !== null);

/** Etykieta przycisku pobierania z typem pliku („Pobierz PDF"). */
export function etykietaPrzycisku(typ: string): string {
  return ui.pliki.pobierzTyp.replace("{typ}", typ);
}

/** Podpis daty aktualizacji („aktualizacja: 03.2026"). */
export function etykietaAktualizacji(data: string): string {
  return ui.pliki.aktualizacja.replace("{data}", data);
}
