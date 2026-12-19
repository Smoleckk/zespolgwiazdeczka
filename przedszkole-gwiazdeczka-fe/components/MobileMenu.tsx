"use client";

import { useState } from "react";
import Link from "next/link";
import {
  linkiDlaRodzicow,
  linkiOferta,
  linkiPlacowki,
  linkiProste,
} from "@/components/nav";
import { ui } from "@/data/tresci";

/** Menu hamburgerowe na mobile — jedyny interaktywny fragment nagłówka. */
export default function MobileMenu() {
  const [otwarte, setOtwarte] = useState(false);
  const zamknij = () => setOtwarte(false);

  const linkClass =
    "block rounded-input px-4 py-3 text-base font-semibold text-text-muted transition-colors hover:bg-surface hover:text-primary-dark";
  const naglowekGrupy =
    "px-4 pt-5 pb-1 text-xs font-bold uppercase tracking-[0.1em] text-text-muted/70";

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={otwarte}
        aria-controls="menu-mobilne"
        aria-label={otwarte ? ui.nawigacja.zamknijMenu : ui.nawigacja.otworzMenu}
        onClick={() => setOtwarte(!otwarte)}
        className="flex h-11 w-11 items-center justify-center rounded-input text-secondary transition-colors hover:bg-surface"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.5}
          strokeLinecap="round"
          className="h-6 w-6"
          aria-hidden="true"
        >
          {otwarte ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>

      {otwarte && (
        <nav
          id="menu-mobilne"
          aria-label={ui.nawigacja.ariaMobilna}
          /*
           * Wysokość podana wprost, a nie przez `bottom-0`: nagłówek ma
           * `backdrop-blur`, a to (jak `filter` i `transform`) czyni z niego
           * blok zawierający dla potomków `position: fixed`. Przez `bottom-0`
           * panel liczyłby wysokość od 80-pikselowego nagłówka, nie od okna,
           * i rozwijał się na kilka pikseli. `top-20` = pod nagłówkiem
           * przyklejonym do góry ekranu; `100dvh` uwzględnia pasek adresu
           * przeglądarki mobilnej.
           */
          className="fixed inset-x-0 top-20 z-50 h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain bg-bg-soft px-4 pb-8 pt-2"
        >
          {linkiProste.przed.map((link) => (
            <Link key={link.href} href={link.href} onClick={zamknij} className={linkClass}>
              {link.label}
            </Link>
          ))}

          <p className={naglowekGrupy}>{ui.nawigacja.grupaOferta}</p>
          {linkiOferta.map((link) => (
            <Link key={link.href} href={link.href} onClick={zamknij} className={linkClass}>
              {link.label}
            </Link>
          ))}

          <p className={naglowekGrupy}>{ui.nawigacja.grupaPlacowki}</p>
          <Link href="/placowki" onClick={zamknij} className={linkClass}>
            {ui.nawigacja.wszystkiePlacowki}
          </Link>
          {linkiPlacowki.map((link) => (
            <Link key={link.href} href={link.href} onClick={zamknij} className={linkClass}>
              {link.label}
            </Link>
          ))}

          <div className="mt-2">
            {linkiProste.po.map((link) => (
              <Link key={link.href} href={link.href} onClick={zamknij} className={linkClass}>
                {link.label}
              </Link>
            ))}
          </div>

          <p className={naglowekGrupy}>{ui.nawigacja.grupaDlaRodzicow}</p>
          {linkiDlaRodzicow.map((link) => (
            <Link key={link.href} href={link.href} onClick={zamknij} className={linkClass}>
              {link.label}
            </Link>
          ))}

          <div className="mt-2">
            {linkiProste.koniec.map((link) => (
              <Link key={link.href} href={link.href} onClick={zamknij} className={linkClass}>
                {link.label}
              </Link>
            ))}
          </div>

          <Link
            href="/rekrutacja"
            onClick={zamknij}
            className="mt-6 block rounded-card bg-primary px-6 py-3.5 text-center text-base font-bold text-secondary shadow-card transition-colors hover:bg-primary-dark hover:text-surface"
          >
            {ui.przyciski.zapiszDziecko}
          </Link>
        </nav>
      )}
    </div>
  );
}
