// Dokłada do plików Excela w `../docs/` wiersze dla NOWYCH kluczy z
// `scripts/tresci-meta.json` (np. po dopisaniu strony). To `npm run tresci:reset-excel`.
// Niczego nie nadpisuje ani nie usuwa: istniejące teksty, odpowiedzi i statusy zostają.
// Nowy wiersz trafia na koniec właściwej zakładki (`zakladkaDla` w lib-arkusz.mjs):
// zdjęcia do zdjecia-do-zebrania, dokumenty do pliki-do-zebrania, reszta do tresci-aplikacji.
// Opcjonalne pola wpisu w meta: `zakladka`, `pytanie`, `pilnosc` (Konieczne | Ważne | Może poczekać).
// Te pliki muszą być zamknięte w Excelu.
import { naglowek, nazwaPliku, wczytajArkusze, wczytajMeta, wiersze, zakladkaDla } from "./lib-arkusz.mjs";

const arkusze = await wczytajArkusze();
const obecne = wiersze(arkusze);
const zmienione = new Set();
const klucze = new Set(obecne.map((w) => w.klucz));
const nowe = wczytajMeta().filter((m) => !klucze.has(m.klucz));
if (nowe.length === 0) {
  console.log("Arkusze są kompletne — nie ma nowych kluczy do dołożenia.");
  process.exit(0);
}

/** Podpis zdjęcia galerii trafia tam, gdzie jego plik — placówkę zna tylko `src`. */
const meta = new Map(wczytajMeta().map((m) => [m.klucz, m]));
const wartoscObok = (m) => String(meta.get(m.klucz.replace(/\.opis$/, ".src"))?.wartosc ?? m.wartosc ?? "");

for (const m of nowe) {
  const cel = zakladkaDla(m.klucz, wartoscObok(m));
  const { plik } = cel;
  const nazwa = m.zakladka ?? cel.zakladka;
  const ws = arkusze.find((a) => a.plik === plik).wb.getWorksheet(nazwa);
  zmienione.add(plik);
  if (!ws) throw new Error(`Brak zakładki „${nazwa}" dla klucza ${m.klucz}`);
  const { kol } = naglowek(ws);
  const ostatni = ws.rowCount;
  const wzor = ws.getRow(ostatni);
  const row = ws.getRow(ostatni + 1);
  for (let c = 1; c <= kol.typ; c++) row.getCell(c).style = { ...wzor.getCell(c).style };
  row.getCell(kol.miejsce).value = m.etykieta;
  row.getCell(kol.tekst).value =
    m.typ === "boolean" ? (String(m.wartosc) === "true" ? "tak" : "nie")
    : m.typ === "number" ? Number(m.wartosc)
    : m.typ === "null" ? null
    : String(m.wartosc ?? "");
  row.getCell(kol.status).value = m.status;
  row.getCell(kol.klucz).value = m.klucz;
  row.getCell(kol.typ).value = m.typ;
  if (m.pytanie) {
    const numery = obecne.filter((w) => w.plik === plik && w.zakladka === nazwa).map((w) => Number(w.numer) || 0);
    const nr = Math.max(0, ...numery) + 1;
    obecne.push({ plik, zakladka: nazwa, numer: String(nr) });
    row.getCell(kol.nr).value = nr;
    row.getCell(kol.pytanie).value = m.pytanie;
    row.getCell(kol.pilnosc).value = m.pilnosc ?? "Ważne";
  }
  row.hidden = false;
  row.commit();
  console.log(`  + ${nazwaPliku(plik)} → ${nazwa}, wiersz ${ostatni + 1}: ${m.klucz}`);
}
for (const { plik, wb } of arkusze) if (zmienione.has(plik)) await wb.xlsx.writeFile(plik);
console.log(`Dołożono ${nowe.length} wierszy. Teraz uruchom: npm run tresci`);
