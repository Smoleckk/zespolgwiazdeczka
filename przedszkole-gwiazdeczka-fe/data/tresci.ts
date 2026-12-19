/**
 * COPY — teksty serwisu (nagłówki, akapity, etykiety, komunikaty).
 *
 * ŹRÓDŁO PRAWDY TO EXCEL, nie ten plik. Literały pochodzą z
 * `data/tresci.generated.json` (kolumna „Tekst na stronie"
 * w `../docs/tresci-aplikacji.xlsx`), a fakty są wstrzykiwane referencją z
 * `dane.ts` — dzięki temu żaden fakt nie jest tu zduplikowany i nic nie jest
 * wpisane na sztywno. W kodzie zostaje tylko STRUKTURA strony i logika.
 *
 * Aby zmienić tekst: edytuj Excel → `npm run tresci`.
 *
 * Ten plik jest jedynym punktem wejścia dla stron i komponentów: re-eksportuje
 * `dane.ts`, więc w kodzie nadal importujesz wszystko z `@/data/tresci`.
 */

import gen from "./tresci.generated.json";
import {
  administratorDanych,
  daneFirmy,
  dofinansowania,
  dyzurTelefoniczny,
  DO_UZUPELNIENIA,
  faqPrzedszkole,
  faqRekrutacja,
  faqZlobek,
  grupyZlobek,
  komunikatSukcesuKontakt,
  komunikatSukcesuRekrutacja,
  krokiAdaptacji,
  krokiRekrutacji,
  odznakaNaboru,
  osOtwarcia,
  planDniaPrzedszkole,
  planDniaZlobek,
  profileSpolecznosciowe,
  przedszkoleWiekIGodziny,
  raportDnia,
  statystyki,
  type TypPlacowki,
  wyzywieniePrzedszkole,
  wyzywienieZlobek,
  zajeciaDodatkowe,
  zasadyNaboru,
  zlobekWiekIGodziny,
} from "./dane";

/** Wszystkie fakty dostępne dalej pod `@/data/tresci` — patrz `data/dane.ts`. */
export * from "./dane";

/** Literały copy (bez faktów) — z Excela przez generated.json. */
const c = gen.tresci;
/** Tablice tekstów zwracanych przez funkcje etykiet. */
const f = gen.funkcje;

/* ------------------------------------------------------------------ */
/* Etykiety wyliczane z typu placówki                                   */
/* ------------------------------------------------------------------ */

/** Etykieta typu placówki do badge'y; null → widoczny placeholder */
export function etykietaTypu(typ: TypPlacowki | null): string {
  return typ ? f.etykietaTypu[typ] : DO_UZUPELNIENIA;
}

/** Etykieta typu małą literą — do zdań i H1 („— przedszkole i żłobek") */
export function etykietaTypuOpisowa(typ: TypPlacowki | null): string {
  return typ ? f.etykietaTypuOpisowa[typ] : DO_UZUPELNIENIA;
}

/** Zakres wieku wynikający z typu placówki (pasek szybkich informacji) */
export function zakresWieku(typ: TypPlacowki | null): string {
  return typ ? f.zakresWieku[typ] : DO_UZUPELNIENIA;
}

/** Sama ulica z adresu (bez kodu i miasta) — do title'a SEO */
export function ulicaZAdresu(adres: string): string {
  return adres.split(",")[0].trim();
}

/* ------------------------------------------------------------------ */
/* Treści wspólne                                                      */
/* ------------------------------------------------------------------ */

export const stopka = c.stopka;
export const ctaKoncowe = c.ctaKoncowe;

/* ------------------------------------------------------------------ */
/* Strona główna                                                       */
/* ------------------------------------------------------------------ */

