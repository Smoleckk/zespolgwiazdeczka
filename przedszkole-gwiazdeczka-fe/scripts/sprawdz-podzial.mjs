/**
 * Raportuje gotowość treści do wdrożenia na podstawie statusów faktów
 * (z Excela → data/tresci.status.json, tworzonego przez `npm run tresci`).
 *
 *   npm run sprawdz-podzial
 *
 * Zgodnie z konwencją projektu jest to raport (kod wyjścia 0). Twardą bramkę,
 * która zwraca 1, gdy jakiś fakt nie jest GOTOWE, daje `npm run tresci -- --sprawdz`
 * (używa jej /weryfikuj przed wdrożeniem).
 */
import { readFileSync, existsSync } from "node:fs";

if (!existsSync("data/tresci.status.json")) {
  console.error("Brak data/tresci.status.json — uruchom najpierw: npm run tresci");
  process.exit(0);
}

const { podsumowanie } = JSON.parse(readFileSync("data/tresci.status.json", "utf8"));
const zostalo = podsumowanie.doUzupelnienia + podsumowanie.przykladowe;

console.log(`Fakty: ${podsumowanie.fakty} (źródło: trzy pliki Excela w docs/)`);
console.log(`  GOTOWE:               ${podsumowanie.gotowe}`);
console.log(`  PRZYKŁADOWE:          ${podsumowanie.przykladowe}`);
console.log(`  DO UZUPEŁNIENIA:      ${podsumowanie.doUzupelnienia}`);
if (podsumowanie.odpowiedziDoPrzeniesienia)
  console.log(`  Odpowiedzi do zamiany w tekst: ${podsumowanie.odpowiedziDoPrzeniesienia}`);
console.log(
  zostalo === 0
    ? "OK: wszystkie fakty GOTOWE — gotowe do wdrożenia."
    : `Do potwierdzenia przez dyrekcję przed wdrożeniem: ${zostalo} wartości (edytuj Excel → npm run tresci).`,
);
