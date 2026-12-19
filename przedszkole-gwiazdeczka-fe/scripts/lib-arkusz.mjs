// Wspólny odczyt trzech plików wypełnianych przez administrację (główny `docs/`):
// teksty, zdjęcia i dokumenty. Wszystkie mają ten sam układ: zakładki z tym samym
// nagłówkiem (poza START) i każdy klucz dokładnie w jednym miejscu. Kolumny
// znajdujemy po NAZWIE, więc można je przestawiać i dodawać własne.
import ExcelJS from "exceljs";
import { readFileSync } from "node:fs";

// Ścieżki względem `przedszkole-gwiazdeczka-fe/`, skąd npm uruchamia skrypty.
export const TRESCI = "../docs/tresci-aplikacji.xlsx";
export const ZDJECIA = "../docs/zdjecia-do-zebrania.xlsx";
export const DOKUMENTY = "../docs/pliki-do-zebrania.xlsx";
export const META = "scripts/tresci-meta.json";
export const ZAKLADKA_TECHNICZNA = "Techniczne";
export const STATUSY = ["DO UZUPEŁNIENIA", "PRZYKŁADOWE (do potwierdzenia)", "GOTOWE"];

const NAGLOWKI = {
  nr: "Nr",
  miejsce: "Miejsce na stronie",
  tekst: ["Tekst na stronie", "Podpis i nazwa pliku"],
  pytanie: "Pytanie do administracji",
  odpowiedz: "Odpowiedź administracji",
  status: "Status",
  pilnosc: "Jak pilne",
  klucz: "Klucz",
  typ: "Typ",
};

/** Tekst komórki niezależnie od formatowania (rich text, link, formuła). */
export function tekstKomorki(cell) {
  const v = cell?.value;
  if (v == null) return "";
  if (typeof v === "object") {
    if ("richText" in v) return v.richText.map((t) => t.text).join("");
    if ("text" in v) return typeof v.text === "object" ? tekstKomorki({ value: v.text }) : String(v.text);
    if ("result" in v) return String(v.result ?? "");
  }
  return String(v);
}

/** Wszystkie trzy pliki jako [{ plik, wb }]. */
export async function wczytajArkusze() {
  const out = [];
  for (const plik of [TRESCI, ZDJECIA, DOKUMENTY]) {
    const wb = new ExcelJS.Workbook();
    await wb.xlsx.readFile(plik);
    out.push({ plik, wb });
  }
  return out;
}

/** Nazwa pliku do komunikatów, bez ścieżki. */
export const nazwaPliku = (plik) => plik.split("/").pop();