export const stronaGlowna = {
  ...c.stronaGlowna,
  paskZaufania: [
    { wartosc: statystyki.odRoku, etykieta: c.stronaGlowna.paskZaufania[0].etykieta },
    { wartosc: statystyki.liczbaPlacowek, etykieta: c.stronaGlowna.paskZaufania[1].etykieta },
    { wartosc: statystyki.liczbaWychowankow, etykieta: c.stronaGlowna.paskZaufania[2].etykieta },
    { wartosc: statystyki.liczbaOpiekunow, etykieta: c.stronaGlowna.paskZaufania[3].etykieta },
  ],
};

/* ------------------------------------------------------------------ */
/* O nas                                                               */
/* ------------------------------------------------------------------ */

export const oNas = {
  ...c.oNas,
  historia: { ...c.oNas.historia, osOtwarcia },
};

/* ------------------------------------------------------------------ */
/* Nasze placówki — lista                                              */
/* ------------------------------------------------------------------ */

export const placowkiLista = c.placowkiLista;

/* ------------------------------------------------------------------ */
/* Podstrona placówki (copy wspólne)                                   */
/* ------------------------------------------------------------------ */

export const placowkaStrona = c.placowkaStrona;

/* ------------------------------------------------------------------ */
/* Oferta — przedszkole                                                */
/* ------------------------------------------------------------------ */

export const ofertaPrzedszkole = {
  ...c.ofertaPrzedszkole,
  hero: {
    ...c.ofertaPrzedszkole.hero,
    odznaka: odznakaNaboru,
    podtytul: przedszkoleWiekIGodziny,
  },
  oferta: {
    ...c.ofertaPrzedszkole.oferta,
    wyzywienie: { ...c.ofertaPrzedszkole.oferta.wyzywienie, opis: wyzywieniePrzedszkole },
  },
  planDnia: { ...c.ofertaPrzedszkole.planDnia, lista: planDniaPrzedszkole },
  zajeciaDodatkowe: { ...c.ofertaPrzedszkole.zajeciaDodatkowe, lista: zajeciaDodatkowe },
  faq: { ...c.ofertaPrzedszkole.faq, lista: faqPrzedszkole },
};

/* ------------------------------------------------------------------ */
/* Oferta — żłobek                                                     */
/* ------------------------------------------------------------------ */

export const ofertaZlobek = {
  ...c.ofertaZlobek,
  hero: {
    ...c.ofertaZlobek.hero,
    odznaka: odznakaNaboru,
    podtytul: zlobekWiekIGodziny,
  },
  oferta: {
    ...c.ofertaZlobek.oferta,
    lista: c.ofertaZlobek.oferta.lista.map((it, i) =>
      i === 0
        ? { ...it, opis: grupyZlobek }
        : i === 4
          ? { ...it, opis: wyzywienieZlobek }
          : i === 5
            ? { ...it, opis: raportDnia }
            : it,
    ),
  },
  adaptacja: { ...c.ofertaZlobek.adaptacja, kroki: krokiAdaptacji },
  planDnia: { ...c.ofertaZlobek.planDnia, lista: planDniaZlobek },
  cennik: {
    ...c.ofertaZlobek.cennik,
    dofinansowania: { ...c.ofertaZlobek.cennik.dofinansowania, ...dofinansowania },
  },
  faq: { ...c.ofertaZlobek.faq, lista: faqZlobek },
};

/* ------------------------------------------------------------------ */
/* Rekrutacja                                                          */
/* ------------------------------------------------------------------ */

export const rekrutacja = {
  ...c.rekrutacja,
  hero: { ...c.rekrutacja.hero, podtytul: zasadyNaboru },
  kroki: { ...c.rekrutacja.kroki, lista: krokiRekrutacji },
  formularz: { ...c.rekrutacja.formularz, komunikatSukcesu: komunikatSukcesuRekrutacja },
  faq: { ...c.rekrutacja.faq, lista: faqRekrutacja },
};

/* ------------------------------------------------------------------ */
/* Pytania i odpowiedzi (zbiorcze FAQ)                                 */
/* ------------------------------------------------------------------ */

