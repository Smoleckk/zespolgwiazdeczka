// ATRAPY PDF do developmentu — `npm run pliki:atrapy`.
//
// Dyrekcja nie dostarczyła jeszcze dokumentów, a strona /pliki ma już wyglądać
// docelowo. Ten skrypt tworzy w `public/pliki/` po jednym pliku PDF na każdy
// dokument zapowiedziany w Excelu (sekcja FAKTY → `dane.pliki`). Każda atrapa ma
// na pierwszej stronie wielkim drukiem informację, że NIE jest prawdziwym
// dokumentem — gdyby przypadkiem trafiła na produkcję, widać to od razu.
//
// Prawdziwy plik od dyrekcji po prostu nadpisuje atrapę (ta sama nazwa).
// Istniejących plików skrypt NIE nadpisuje — chyba że dostanie `--nadpisz`.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const KATALOG = "public/pliki";
const nadpisz = process.argv.includes("--nadpisz");

/** WinAnsi w bazowym Helvetica nie ma polskich znaków — atrapa idzie bez ogonków. */
function bezOgonkow(tekst) {
  const z = { ą: "a", ć: "c", ę: "e", ł: "l", ń: "n", ó: "o", ś: "s", ź: "z", ż: "z" };
  return tekst.replace(/[ąćęłńóśźż]/g, (c) => z[c]).replace(/[ĄĆĘŁŃÓŚŹŻ]/g, (c) => z[c.toLowerCase()].toUpperCase());
}

const esc = (s) => s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");

/** Minimalny jednostronicowy PDF (A4) — tytuł + akapity, bez zależności. */
function zbudujPdf(tytul, linie) {
  const blok = (rozmiar, y, wysokoscLinii, teksty) =>
    `BT\n/F1 ${rozmiar} Tf\n60 ${y} Td\n${wysokoscLinii} TL\n` +
    teksty.map((t, i) => (i === 0 ? `(${esc(t)}) Tj\n` : `T*\n(${esc(t)}) Tj\n`)).join("") +
    "ET\n";

  const strumien = blok(20, 760, 28, [tytul]) + blok(11, 700, 18, linie);

  const obiekty = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
    `<< /Length ${Buffer.byteLength(strumien, "latin1")} >>\nstream\n${strumien}endstream`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsety = [];
  obiekty.forEach((tresc, i) => {
    offsety.push(Buffer.byteLength(pdf, "latin1"));
    pdf += `${i + 1} 0 obj\n${tresc}\nendobj\n`;
  });

  const startxref = Buffer.byteLength(pdf, "latin1");
  pdf += `xref\n0 ${obiekty.length + 1}\n0000000000 65535 f \n`;
  for (const o of offsety) pdf += `${String(o).padStart(10, "0")} 00000 n \n`;
  pdf += `trailer\n<< /Size ${obiekty.length + 1} /Root 1 0 R >>\nstartxref\n${startxref}\n%%EOF\n`;

  return Buffer.from(pdf, "latin1");
}

const gen = JSON.parse(readFileSync("data/tresci.generated.json", "utf8"));
const dokumenty = gen.dane?.pliki ?? [];
if (dokumenty.length === 0) {
  console.error("Brak listy dokumentów w data/tresci.generated.json (dane.pliki). Uruchom najpierw: npm run tresci");
  process.exit(1);
}

mkdirSync(KATALOG, { recursive: true });

let utworzone = 0;
let pominiete = 0;
for (const d of dokumenty) {
  const sciezka = join(KATALOG, d.plik);
  if (existsSync(sciezka) && !nadpisz) {
    pominiete++;
    continue;
  }
  writeFileSync(
    sciezka,
    zbudujPdf(bezOgonkow("ATRAPA - TO NIE JEST DOKUMENT"), [
      bezOgonkow(`Dokument: ${d.nazwa}`),
      "",
      bezOgonkow("Ten plik to atrapa wygenerowana na czas budowy strony, zeby lista"),
      bezOgonkow("dokumentow i rozmiary plikow dzialaly juz w developmencie."),
      "",
      bezOgonkow("NIE jest to dokument Przedszkola i Zlobka Gwiazdeczka i nie ma"),
      bezOgonkow("zadnej mocy prawnej. Nie wypelniaj go i nie drukuj."),
      "",
      bezOgonkow(`Zastap go plikiem od dyrekcji pod ta sama nazwa: ${d.plik}`),
      bezOgonkow("Wygenerowane przez scripts/atrapy-pdf.mjs"),
    ]),
  );
  utworzone++;
}

console.log(`✓ ${KATALOG}: ${utworzone} atrap PDF utworzonych, ${pominiete} pominiętych (plik już istnieje)`);
if (pominiete > 0 && !nadpisz) console.log("  Aby nadpisać istniejące: npm run pliki:atrapy -- --nadpisz");
