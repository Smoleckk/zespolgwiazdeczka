import StarIcon from "@/components/StarIcon";
import { IconFacebook, IconPhone } from "@/components/icons";
import { jestPlaceholderem, telefonGlowny, ui } from "@/data/tresci";
import { adresFacebooka } from "@/lib/social";

/** Zamiast cennika: koszty podajemy przez telefon, nowości na Facebooku. */
export default function KosztyKarta({ opis, className = "" }: { opis: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-hero bg-surface p-8 text-center shadow-card-hover md:p-10 ${className}`}>
      <StarIcon className="absolute -right-3 -top-3 h-20 w-20 rotate-12 text-primary/15" />
      <p className="relative mx-auto max-w-md text-lg leading-7 text-text-muted">{opis}</p>
      <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
        {jestPlaceholderem(telefonGlowny) ? (
          <span className="inline-flex items-center gap-2 rounded-card bg-primary/40 px-6 py-3.5 font-bold text-secondary">
            <IconPhone className="h-5 w-5" /> {telefonGlowny}
          </span>
        ) : (
          <a
            href={`tel:${telefonGlowny.replace(/\s/g, "")}`}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-card bg-primary px-6 py-3.5 font-bold text-secondary shadow-card transition-colors hover:bg-primary-dark hover:text-surface"
          >
            <IconPhone className="h-5 w-5" /> {ui.przyciski.zapytajTelefon}
          </a>
        )}
        {adresFacebooka && (
          <a
            href={adresFacebooka}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-card border-2 border-secondary/20 px-6 py-3 font-bold text-secondary transition-colors hover:border-secondary"
          >
            <IconFacebook className="h-5 w-5" /> {ui.przyciski.aktualnosciFb}
          </a>
        )}
      </div>
    </div>
  );
}
