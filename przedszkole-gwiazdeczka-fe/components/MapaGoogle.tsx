"use client";

import { IconMap } from "@/components/icons";
import { ustawZgode, useZgoda } from "@/lib/zgoda";
import { ui } from "@/data/tresci";

/**
 * Osadzona mapa Google — tylko po zgodzie na cookies. Bez zgody: link do Map
 * Google (nie zapisuje nic na tej stronie) i przycisk „Pokaż mapę”, który jest
 * jednocześnie zgodą.
 */
export default function MapaGoogle({
  lat,
  lng,
  zoom,
  tytul,
  className = "",
}: {
  lat: number;
  lng: number;
  zoom: number;
  tytul: string;
  className?: string;
}) {
  const zgoda = useZgoda();
  const link = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

  if (zgoda === "tak") {
    return (
      <iframe
        title={tytul}
        src={`https://www.google.com/maps?q=${lat},${lng}&hl=pl&z=${zoom}&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className={`border-0 ${className}`}
      />
    );
  }

  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 bg-bg-soft px-6 text-center text-text-muted ${className}`}
    >
      <IconMap className="h-8 w-8 opacity-50" />
      <p className="max-w-xs text-sm leading-6">{ui.mapa.bezZgody}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-card bg-primary px-5 py-2.5 text-sm font-bold text-secondary transition-colors hover:bg-primary-dark hover:text-surface"
        >
          {ui.mapa.otworz}
        </a>
        <button
          type="button"
          onClick={() => ustawZgode("tak")}
          className="rounded-card border-2 border-primary px-5 py-2.5 text-sm font-bold text-primary-dark transition-colors hover:bg-primary/5"
        >
          {ui.mapa.pokaz}
        </button>
      </div>
    </div>
  );
}
