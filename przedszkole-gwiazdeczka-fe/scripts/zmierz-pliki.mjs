// ROZMIARY PLIKÓW DO POBRANIA: public/pliki/ → data/pliki.generated.json
// To jest `npm run pliki`; odpala się też w `prebuild`, więc build zawsze podaje
// rodzicowi prawdziwy rozmiar pliku (nie wpisujemy go ręcznie do Excela — po
// pierwszej aktualizacji dokumentu rozjechałby się z rzeczywistością).
//
// Dokument zapowiedziany w Excelu, którego nie ma w public/pliki/, NIE dostaje
// wpisu → strona /pliki go nie renderuje (zero linków 404), a build ostrzega.
import { existsSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const KATALOG = "public/pliki";
const WYJSCIE = "data/pliki.generated.json";

const gen = JSON.parse(readFileSync("data/tresci.generated.json", "utf8"));
const dokumenty = gen.dane?.pliki ?? [];

const rozmiary = {};
const brakujace = [];

for (const d of dokumenty) {
  const sciezka = join(KATALOG, d.plik);
  if (!existsSync(sciezka)) {
    brakujace.push(d);
    continue;
  }
  rozmiary[d.plik] = statSync(sciezka).size;
}

writeFileSync(WYJSCIE, JSON.stringify({ rozmiary }, null, 2) + "\n", "utf8");

console.log(`✓ ${WYJSCIE} (${Object.keys(rozmiary).length} z ${dokumenty.length} dokumentów ma plik)`);

if (brakujace.length > 0) {
  console.warn(`\n⚠ Brak ${brakujace.length} plików w ${KATALOG}/ — te dokumenty NIE pojawią się na /pliki:`);
  for (const d of brakujace) console.warn(`   • ${d.plik} („${d.nazwa}")`);
  console.warn("  Wrzuć pliki od dyrekcji do public/pliki/ (albo na czas developmentu: npm run pliki:atrapy).\n");
}
