// GENERATOR: ../docs/*.xlsx (teksty, zdjęcia, dokumenty) → data/tresci.generated.json
// To jest `npm run tresci`. Czyta kolumnę „Tekst na stronie" ze wszystkich
// zakładek trzech plików, odtwarza strukturę { dane, tresci, funkcje } i zapisuje plik
// czytany przez aplikację. Dodatkowo zapisuje data/tresci.status.json:
//   - podsumowanie i listę treści, które nie są jeszcze GOTOWE,
//   - doPrzeniesienia: odpowiedzi administracji czekające na zamianę w tekst.
// Z flagą --sprawdz zwraca kod 1, dopóki cokolwiek nie jest GOTOWE.
//
// Odpowiedź „OK" = administracja potwierdza tekst z kolumny „Tekst na stronie",
// więc liczy się jak status GOTOWE. Wyjątek: wartości jawnie zmyślone.
//
// ZDJĘCIA: w Excelu jest tylko oczekiwana nazwa pliku. Jeśli pliku nie ma w
// `public/`, strona dostaje `null` i pokazuje placeholder. Wystarczy wgrać plik
// o tej nazwie (jpg, jpeg, png, webp) i uruchomić `npm run tresci`.
// DOKUMENTY: podobnie — dokument jest gotowy, gdy w `public/pliki/` leży prawdziwy
// plik, a nie atrapa z `npm run pliki:atrapy`.
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { posix } from "node:path";

import { rozwin } from "./lib-plaskie.mjs";
import { POLE_DOKUMENTU, POLE_ZDJECIA, nazwaPliku, tekstKomorki, wczytajArkusze, wczytajMeta, wiersze } from "./lib-arkusz.mjs";

const bramka = process.argv.includes("--sprawdz");
const PRZYKLAD = "PRZYKŁADOWE (do potwierdzenia)";
const BRAK = "DO UZUPEŁNIENIA";

