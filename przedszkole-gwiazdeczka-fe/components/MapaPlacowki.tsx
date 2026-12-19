import MapaGoogle from "@/components/MapaGoogle";
import { IconMap } from "@/components/icons";
import { DO_UZUPELNIENIA, type Placowka, ui } from "@/data/tresci";

/**
 * Mapa dojazdu do placówki. Dopóki nie znamy współrzędnych (`geo === null`),
 * renderujemy widoczny placeholder — embed Google Maps pojawi się sam,
 * gdy `/uzupelnij-dane` wpisze geo do `data/tresci.ts`.
 */
export default function MapaPlacowki({
  placowka,
  className = "",
}: {
  placowka: Placowka;
  className?: string;
}) {
  if (!placowka.geo) {
    return (
      <div
        role="img"
        aria-label={`${ui.mapa.dojazd} — ${placowka.nazwa}, ${ui.mapa.wspolrzedne} ${DO_UZUPELNIENIA}`}
        className={`flex flex-col items-center justify-center gap-2 bg-bg-soft text-center text-text-muted ${className}`}
      >
        <IconMap className="h-8 w-8 opacity-40" />
        <span className="px-4 text-xs font-semibold uppercase tracking-[0.05em] opacity-70">
          {ui.mapa.dojazd} — {ui.mapa.wspolrzedne} {DO_UZUPELNIENIA}
        </span>
      </div>
    );
  }

  const { lat, lng } = placowka.geo;
  return (
    <MapaGoogle lat={lat} lng={lng} zoom={16} tytul={`${ui.mapa.dojazd} — ${placowka.nazwa}`} className={className} />
  );
}