/** Numery kolumn i wiersz nagłówka zakładki albo `null`, gdy to nie zakładka z treścią. */
export function naglowek(ws) {
  for (let nr = 1; nr <= Math.min(10, ws.rowCount); nr++) {
    const kol = {};
    ws.getRow(nr).eachCell((cell, c) => {
      const nazwa = tekstKomorki(cell).trim().toLowerCase();
      for (const [id, n] of Object.entries(NAGLOWKI)) if ([n].flat().some((x) => x.toLowerCase() === nazwa)) kol[id] = c;
    });
    if (kol.klucz === undefined) continue;
    const brak = Object.keys(NAGLOWKI).filter((id) => kol[id] === undefined);
    if (brak.length) {
      throw new Error(`Zakładka „${ws.name}": brakuje kolumn ${brak.map((b) => `„${[NAGLOWKI[b]].flat()[0]}"`).join(", ")}`);
    }
    return { nr, kol };
  }
  return null;
}

/**
 * Wszystkie wiersze z kluczem lub pytaniem. Gdy jedno pytanie obejmuje kilka
 * tekstów, komórki pytania i odpowiedzi są scalone — ExcelJS zwraca wtedy
 * wartość scalonej komórki w każdym z wierszy.
 */
export function wiersze(arkusze) {
  const out = [];
  for (const { plik, ws } of arkusze.flatMap(({ plik, wb }) => wb.worksheets.map((ws) => ({ plik, ws })))) {
    const n = naglowek(ws);
    if (!n) continue;
    ws.eachRow((row, nr) => {
      if (nr <= n.nr) return;
      const t = (id) => tekstKomorki(row.getCell(n.kol[id])).trim();
      const klucz = t("klucz");
      const pytanie = t("pytanie");
      if (!klucz && !pytanie) return;
      out.push({
        plik, zakladka: ws.name, nr, row, kol: n.kol, klucz, pytanie,
        numer: t("nr"), miejsce: t("miejsce"), odpowiedz: t("odpowiedz"),
        status: t("status"), pilnosc: t("pilnosc"), typ: t("typ"),
        komorkaTekstu: row.getCell(n.kol.tekst),
      });
    });
  }
  return out;
}

const RANK = ["1.", "2.", "3.", "4.", "5."];
/** Manifest kluczy w stałej kolejności (od niej zależy kolejność w JSON-ie). */
export function wczytajMeta() {
  const rank = (m) => RANK.findIndex((r) => m.sekcja.startsWith(r));
  return JSON.parse(readFileSync(META, "utf8")).sort((a, b) => rank(a) - rank(b));
}

/** Pola ze ścieżką zdjęcia i z nazwą dokumentu — o ich gotowości decyduje plik w `public/`. */
export const POLE_ZDJECIA = /^dane\.(zdjeciaStron\.\w+|placowki\.\d+\.zdjecia\.\w+|zdjeciaGalerii\.\d+\.src)$/;
export const POLE_DOKUMENTU = /^dane\.pliki\.\d+\.plik$/;

/** Zakładka, do której należy klucz — używane przy dokładaniu nowych wierszy. */
const ZAKLADKI = [
  [/^dane\.placowki\.\d+\.slug$/, ZAKLADKA_TECHNICZNA],
  [/^dane\.(placowki|osOtwarcia)\.0\./, "Kraśnik"],
  [/^dane\.(placowki|osOtwarcia)\.1\./, "Kraśnik Fabryczny"],
  [/^dane\.(placowki|osOtwarcia)\.2\./, "Janów Lubelski"],
  [/^dane\.(placowki|osOtwarcia)\.3\./, "Wierzbica"],
  [/^tresci\.stronaGlowna\.|^dane\.statystyki\./, "Strona główna"],
  [/^tresci\.oNas\./, "O nas"],
  [/^tresci\.ofertaPrzedszkole\.|^dane\.(\w*Przedszkole|przedszkole\w*|zajeciaDodatkowe)(\.|$)/, "Przedszkole"],
  [/^tresci\.ofertaZlobek\.|^dane\.(\w*Zlobek|zlobek\w*|raportDnia|krokiAdaptacji|dofinansowania)(\.|$)/, "Żłobek"],
  [/^tresci\.rekrutacja\.|^dane\.(odznakaNaboru|zasadyNaboru|krokiRekrutacji|komunikatSukcesuRekrutacja)(\.|$)/, "Rekrutacja"],
  [/^tresci\.(kontakt|stopka)\.|^dane\.(telefonGlowny|emailGlowny|daneFirmy|profileSpolecznosciowe|dyzurTelefoniczny|komunikatSukcesuKontakt)(\.|$)/, "Kontakt"],
  [/^tresci\.faq\.|^dane\.faq/, "Pytania i odpowiedzi"],
  [/^tresci\.politykaPrywatnosci\.|^dane\.administratorDanych\./, "Polityka prywatności"],
];
// FAQ ma pierwszeństwo przed ogólnym wzorcem „…Przedszkole"/„…Zlobek".
const PLACOWKI = ["Kraśnik", "Kraśnik Fabryczny", "Janów Lubelski", "Wierzbica"];
export function zakladkaDla(klucz, wartosc = "") {
  if (POLE_ZDJECIA.test(klucz) || /^dane\.zdjeciaGalerii\.\d+\.opis$/.test(klucz)) {
    const nr = klucz.match(/^dane\.placowki\.(\d+)\./)?.[1];
    // Galeria: placówkę wskazuje nazwa pliku (np. krasnik-fabryczny-7.jpg).
    const slugi = ["krasnik", "krasnik-fabryczny", "janow-lubelski", "wierzbica"];
    const i = nr ?? slugi.findIndex((s) => new RegExp(`/galeria/${s}-\\d+\\.`).test(wartosc));
    return { plik: ZDJECIA, zakladka: PLACOWKI[i] ?? "Wspólne" };
  }
  if (/^dane\.pliki\.\d+\.(nazwa|opis|aktualizacja|plik)$/.test(klucz)) return { plik: DOKUMENTY, zakladka: "Dokumenty na stronie" };
  if (klucz.startsWith("dane.faq")) return { plik: TRESCI, zakladka: "Pytania i odpowiedzi" };
  return { plik: TRESCI, zakladka: ZAKLADKI.find(([re]) => re.test(klucz))?.[1] ?? ZAKLADKA_TECHNICZNA };
}