const czyOk = (odp) => /^ok(ay)?[.!]?$/i.test(odp.trim());
/** Wartości, których nie wolno opublikować nawet po „OK". */
const ZMYSLONE = /example\.com|\[DO UZUPEŁNIENIA|^\+48 (123 456 789|987 654 321|555 444 333|111 222 333)$|^1234567890$|^ul\. Gwiezdna 12$/;

const bledy = [];
const miejsce = (w) => `${nazwaPliku(w.plik)} → ${w.zakladka}, wiersz ${w.nr}`;
const wszystkie = wiersze(await wczytajArkusze());
const wgKlucza = new Map();
for (const w of wszystkie) {
  if (!w.klucz) continue;
  const inny = wgKlucza.get(w.klucz);
  if (inny) bledy.push(`Klucz „${w.klucz}" jest dwa razy: ${miejsce(inny)} i ${miejsce(w)}`);
  wgKlucza.set(w.klucz, w);
}

function wartosc(w) {
  const surowa = w.komorkaTekstu.value;
  const gdzie = `${miejsce(w)} (${w.miejsce})`;
  if (surowa instanceof Date) {
    bledy.push(`${gdzie}: Excel zamienił wpis na datę lub godzinę. Ustaw format komórki „Tekst" i wpisz wartość ponownie.`);
    return "";
  }
  const t = tekstKomorki(w.komorkaTekstu);
  switch (w.typ) {
    case "number": {
      const n = Number(t);
      if (t.trim() === "" || Number.isNaN(n)) bledy.push(`${gdzie}: tu musi być liczba, a jest „${t}"`);
      return n;
    }
    case "boolean": {
      const b = t.trim().toLowerCase();
      if (["tak", "true", "prawda"].includes(b)) return true;
      if (["nie", "false", "fałsz"].includes(b)) return false;
      bledy.push(`${gdzie}: wpisz „tak" albo „nie", a jest „${t}"`);
      return false;
    }
    case "null": return t.trim() === "" ? null : t; // świadomy brak, dopóki ktoś nie wpisze wartości
    default: return t;
  }
}

const ROZSZERZENIE = /\.(jpe?g|png|webp)$/i;
const zawartosc = new Map();
const uzytePliki = new Set();
const plikiW = (kat) => {
  if (!zawartosc.has(kat)) {
    zawartosc.set(kat, existsSync(`public${kat}`) ? readdirSync(`public${kat}`).filter((f) => ROZSZERZENIE.test(f)) : []);
  }
  return zawartosc.get(kat);
};
/** Ścieżka istniejącego pliku (rozszerzenie i wielkość liter dowolne) albo `null`. */
function znajdzZdjecie(sciezka) {
  if (!sciezka) return null;
  const kat = posix.dirname(sciezka);
  const nazwa = posix.basename(sciezka).replace(ROZSZERZENIE, "").toLowerCase();
  const plik = plikiW(kat).find((f) => f.replace(ROZSZERZENIE, "").toLowerCase() === nazwa);
  if (!plik) return null;
  uzytePliki.add(`${kat}/${plik}`);
  return `${kat}/${plik}`;
}

const ZNAK_ATRAPY = "ATRAPA - TO NIE JEST DOKUMENT"; // wpisuje go scripts/atrapy-pdf.mjs
const prawdziwyDokument = (nazwa) => {
  const sciezka = `public/pliki/${nazwa}`;
  return !!nazwa && existsSync(sciezka) && !readFileSync(sciezka, "latin1").includes(ZNAK_ATRAPY);
};

const zdjecia = { sa: 0, brakuje: 0 };
const dokumenty = { sa: 0, brakuje: 0 };
const plaskie = {};
const statusy = [];
const doPrzeniesienia = new Map();
const meta = wczytajMeta();
for (const { klucz } of meta) {
  const w = wgKlucza.get(klucz);
  if (!w) { bledy.push(`Brak wiersza dla klucza „${klucz}" (usunięty z Excela?). Uruchom: npm run tresci:reset-excel`); continue; }
  const v = (plaskie[klucz] = wartosc(w));
  if (POLE_ZDJECIA.test(klucz)) {
    const plik = (plaskie[klucz] = znajdzZdjecie(v));
    zdjecia[plik ? "sa" : "brakuje"]++;
    // O gotowości decyduje obecność pliku, nie kolumna „Status".
    statusy.push({ klucz, etykieta: plik ? w.miejsce : `brak zdjęcia public${v}`, plik: nazwaPliku(w.plik), zakladka: w.zakladka, wiersz: w.nr, status: plik ? "GOTOWE" : BRAK });
    continue;
  }
  if (POLE_DOKUMENTU.test(klucz)) {
    const jest = prawdziwyDokument(v);
    dokumenty[jest ? "sa" : "brakuje"]++;
    statusy.push({ klucz, etykieta: jest ? w.miejsce : `brak dokumentu public/pliki/${v}`, plik: nazwaPliku(w.plik), zakladka: w.zakladka, wiersz: w.nr, status: jest ? "GOTOWE" : BRAK });
    continue;
  }
  // dane.DO_UZUPELNIENIA to stała techniczna (sentinel), nie fakt do potwierdzenia
  if (klucz === "dane.DO_UZUPELNIENIA" || !(klucz.startsWith("dane.") || w.pytanie)) continue;
  let status = w.status;
  const zmyslone = ZMYSLONE.test(String(v ?? ""));
  if (czyOk(w.odpowiedz) && !zmyslone) status = "GOTOWE";
  if (status === "GOTOWE" && zmyslone) status = BRAK;
  statusy.push({ klucz, etykieta: w.miejsce, plik: nazwaPliku(w.plik), zakladka: w.zakladka, wiersz: w.nr, status });
}
const znane = new Set(meta.map((m) => m.klucz));
for (const k of wgKlucza.keys()) if (!znane.has(k)) bledy.push(`Nieznany klucz „${k}" — kolumny „Klucz" nie wolno zmieniać`);

if (bledy.length) {
  console.error(`✗ Błędy w plikach z docs/: ${bledy.length}, nic nie zapisano:`);
  for (const b of bledy.slice(0, 20)) console.error("   •", b);
  process.exit(1);
}

// Odpowiedzi inne niż „OK" trzeba przerobić na tekst (kolumna „Tekst na stronie").
const statusKlucza = new Map(statusy.map((s) => [s.klucz, s.status]));
for (const w of wszystkie) {
  if (!w.pytanie || !w.odpowiedz || POLE_ZDJECIA.test(w.klucz) || POLE_DOKUMENTU.test(w.klucz)) continue;
  // Pytanie bez pola na stronie: znika z listy po „OK" albo ręcznym statusie GOTOWE.
  if (w.klucz ? statusKlucza.get(w.klucz) === "GOTOWE" : w.status === "GOTOWE" || czyOk(w.odpowiedz)) continue;
  const id = `${w.plik}#${w.zakladka}#${w.numer}`;
  const wpis = doPrzeniesienia.get(id) ?? { plik: nazwaPliku(w.plik), zakladka: w.zakladka, nr: w.numer, miejsce: w.miejsce, pytanie: w.pytanie, odpowiedz: w.odpowiedz, teksty: {} };
  if (w.klucz) wpis.teksty[w.klucz] = plaskie[w.klucz];
  doPrzeniesienia.set(id, wpis);
}

const drzewo = rozwin(plaskie);
const gen = { dane: drzewo.dane, tresci: drzewo.tresci, funkcje: drzewo.funkcje };
writeFileSync("data/tresci.generated.json", JSON.stringify(gen, null, 2) + "\n", "utf8");

const doPoprawy = [
  ...statusy.filter((s) => s.status === BRAK),
  ...statusy.filter((s) => s.status === PRZYKLAD),
  ...statusy.filter((s) => ![BRAK, PRZYKLAD, "GOTOWE"].includes(s.status)),
];
const ile = (s) => statusy.filter((x) => x.status === s).length;
const podsumowanie = {
  wygenerowano: new Date().toISOString(),
  wierszy: meta.length,
  fakty: statusy.length,
  doUzupelnienia: ile(BRAK),
  przykladowe: ile(PRZYKLAD),
  gotowe: ile("GOTOWE"),
  odpowiedziDoPrzeniesienia: doPrzeniesienia.size,
  zdjecia,
  dokumenty,
};
writeFileSync(
  "data/tresci.status.json",
  JSON.stringify({ podsumowanie, doPrzeniesienia: [...doPrzeniesienia.values()], doPoprawy }, null, 2) + "\n",
  "utf8",
);

console.log(`✓ data/tresci.generated.json (${meta.length} wartości)`);
console.log(`  Do potwierdzenia: ${podsumowanie.gotowe} GOTOWE · ${podsumowanie.przykladowe} przykładowe · ${podsumowanie.doUzupelnienia} do uzupełnienia`);
console.log(`  Zdjęcia: ${zdjecia.sa} wgranych · ${zdjecia.brakuje} brakuje (placeholdery)`);
console.log(`  Dokumenty PDF: ${dokumenty.sa} prawdziwych · ${dokumenty.brakuje} brakuje lub to atrapy`);
const nieznane = [...zawartosc].flatMap(([kat, pliki]) => pliki.map((f) => `${kat}/${f}`)).filter((p) => !uzytePliki.has(p));
if (nieznane.length) console.warn(`  ⚠ Pliki, których nazwa nie pasuje do żadnego miejsca: ${nieznane.join(", ")}`);
if (doPrzeniesienia.size) console.log(`  Odpowiedzi administracji czekające na zamianę w tekst: ${doPrzeniesienia.size} (data/tresci.status.json → doPrzeniesienia)`);

if (bramka && doPoprawy.length > 0) {
  console.error(`\n✗ BRAMKA: ${doPoprawy.length} treści nie jest jeszcze GOTOWE — nie wdrażaj. Przykłady:`);
  for (const f of doPoprawy.slice(0, 15)) console.error(`   • [${f.status}] ${f.plik} → ${f.zakladka}, wiersz ${f.wiersz}: ${f.etykieta}`);
  if (doPoprawy.length > 15) console.error(`   … i ${doPoprawy.length - 15} więcej (patrz data/tresci.status.json)`);
  process.exit(1);
}
