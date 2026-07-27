// Wspólne narzędzia: spłaszczanie / rozwijanie zagnieżdżonych danych.
// Klucz płaski = segmenty łączone kropką; indeks tablicy to liczba, np.
//   "tresci.stronaGlowna.paskZaufania.1.etykieta"
// Dzięki temu ten sam format czyta zarówno seed Excela, jak i generator.

/** Zamienia zagnieżdżony obiekt na płaską mapę { "a.b.0.c": wartość }. */
export function splaszcz(obj, prefix = "", out = {}) {
  if (Array.isArray(obj)) {
    obj.forEach((v, i) => splaszcz(v, prefix ? `${prefix}.${i}` : String(i), out));
  } else if (obj !== null && typeof obj === "object") {
    for (const [k, v] of Object.entries(obj)) {
      splaszcz(v, prefix ? `${prefix}.${k}` : k, out);
    }
  } else {
    out[prefix] = obj; // liść: string | number | boolean | null
  }
  return out;
}

/** Odwrotność `splaszcz` — segment będący liczbą tworzy tablicę. */
export function rozwin(plaskie) {
  const root = {};
  for (const [klucz, wartosc] of Object.entries(plaskie)) {
    const seg = klucz.split(".");
    let node = root;
    for (let i = 0; i < seg.length; i++) {
      const k = seg[i];
      const ostatni = i === seg.length - 1;
      if (ostatni) {
        node[k] = wartosc;
      } else {
        const nastKlucz = seg[i + 1];
        const chceTablice = /^\d+$/.test(nastKlucz);
        if (node[k] === undefined) node[k] = chceTablice ? [] : {};
        node = node[k];
      }
    }
  }
  return root;
}

/** Usuwa liść/gałąź pod ścieżką (tablica segmentów). */
export function usun(obj, sciezka) {
  const seg = sciezka.split(".");
  let node = obj;
  for (let i = 0; i < seg.length - 1; i++) {
    if (node == null) return;
    node = node[seg[i]];
  }
  if (node) delete node[seg.at(-1)];
}

/** Ustawia wartość pod ścieżką (tworzy brakujące obiekty). */
export function ustaw(obj, sciezka, wartosc) {
  const seg = sciezka.split(".");
  let node = obj;
  for (let i = 0; i < seg.length - 1; i++) {
    if (node[seg[i]] == null) node[seg[i]] = {};
    node = node[seg[i]];
  }
  node[seg.at(-1)] = wartosc;
}
