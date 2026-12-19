import Image from "next/image";
import ImagePlaceholder from "@/components/ImagePlaceholder";

/**
 * Zdjęcie serwisu z automatycznym placeholderem.
 *
 * `src` bierzemy z `data/dane.ts` (`zdjeciaStron`, `placowka.zdjecia`), `opis`
 * z `data/tresci.ts` — dzięki temu dodanie zdjęcia to wrzucenie pliku do
 * `public/` i `npm run tresci` (sam wykrywa plik), bez dotykania stron.
 *
 * `src === null` → widoczny placeholder zamiast obrazka: nie udajemy, że
 * mamy zdjęcie, którego przedszkole jeszcze nie przekazało.
 *
 * Kadr trzyma `className` (proporcje + zaokrąglenia) — obrazek wypełnia go
 * przez `fill` + `object-cover`, więc placeholder i zdjęcie zajmują dokładnie
 * to samo miejsce w layoucie.
 */
export default function Zdjecie({
  src,
  opis,
  priorytet = false,
  sizes = "(min-width: 768px) 50vw, 100vw",
  className = "",
}: {
  src: string | null;
  /** Trafia do `alt` — ważne dla SEO i dostępności */
  opis: string;
  /** `true` dla zdjęcia w hero nad zgięciem (LCP) — wyłącza lazy loading */
  priorytet?: boolean;
  /** Szerokość kadru w viewporcie — do doboru rozmiaru pliku przez Next */
  sizes?: string;
  className?: string;
}) {
  if (src === null) {
    return <ImagePlaceholder opis={opis} className={className} />;
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={opis}
        fill
        priority={priorytet}
        sizes={sizes}
        className="object-cover"
      />
    </div>
  );
}