/**
 * Zbiorczy widok wszystkich sekcji FAQ z serwisu (spec: `docs/strony/faq.md`).
 * Pytania NIE są tu kopiowane — wstrzykujemy je referencją z `dane.ts`, więc
 * nowe pytanie dodane w Excelu pojawia się i na stronie tematycznej, i tutaj.
 * Kotwice (`id`) i adresy stron to struktura, nie treść — dlatego są w kodzie.
 */
export const faq = {
  ...c.faq,
  grupy: [
    { id: "zapisy", href: "/rekrutacja", lista: faqRekrutacja },
    { id: "przedszkole", href: "/oferta/przedszkole", lista: faqPrzedszkole },
    { id: "zlobek", href: "/oferta/zlobek", lista: faqZlobek },
  ].map((grupa, i) => ({ ...grupa, ...c.faq.grupy[i] })),
};

/** Wszystkie pytania serwisu w jednej tablicy — do JSON-LD `FAQPage`. */
export const wszystkiePytania = faq.grupy.flatMap((g) => g.lista);

/* ------------------------------------------------------------------ */
/* Galeria                                                             */
/* ------------------------------------------------------------------ */

export const galeria = c.galeria;

/** Strona 404. */
export const nieZnaleziono = c.nieZnaleziono;

/* ------------------------------------------------------------------ */
/* Kontakt                                                             */
/* ------------------------------------------------------------------ */

export const kontakt = {
  ...c.kontakt,
  hero: { ...c.kontakt.hero, podtytul: dyzurTelefoniczny },
  daneFirmy: { ...c.kontakt.daneFirmy, ...daneFirmy },
  social: { ...c.kontakt.social, profile: profileSpolecznosciowe },
  formularz: { ...c.kontakt.formularz, komunikatSukcesu: komunikatSukcesuKontakt },
};

/* ------------------------------------------------------------------ */
/* Pliki do pobrania                                                   */
/* ------------------------------------------------------------------ */

/**
 * Copy strony; sama lista dokumentów to FAKTY (`dokumenty` z `dane.ts`).
 * Rozmiar i typ pliku dokłada `lib/pliki.ts` przy buildzie — tu nie ma nic
 * zależnego od systemu plików, bo ten moduł importują też komponenty klienckie.
 */
export const pliki = c.pliki;

/* ------------------------------------------------------------------ */
/* Polityka prywatności                                                */
/* ------------------------------------------------------------------ */

/** Wstawia dane administratora w szablony akapitów (tokeny {…} z Excela). */
function wypelnij(tpl: string): string {
  return tpl
    .replace("{DO_UZUPELNIENIA}", DO_UZUPELNIENIA)
    .replace("{administrator.dane}", administratorDanych.dane)
    .replace("{administrator.iod}", administratorDanych.iod)
    .replace("{administrator.okresPrzechowywania}", administratorDanych.okresPrzechowywania)
    .replace("{administrator.cookies}", administratorDanych.cookies);
}

export const politykaPrywatnosci = {
  ...c.politykaPrywatnosci,
  ostrzezenie: wypelnij(c.politykaPrywatnosci.ostrzezenie),
  sekcje: c.politykaPrywatnosci.sekcje.map((s) => ({
    ...s,
    akapity: s.akapity.map(wypelnij),
  })),
};

/* ------------------------------------------------------------------ */
/* Komunikaty formularza                                               */
/* ------------------------------------------------------------------ */

export const formularzKomunikaty = c.formularzKomunikaty;

/* ------------------------------------------------------------------ */
/* SEO — tytuły/opisy metadata i nazwy do JSON-LD                       */
/* ------------------------------------------------------------------ */

export const seo = c.seo;

/* ------------------------------------------------------------------ */
/* INTERFEJS — nawigacja, stopka, przyciski, aria, etykiety wspólne    */
/* ------------------------------------------------------------------ */

export const ui = c.ui;
