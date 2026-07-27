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

/** Pozycje najwyższego poziomu bez rozwijanych grup */
export const linkiProste: { przed: NavLink[]; po: NavLink[] } = {
  przed: [{ href: "/o-nas", label: ui.linki.oNas }],
  po: [
    { href: "/rekrutacja", label: ui.linki.rekrutacja },
    { href: "/galeria", label: ui.linki.galeria },
    { href: "/kontakt", label: ui.linki.kontakt },
  ],
};
