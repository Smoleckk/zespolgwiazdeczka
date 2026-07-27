import Link from "next/link";
import StarIcon from "@/components/StarIcon";
import { telefonGlowny, jestPlaceholderem, ctaKoncowe, ui } from "@/data/tresci";

/**
 * Wspólny pasek CTA kończący każdą podstronę.
 * `telefon` — numer konkretnej placówki (domyślnie telefon główny sieci).
 */
export default function CtaBar({
  naglowek = ctaKoncowe.naglowek,
  opis = ctaKoncowe.opis,
  telefon = telefonGlowny,
}: {
  naglowek?: string;
  opis?: string;
  telefon?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-secondary">
      <StarIcon className="absolute -right-6 top-6 h-40 w-40 rotate-12 text-surface/5" />
      <StarIcon className="absolute -left-4 bottom-2 h-24 w-24 -rotate-12 text-surface/5" />

      <div className="container-content relative z-10 flex flex-col items-center gap-8 py-16 text-center md:flex-row md:justify-between md:text-left">
        <div className="max-w-xl">
          <h2 className="font-heading text-3xl font-bold text-surface">
            {naglowek}
          </h2>
          <p className="mt-3 text-lg leading-7 text-surface/80">{opis}</p>
        </div>

        <div className="flex flex-col items-center gap-4 md:items-end">
          <Link
            href="/rekrutacja"
            className="rounded-card bg-primary px-9 py-4 text-base font-bold tracking-[0.05em] text-secondary shadow-card-hover transition-colors hover:bg-primary-dark hover:text-surface"
          >
            {ui.przyciski.skontaktuj}
          </Link>
          <p className="text-lg font-bold text-surface">
            {jestPlaceholderem(telefon) ? (
              <span>tel. {telefon}</span>
            ) : (
              <a
                href={`tel:${telefon.replace(/\s/g, "")}`}
                className="transition-colors hover:text-primary"
              >
                tel. {telefon}
              </a>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
