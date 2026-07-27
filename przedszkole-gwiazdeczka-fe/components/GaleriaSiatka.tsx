"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import { IconChevronDown } from "@/components/icons";
import { galeria, type ZdjecieGalerii } from "@/data/tresci";

/**
 * Siatka zdjęć galerii: zakładki per placówka, doładowywanie kolejnych kafli
 * i lightbox. Kafle bez pliku (`src: null`) pokazują widoczny placeholder
 * i nie otwierają lightboxa — nie udajemy, że mamy już zdjęcia.
 * Cała treść (opisy, etykiety) pochodzi z `data/tresci.ts`.
 */

export interface ZakladkaGalerii {
  slug: string;
  etykieta: string;
}

/** Cykl proporcji kafli daje układ masonry znany z makiety */
const proporcje = [
  "aspect-[3/4]",
  "aspect-[4/3]",
  "aspect-[4/3]",
  "aspect-[4/3]",
  "aspect-[3/4]",
  "aspect-square",
];

export default function GaleriaSiatka({
  zdjecia,
  zakladki,
}: {
  zdjecia: readonly ZdjecieGalerii[];
  zakladki: readonly ZakladkaGalerii[];
}) {
  const [filtr, setFiltr] = useState<string>("wszystkie");
  const [widoczne, setWidoczne] = useState<number>(galeria.siatka.krok);
  const [powiekszone, setPowiekszone] = useState<number | null>(null);

  const wybrane = useMemo(
    () =>
      filtr === "wszystkie"
        ? zdjecia
        : zdjecia.filter((z) => z.placowka === filtr),
    [zdjecia, filtr],
  );

  const zeZdjeciem = useMemo(
    () => wybrane.filter((z) => z.src !== null),
    [wybrane],
  );

  const zmienFiltr = (slug: string) => {
    setFiltr(slug);
    setWidoczne(galeria.siatka.krok);
    setPowiekszone(null);
  };

  const przesun = useCallback(
    (krok: number) =>
      setPowiekszone((teraz) => {
        if (teraz === null || zeZdjeciem.length === 0) return teraz;
        return (teraz + krok + zeZdjeciem.length) % zeZdjeciem.length;
      }),
    [zeZdjeciem.length],
  );

  // Obsługa klawiatury lightboxa (Esc / strzałki) + blokada scrolla tła
  useEffect(() => {
    if (powiekszone === null) return;

    const przyKlawiszu = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPowiekszone(null);
      if (e.key === "ArrowRight") przesun(1);
      if (e.key === "ArrowLeft") przesun(-1);
    };

    document.addEventListener("keydown", przyKlawiszu);
    const poprzedniOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", przyKlawiszu);
      document.body.style.overflow = poprzedniOverflow;
    };
  }, [powiekszone, przesun]);

  const doPokazania = wybrane.slice(0, widoczne);
  const zostalo = wybrane.length - doPokazania.length;
  const aktywne = powiekszone === null ? null : zeZdjeciem[powiekszone];

  return (
    <>
      {/* Zakładki filtrów */}
      <div
        role="tablist"
        aria-label={galeria.filtry.etykieta}
        className="flex flex-wrap gap-3"
      >
        {zakladki.map((z) => {
          const aktywna = filtr === z.slug;
          return (
            <button
              key={z.slug}
              type="button"
              role="tab"
              aria-selected={aktywna}
              onClick={() => zmienFiltr(z.slug)}
              className={`rounded-card px-5 py-2.5 text-sm font-bold transition-colors ${
                aktywna
                  ? "bg-primary text-secondary shadow-card"
                  : "bg-bg-soft text-text-muted hover:bg-primary/15 hover:text-primary-dark"
              }`}
            >
              {z.etykieta}
            </button>
          );
        })}
      </div>

      {/* Siatka masonry */}
      {doPokazania.length === 0 ? (
        <p className="mt-12 text-text-muted">{galeria.siatka.brakZdjec}</p>
      ) : (
        <div className="mt-10 gap-6 sm:columns-2 lg:columns-3">
          {doPokazania.map((zdjecie, i) => {
            const klasaKafla = `mb-6 w-full break-inside-avoid overflow-hidden rounded-card shadow-card ${
              proporcje[i % proporcje.length]
            }`;

            if (zdjecie.src === null) {
              return (
                <ImagePlaceholder
                  key={zdjecie.opis}
                  opis={zdjecie.opis}
                  className={klasaKafla}
                />
              );
            }

            const indeksWLightboxie = zeZdjeciem.indexOf(zdjecie);
            return (
              <button
                key={zdjecie.opis}
                type="button"
                onClick={() => setPowiekszone(indeksWLightboxie)}
                aria-label={`${galeria.lightbox.otworz}: ${zdjecie.opis}`}
                className={`${klasaKafla} group relative block cursor-zoom-in transition-shadow hover:shadow-card-hover`}
              >
                <Image
                  src={zdjecie.src}
                  alt={zdjecie.opis}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Doładowanie kolejnych kafli */}
      {(zostalo > 0 || widoczne > galeria.siatka.krok) && (
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={() =>
              setWidoczne((n) =>
                zostalo > 0 ? n + galeria.siatka.krok : galeria.siatka.krok,
              )
            }
            className="flex items-center gap-2 rounded-card border border-primary px-7 py-3 text-sm font-bold text-primary-dark transition-colors hover:bg-primary hover:text-secondary"
          >
            {zostalo > 0 ? galeria.siatka.pokazWiecej : galeria.siatka.zwin}
            <IconChevronDown
              className={`h-4 w-4 ${zostalo > 0 ? "" : "rotate-180"}`}
            />
          </button>
        </div>
      )}

      {/* Lightbox */}
      {aktywne?.src && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={aktywne.opis}
          onClick={() => setPowiekszone(null)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-secondary/90 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[80vh] w-full max-w-4xl"
          >
            <Image
              src={aktywne.src}
              alt={aktywne.opis}
              width={1600}
              height={1200}
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="max-h-[80vh] w-full rounded-hero object-contain"
            />
          </div>

          <p className="text-center text-sm font-semibold text-surface">
            {aktywne.opis}
          </p>

          <button
            type="button"
            onClick={() => setPowiekszone(null)}
            aria-label={galeria.lightbox.zamknij}
            className="absolute right-4 top-4 rounded-full bg-surface/15 px-4 py-2 text-2xl leading-none text-surface transition-colors hover:bg-surface/30"
          >
            &times;
          </button>

          {zeZdjeciem.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  przesun(-1);
                }}
                aria-label={galeria.lightbox.poprzednie}
                className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-surface/15 p-3 text-surface transition-colors hover:bg-surface/30 md:left-6"
              >
                <IconChevronDown className="h-6 w-6 rotate-90" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  przesun(1);
                }}
                aria-label={galeria.lightbox.nastepne}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-surface/15 p-3 text-surface transition-colors hover:bg-surface/30 md:right-6"
              >
                <IconChevronDown className="h-6 w-6 -rotate-90" />
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}
