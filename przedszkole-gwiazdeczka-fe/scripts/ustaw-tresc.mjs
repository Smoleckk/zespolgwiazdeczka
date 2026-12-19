// Ustawia wartość (i status) tekstu po KLUCZU w jednym z trzech plików z ../docs/
// (tresci-aplikacji, zdjecia-do-zebrania, pliki-do-zebrania) — plik znajduje sam.
// Zmienia kolumny „Tekst na stronie" i „Status"; odpowiedzi administracji nie rusza.
// Używa go /uzupelnij-dane. Te pliki muszą być zamknięte w Excelu.
//
//   node scripts/ustaw-tresc.mjs "klucz=wartość" ["klucz2=wartość2" ...]
//   node scripts/ustaw-tresc.mjs --status "PRZYKŁADOWE (do potwierdzenia)" "klucz=wartość"
//
// Domyślny status ustawianych faktów: GOTOWE (wpisujemy prawdziwą, potwierdzoną daną).
// Po zapisie NIE regeneruje JSON-a — uruchom osobno: npm run tresci
import { POLE_DOKUMENTU, POLE_ZDJECIA, STATUSY, wczytajArkusze, wiersze as czytajWiersze } from "./lib-arkusz.mjs";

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

if (!STATUSY.includes(status)) {
  console.error(`Nieznany status „${status}". Dozwolone: ${STATUSY.join(" | ")}`);
  process.exit(1);
}

const arkusze = await wczytajArkusze();
const wgKlucza = new Map(czytajWiersze(arkusze).filter((w) => w.klucz).map((w) => [w.klucz, w]));

const zmienione = [];
const zmienionePliki = new Set();
const brakujace = [];
for (const [klucz, wartosc] of pary) {
  const w = wgKlucza.get(klucz);
  if (!w) { brakujace.push(klucz); continue; }
  w.komorkaTekstu.value = wartosc; // kolumna „Tekst na stronie"
  zmienionePliki.add(w.plik);
  const zPliku = POLE_ZDJECIA.test(klucz) || POLE_DOKUMENTU.test(klucz); // status wynika z pliku w public/
  const zeStatusem = !zPliku && (klucz.startsWith("dane.") || !!w.pytanie);
  if (zeStatusem) w.row.getCell(w.kol.status).value = status;
  zmienione.push(`${klucz} = ${JSON.stringify(wartosc)}${zeStatusem ? ` [${status}]` : ""}`);
}

for (const { plik, wb } of arkusze) if (zmienionePliki.has(plik)) await wb.xlsx.writeFile(plik);

console.log(`Zmieniono ${zmienione.length} wartości:`);
for (const z of zmienione) console.log("  •", z);
if (brakujace.length) {
  console.error(`\n✗ Nie znaleziono kluczy (sprawdź pisownię w arkuszu):`);
  for (const b of brakujace) console.error("   •", b);
}
console.log(zmienione.length ? "\nTeraz uruchom: npm run tresci" : "");
if (brakujace.length) process.exit(1);
