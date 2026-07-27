// Ustawia wartość (i status) tekstu w arkuszu docs/tresci-aplikacji.xlsx po KLUCZU.
// Używa go /uzupelnij-dane do wpisywania prawdziwych faktów bez ręcznego klikania.
//
//   node scripts/ustaw-tresc.mjs "klucz=wartość" ["klucz2=wartość2" ...]
//   node scripts/ustaw-tresc.mjs --status "PRZYKŁADOWE (do potwierdzenia)" "klucz=wartość"
//
// Domyślny status ustawianych faktów: GOTOWE (wpisujemy prawdziwą, potwierdzoną daną).
// Po zapisie NIE regeneruje JSON-a — uruchom osobno: npm run tresci
import ExcelJS from "exceljs";

const PLIK = "docs/tresci-aplikacji.xlsx";
const args = process.argv.slice(2);

let status = "GOTOWE";
const pary = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--status") { status = args[++i]; continue; }
  const eq = args[i].indexOf("=");
  if (eq === -1) { console.error(`Pomijam (brak "="): ${args[i]}`); continue; }
  pary.push([args[i].slice(0, eq).trim(), args[i].slice(eq + 1)]);
}
if (pary.length === 0) {
  console.error('Użycie: node scripts/ustaw-tresc.mjs "klucz=wartość" [...] [--status "..."]');
  process.exit(1);
}

const wb = new ExcelJS.Workbook();
await wb.xlsx.readFile(PLIK);
const ws = wb.getWorksheet("Treści");
if (!ws) throw new Error('Brak arkusza „Treści"');

// indeks: klucz → numer wiersza
const wiersze = new Map();
ws.eachRow((row, nr) => {
  if (nr === 1) return;
  const k = row.getCell(3).value;
  if (k) wiersze.set(String(k).trim(), nr);
});

const zmienione = [];
const brakujace = [];
for (const [klucz, wartosc] of pary) {
  const nr = wiersze.get(klucz);
  if (!nr) { brakujace.push(klucz); continue; }
  const row = ws.getRow(nr);
  row.getCell(6).value = wartosc; // Wartość
  const faktem = klucz.startsWith("dane.");
  if (faktem) row.getCell(5).value = status; // Status tylko dla faktów
  zmienione.push(`${klucz} = ${JSON.stringify(wartosc)}${faktem ? ` [${status}]` : ""}`);
}

if (zmienione.length) await wb.xlsx.writeFile(PLIK);

console.log(`Zmieniono ${zmienione.length} wartości:`);
for (const z of zmienione) console.log("  •", z);
if (brakujace.length) {
  console.error(`\n✗ Nie znaleziono kluczy (sprawdź pisownię w arkuszu):`);
  for (const b of brakujace) console.error("   •", b);
}
console.log(zmienione.length ? "\nTeraz uruchom: npm run tresci" : "");
if (brakujace.length) process.exit(1);
