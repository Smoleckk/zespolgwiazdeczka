import { IconPhoto } from "@/components/icons";
import { DO_UZUPELNIENIA, ui } from "@/data/tresci";

/**
 * Widoczny placeholder w miejscu zdjęcia, którego jeszcze nie dostarczyło
 * przedszkole. `opis` trafia do aria-label i podpisu — nie wymyślamy treści zdjęć.
 */
export default function ImagePlaceholder({
  opis,
  className = "",
}: {
  opis: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`${opis} — ${ui.placeholderZdjecia} ${DO_UZUPELNIENIA}`}
      className={`flex flex-col items-center justify-center gap-2 bg-bg-soft px-4 text-center text-text-muted ${className}`}
    >
      <IconPhoto className="h-8 w-8 opacity-40" />
      <span className="text-xs font-semibold uppercase tracking-[0.05em] opacity-70">
        {opis} {DO_UZUPELNIENIA}
      </span>
    </div>
  );
}
