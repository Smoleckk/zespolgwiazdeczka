// (Prze)buduje arkusz-źródło `docs/tresci-aplikacji.xlsx` ze STRUKTURY
// (`scripts/tresci-meta.json`). SCALA z istniejącym arkuszem: dla kluczy, które
// już są w Excelu, zachowuje wpisaną tam Wartość i Status — dokłada tylko NOWE
// wiersze (np. po dopisaniu strony do meta). Dzięki temu bezpiecznie wołać po
// rozszerzeniu meta; ręczne zmiany treści w Excelu nie giną.
import ExcelJS from "exceljs";
import { readFileSync, existsSync } from "node:fs";

const liscie = JSON.parse(readFileSync("scripts/tresci-meta.json", "utf8"));
const OUT = "docs/tresci-aplikacji.xlsx";

// Wczytaj istniejącą treść (klucz → { wartosc, status }), by ją zachować.
const istniejace = new Map();
if (existsSync(OUT)) {
  const stary = new ExcelJS.Workbook();
  await stary.xlsx.readFile(OUT);
  const ark = stary.getWorksheet("Treści");
  ark?.eachRow((row, nr) => {
    if (nr === 1) return;
    const k = row.getCell(3).value;
    if (k) istniejace.set(String(k).trim(), { wartosc: row.getCell(6).value, status: String(row.getCell(5).value ?? "").trim() });
  });
}

const STATUSY = ["DO UZUPEŁNIENIA", "PRZYKŁADOWE (do potwierdzenia)", "GOTOWE"];
const RANK = {
  "1. FAKTY — do potwierdzenia przez dyrekcję": 1,
  "2. TEKSTY OGÓLNE": 2,
  "3. TEKSTY STRON": 3,
  "4. SEO / meta stron": 4,
  "5. INTERFEJS": 5,
};
liscie.sort((a, b) => (RANK[a.sekcja] - RANK[b.sekcja]) || 0); // stabilne w obrębie sekcji

const wb = new ExcelJS.Workbook();
wb.creator = "Gwiazdeczka — pipeline treści";

/* ---------- Arkusz: Instrukcja ---------- */
const ins = wb.addWorksheet("Instrukcja");
ins.getColumn(1).width = 110;
const linie = [
  ["Treści aplikacji Gwiazdeczka — jedno źródło prawdy", 16, true, "1F3A5F", "FFFFFF"],
  ["", 8, false],
  ["Ten arkusz to JEDYNE miejsce, w którym edytuje się teksty strony.", 11, true],
  ["Po zmianach uruchom w projekcie:  npm run tresci  — wygeneruje plik dla aplikacji.", 11, false],
  ["", 6, false],
  ["Kolumny:", 12, true, "D6E4F0"],
  ["• Sekcja / Grupa — gdzie dany tekst należy (nie edytuj).", 11, false],
  ["• Klucz, Typ — techniczne, NIE zmieniaj (łączą tekst z aplikacją).", 11, false],
  ["• Etykieta — po ludzku, co to za tekst.", 11, false],
  ["• Wartość — TU wpisujesz/poprawiasz tekst.", 11, false],
  ["• Status — tylko dla sekcji FAKTY: DO UZUPEŁNIENIA → PRZYKŁADOWE → GOTOWE.", 11, false],
  ["", 6, false],
  ["Sekcje:", 12, true, "D6E4F0"],
  ["1. FAKTY — dane do potwierdzenia przez dyrekcję (adresy, telefony, godziny, ceny, zdjęcia).", 11, false],
  ["   Dopóki którykolwiek fakt nie ma statusu GOTOWE, strona nie jest gotowa do publikacji.", 11, false],
  ["2. TEKSTY OGÓLNE — stopka, wezwania do kontaktu, komunikaty formularza, etykiety typów.", 11, false],
  ["3. TEKSTY STRON — nagłówki i akapity poszczególnych podstron.", 11, false],
  ["", 6, false],
  ["Uwaga: puste pole Wartość przy Typ = null oznacza świadomy brak (np. profil, którego nie ma).", 10, false, null, "8A6D00"],
];
linie.forEach(([txt, size, bold, fill, font], i) => {
  const r = ins.getRow(i + 1);
  const cell = r.getCell(1);
  cell.value = txt;
  cell.font = { size, bold: !!bold, color: { argb: "FF" + (font || "000000") } };
  cell.alignment = { wrapText: true, vertical: "middle", indent: 1 };
  if (fill) cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF" + fill } };
  r.height = size > 12 ? 26 : 18;
});

