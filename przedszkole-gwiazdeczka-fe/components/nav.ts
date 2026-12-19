import { placowki, ui } from "@/data/tresci";

/** Pozycje nawigacji wg docs/02-architektura-strony.md; etykiety z ui.linki (Excel) */

export interface NavLink {
  href: string;
  label: string;
}

export const linkiOferta: NavLink[] = [
  { href: "/oferta/przedszkole", label: ui.linki.przedszkole },
  { href: "/oferta/zlobek", label: ui.linki.zlobek },
];

export const linkiPlacowki: NavLink[] = placowki.map((p) => ({
  href: `/placowki/${p.slug}`,
  label: p.miasto,
}));

/**
 * Grupa dla rodziców — dokumenty i sprawy bieżące. „Pytania i odpowiedzi"
 * obsługują też rodziców przed zapisem, ale to jedyne miejsce w menu, w którym
 * rodzic intuicyjnie szuka odpowiedzi (docs/02-architektura-strony.md).
 */
export const linkiDlaRodzicow: NavLink[] = [
  { href: "/faq", label: ui.linki.faq },
  { href: "/pliki", label: ui.linki.pliki },
];

/**
 * Pozycje najwyższego poziomu bez rozwijanych grup, w kolejności wyświetlania:
 * `przed` → Oferta ▾ → Placówki ▾ → `po` → Dla rodziców ▾ → `koniec`.
 */
export const linkiProste: { przed: NavLink[]; po: NavLink[]; koniec: NavLink[] } = {
  przed: [{ href: "/o-nas", label: ui.linki.oNas }],
  po: [{ href: "/rekrutacja", label: ui.linki.rekrutacja }],
  koniec: [{ href: "/kontakt", label: ui.linki.kontakt }],
};
