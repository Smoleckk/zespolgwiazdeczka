import { IconMap } from "@/components/icons";
import { DO_UZUPELNIENIA, type Placowka, ui } from "@/data/tresci";

/**
 * Mapa poglądowa całej sieci (lista placówek). Dopóki którakolwiek placówka
 * nie ma współrzędnych, renderujemy widoczny placeholder — embed pojawi się
 * sam, gdy `/uzupelnij-dane` wpisze geo wszystkich lokalizacji do
 * `data/tresci.ts`. Embed Google Maps pokazuje jedną pinezkę, więc kadrujemy
 * mapę na środek ciężkości wszystkich placówek; listę lokalizacji obok mapy
 * renderuje sekcja na stronie.
 */
export default function MapaPlacowek({
  placowki,
  className = "",
}: {
  placowki: Placowka[];
  className?: string;
}) {
  const wspolrzedne = placowki
    .map((p) => p.geo)
    .filter((geo) => geo !== null);

  if (wspolrzedne.length !== placowki.length || wspolrzedne.length === 0) {
    return (
      <div
        role="img"
        aria-label={`${ui.mapa.placowek} — ${ui.mapa.wspolrzedne} ${DO_UZUPELNIENIA}`}
        className={`flex flex-col items-center justify-center gap-2 bg-bg-soft text-center text-text-muted ${className}`}
      >
        <IconMap className="h-8 w-8 opacity-40" />
        <span className="px-4 text-xs font-semibold uppercase tracking-[0.05em] opacity-70">
          {ui.mapa.placowek} — {ui.mapa.wspolrzedne} {DO_UZUPELNIENIA}
        </span>
      </div>
    );
  }

  const lat =
    wspolrzedne.reduce((s, geo) => s + geo.lat, 0) / wspolrzedne.length;
  const lng =
    wspolrzedne.reduce((s, geo) => s + geo.lng, 0) / wspolrzedne.length;

  return (
    <iframe
      title={ui.mapa.placowek}
      src={`https://www.google.com/maps?q=${lat},${lng}&hl=pl&z=10&output=embed`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className={`border-0 ${className}`}
    />
  );
}