/* ---------- Arkusz: Treści ---------- */
const ws = wb.addWorksheet("Treści", { views: [{ state: "frozen", ySplit: 1 }] });
const KOLUMNY = [
  { header: "Sekcja", key: "sekcja", width: 20 },
  { header: "Grupa", key: "grupa", width: 18 },
  { header: "Klucz", key: "klucz", width: 40 },
  { header: "Etykieta", key: "etykieta", width: 24 },
  { header: "Status", key: "status", width: 22 },
  { header: "Wartość", key: "wartosc", width: 70 },
  { header: "Typ", key: "typ", width: 9 },
  { header: "Uwagi", key: "uwagi", width: 24 },
];
ws.columns = KOLUMNY;

const naglowek = ws.getRow(1);
naglowek.height = 22;
naglowek.eachCell((cell) => {
  cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
  cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF1F3A5F" } };
  cell.alignment = { vertical: "middle", horizontal: "center" };
});

const KOLOR_SEKCJI = {
  "1. FAKTY — do potwierdzenia przez dyrekcję": "FFFDE9D0",
  "2. TEKSTY OGÓLNE": "FFEAF6EC",
  "3. TEKSTY STRON": "FFE8F1FB",
  "4. SEO / meta stron": "FFF3ECFA",
  "5. INTERFEJS": "FFFDF1F1",
};
const KOLOR_STATUSU = {
  "DO UZUPEŁNIENIA": "FFF8CBAD",
  "PRZYKŁADOWE (do potwierdzenia)": "FFFFF2CC",
  GOTOWE: "FFD9EAD3",
};

let poprzGrupa = null;
for (const l of liscie) {
  const istn = istniejace.get(l.klucz);
  const wartosc = istn !== undefined
    ? (istn.wartosc ?? "")
    : l.typ === "boolean" ? (l.wartosc === true || l.wartosc === "true")
    : l.typ === "number" ? Number(l.wartosc)
    : l.typ === "null" ? ""
    : String(l.wartosc ?? "");
  const status = istn?.status || l.status;
  const row = ws.addRow({
    sekcja: l.sekcja.replace(/^\d+\.\s*/, ""),
    grupa: l.grupa,
    klucz: l.klucz,
    etykieta: l.etykieta,
    status,
    wartosc,
    typ: l.typ,
    uwagi: "",
  });
  const tloSekcji = KOLOR_SEKCJI[l.sekcja];
  // delikatny pasek oddzielający grupy
  const nowaGrupa = l.grupa !== poprzGrupa;
  poprzGrupa = l.grupa;
  row.eachCell((cell, col) => {
    cell.alignment = { wrapText: true, vertical: "top" };
    cell.border = { bottom: { style: "hair", color: { argb: "FFCCCCCC" } } };
    if (col <= 4 || col === 7) cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: tloSekcji } };
    if (col === 3 || col === 7) cell.font = { name: "Consolas", size: 9, color: { argb: "FF666666" } };
    if (nowaGrupa) cell.border = { top: { style: "thin", color: { argb: "FF9DB7D0" } }, bottom: cell.border.bottom };
  });
  // Status: kolor + lista tylko dla FAKTÓW
  const statusCell = row.getCell(5);
  statusCell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: KOLOR_STATUSU[status] || "FFFFFFFF" } };
  statusCell.alignment = { vertical: "top", horizontal: "center", wrapText: true };
  if (l.sekcja.startsWith("1.")) {
    statusCell.dataValidation = {
      type: "list", allowBlank: false,
      formulae: [`"${STATUSY.join(",")}"`],
      showErrorMessage: true, error: "Wybierz jeden ze statusów z listy.",
    };
  }
}

ws.autoFilter = { from: "A1", to: "H1" };

await wb.xlsx.writeFile(OUT);
console.log("Zapisano", OUT, "|", liscie.length, "wierszy");
