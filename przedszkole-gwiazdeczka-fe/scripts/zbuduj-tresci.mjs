// GENERATOR: docs/tresci-aplikacji.xlsx → data/tresci.generated.json
// To jest `npm run tresci`. Czyta arkusz „Treści", odtwarza strukturę
// { dane, tresci, funkcje } i zapisuje plik czytany przez aplikację.
// Dodatkowo zapisuje raport statusów (data/tresci.status.json) i — z flagą
// --sprawdz — zwraca kod 1, jeśli któryś FAKT nie ma statusu GOTOWE.
import ExcelJS from "exceljs";
import { writeFileSync } from "node:fs";
import { rozwin } from "./lib-plaskie.mjs";

const PLIK = "docs/tresci-aplikacji.xlsx";
const bramka = process.argv.includes("--sprawdz");

const wb = new ExcelJS.Workbook();
await wb.xlsx.readFile(PLIK);
const ws = wb.getWorksheet("Treści");
if (!ws) throw new Error(`Brak arkusza „Treści" w ${PLIK}`);

function tekst(cell) {
  const v = cell?.value;
  if (v == null) return "";
  if (typeof v === "object" && "richText" in v) return v.richText.map((t) => t.text).join("");
  if (typeof v === "object" && "text" in v) return String(v.text);
  return String(v);
}

const plaskie = {};
const faktyStatus = [];
let wierszy = 0;

ws.eachRow((row, nr) => {
  if (nr === 1) return; // nagłówek
  const klucz = tekst(row.getCell(3)).trim();
  if (!klucz) return;
  const status = tekst(row.getCell(5)).trim();
  const surowa = row.getCell(6).value;
  const typ = tekst(row.getCell(7)).trim();

  let wartosc;
  switch (typ) {
    case "number": wartosc = Number(surowa); break;
    case "boolean": wartosc = surowa === true || surowa === "true" || surowa === "PRAWDA"; break;
    case "null": wartosc = null; break;
    default: wartosc = surowa == null ? "" : (typeof surowa === "object" ? tekst(row.getCell(6)) : String(surowa));
  }
  plaskie[klucz] = wartosc;
  wierszy++;

  // dane.DO_UZUPELNIENIA to stała techniczna (sentinel), nie fakt do potwierdzenia
  if (klucz.startsWith("dane.") && klucz !== "dane.DO_UZUPELNIENIA")
    faktyStatus.push({ klucz, etykieta: tekst(row.getCell(4)), status });
});

const drzewo = rozwin(plaskie);
const gen = { dane: drzewo.dane, tresci: drzewo.tresci, funkcje: drzewo.funkcje };
writeFileSync("data/tresci.generated.json", JSON.stringify(gen, null, 2) + "\n", "utf8");

// Raport statusów
const grupy = { "DO UZUPEŁNIENIA": [], "PRZYKŁADOWE (do potwierdzenia)": [], GOTOWE: [], INNE: [] };
for (const f of faktyStatus) (grupy[f.status] ?? grupy.INNE).push(f);
const doPoprawy = [...grupy["DO UZUPEŁNIENIA"], ...grupy["PRZYKŁADOWE (do potwierdzenia)"], ...grupy.INNE];
const podsumowanie = {
  wygenerowano: new Date().toISOString(),
  wierszy,
  fakty: faktyStatus.length,
  doUzupelnienia: grupy["DO UZUPEŁNIENIA"].length,
  przykladowe: grupy["PRZYKŁADOWE (do potwierdzenia)"].length,
  gotowe: grupy.GOTOWE.length,
};
writeFileSync("data/tresci.status.json", JSON.stringify({ podsumowanie, doPoprawy }, null, 2) + "\n", "utf8");

console.log(`✓ data/tresci.generated.json (${wierszy} wartości)`);
console.log(`  Fakty: ${podsumowanie.gotowe} GOTOWE · ${podsumowanie.przykladowe} przykładowe · ${podsumowanie.doUzupelnienia} do uzupełnienia`);

if (bramka && doPoprawy.length > 0) {
  console.error(`\n✗ BRAMKA: ${doPoprawy.length} faktów nie jest jeszcze GOTOWE — nie wdrażaj. Przykłady:`);
  for (const f of doPoprawy.slice(0, 15)) console.error(`   • [${f.status}] ${f.klucz} (${f.etykieta})`);
  if (doPoprawy.length > 15) console.error(`   … i ${doPoprawy.length - 15} więcej (patrz data/tresci.status.json)`);
  process.exit(1);
}
