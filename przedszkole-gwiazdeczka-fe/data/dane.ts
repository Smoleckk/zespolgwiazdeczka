/**
 * FAKTY — dane, których nie wolno nam wymyślić (adresy, telefony, godziny, ceny,
 * plan dnia, FAQ, zdjęcia, dane rejestrowe).
 *
 * ŹRÓDŁO PRAWDY TO EXCEL, nie ten plik. Wszystkie wartości pochodzą z
 * `data/tresci.generated.json`, który generuje skrypt `npm run tresci`
 * z trzech plików Excela w `../docs/` (teksty, zdjęcia, dokumenty; kolumna
 * „Tekst na stronie"). Tutaj zostaje wyłącznie STRUKTURA: typy, interfejsy i
 * funkcje pomocnicze. Żaden tekst nie jest tu wpisany na sztywno.
 *
 * Aby zmienić fakt: edytuj Excel → `npm run tresci`. Status każdego faktu
 * (DO UZUPEŁNIENIA / PRZYKŁADOWE / GOTOWE) też żyje w Excelu i blokuje
 * wdrożenie, dopóki nie jest GOTOWE (`npm run sprawdz-podzial`).
 */

import gen from "./tresci.generated.json";

/* ---------------------------------------------------------------- */
/* Typy i interfejsy (struktura — nie zawiera treści)                */
/* ---------------------------------------------------------------- */

export type TypPlacowki = "przedszkole" | "zlobek" | "przedszkole-i-zlobek";

export interface Placowka {
  slug: string;
  nazwa: string;
  miasto: string;
  typ: TypPlacowki | null;
  adres: string;
  telefon: string;
  email: string;
  godzinyOtwarcia: string;
  rokOtwarcia: string;
  liczbaGrup: string;
  geo: { lat: number; lng: number } | null;
  opis: string[];
  wyroznikiLokalne: string[];
  dojazd: string;
  zdjecia: { karta: string | null; budynek: string | null; wnetrze: string | null };
}

export interface ZdjecieGalerii {
  placowka: string;
  opis: string;
  src: string | null;
}

/**
 * Dokument ze strony „Pliki do pobrania". `plik` to nazwa pliku w
 * `public/pliki/` — rozmiar i typ wyliczamy z niego przy buildzie
 * (`lib/pliki.ts`), a nie wpisujemy do Excela.
 */
export interface Dokument {
  id: string;
  nazwa: string;
  opis: string;
  grupa: string;
  plik: string;
  aktualizacja: string;
}

const d = gen.dane;

/* ---------------------------------------------------------------- */
/* 1. Placówki                                                       */
/* ---------------------------------------------------------------- */

/**
 * W Excelu współrzędne to jedna komórka „szerokość,długość" (tak jak kopiuje
 * się je z Google Maps). Pusta komórka = jeszcze ich nie znamy → `null`,
 * a mapa pokazuje placeholder zamiast embeda.
 */
function parsujGeo(wartosc: unknown): Placowka["geo"] {
  if (typeof wartosc !== "string") return null;
  const [lat, lng] = wartosc.split(",").map((cz) => Number(cz.trim()));
  return Number.isFinite(lat) && Number.isFinite(lng) ? { lat, lng } : null;
}

type PlacowkaZExcela = Omit<Placowka, "geo"> & { geo: string };

export const placowki: Placowka[] = (
  d.placowki as unknown as PlacowkaZExcela[]
).map((p) => ({ ...p, geo: parsujGeo(p.geo) }));

export function getPlacowka(slug: string): Placowka | undefined {
  return placowki.find((p) => p.slug === slug);
}

/* ---------------------------------------------------------------- */
/* 2. Kontakt i dane rejestrowe sieci                                */
/* ---------------------------------------------------------------- */

export const DO_UZUPELNIENIA = d.DO_UZUPELNIENIA;

/** Czy wartość jest jeszcze placeholderem (nie linkujemy tel:/mailto: do placeholderów) */
export function jestPlaceholderem(wartosc: string): boolean {
  return wartosc.startsWith("[DO UZUPEŁNIENIA");
}

export const telefonGlowny = d.telefonGlowny;
export const emailGlowny = d.emailGlowny;
export const slugPlacowkiGlownej = d.slugPlacowkiGlownej;
export const daneFirmy = d.daneFirmy;
export const profileSpolecznosciowe = d.profileSpolecznosciowe;
export const statystyki = d.statystyki;
export const osOtwarcia = d.osOtwarcia;

/* ---------------------------------------------------------------- */
/* 3. Oferta — przedszkole                                           */
/* ---------------------------------------------------------------- */

export const przedszkoleWiekIGodziny = d.przedszkoleWiekIGodziny;
export const odznakaNaboru = d.odznakaNaboru;
export const wyzywieniePrzedszkole = d.wyzywieniePrzedszkole;
export const planDniaPrzedszkole = d.planDniaPrzedszkole;
export const zajeciaDodatkowe = d.zajeciaDodatkowe;
export const faqPrzedszkole = d.faqPrzedszkole;

/* ---------------------------------------------------------------- */
/* 4. Oferta — żłobek                                                */
/* ---------------------------------------------------------------- */

export const zlobekWiekIGodziny = d.zlobekWiekIGodziny;
export const wyzywienieZlobek = d.wyzywienieZlobek;
export const grupyZlobek = d.grupyZlobek;
export const raportDnia = d.raportDnia;
export const krokiAdaptacji = d.krokiAdaptacji;
export const planDniaZlobek = d.planDniaZlobek;
export const dofinansowania = d.dofinansowania;
export const faqZlobek = d.faqZlobek;

/* ---------------------------------------------------------------- */
/* 5. Rekrutacja                                                     */
/* ---------------------------------------------------------------- */

export const zasadyNaboru = d.zasadyNaboru;
export const krokiRekrutacji = d.krokiRekrutacji;
export const komunikatSukcesuRekrutacja = d.komunikatSukcesuRekrutacja;
export const faqRekrutacja = d.faqRekrutacja;

/* ---------------------------------------------------------------- */
/* 6. Kontakt                                                        */
/* ---------------------------------------------------------------- */

export const dyzurTelefoniczny = d.dyzurTelefoniczny;
export const komunikatSukcesuKontakt = d.komunikatSukcesuKontakt;

/* ---------------------------------------------------------------- */
/* 7. Zdjęcia                                                        */
/* ---------------------------------------------------------------- */

export const zdjeciaStron = d.zdjeciaStron;
export const zdjeciaGalerii = d.zdjeciaGalerii as unknown as ZdjecieGalerii[];

/* ---------------------------------------------------------------- */
/* 8. Polityka prywatności — dane administratora                     */
/* ---------------------------------------------------------------- */

export const administratorDanych = d.administratorDanych;

/* ---------------------------------------------------------------- */
/* 9. Pliki do pobrania — lista dokumentów                           */
/* ---------------------------------------------------------------- */

export const dokumenty = d.pliki as unknown as Dokument[];
