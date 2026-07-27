import Link from "next/link";
import Zdjecie from "@/components/Zdjecie";
import Telefon from "@/components/Telefon";
import {
  IconArrowRight,
  IconClock,
  IconLocation,
  IconPhone,
} from "@/components/icons";
import {
  etykietaTypu,
  jestPlaceholderem,
  placowkiLista,
  type Placowka,
} from "@/data/tresci";

/**
 * Karta placówki. Trzy warianty tego samego komponentu:
 * - `siatka` (domyślny) — kafel ze zdjęciem u góry (strona główna),
 * - `duza` — szeroki kafel poziomy z godzinami i telefonem (lista placówek),
 * - `kompaktowa` — sam tytuł i link, bez zdjęcia („O nas").
 */
export default function PlacowkaCard({
  placowka,
  numer,
  wariant = "siatka",
}: {
  placowka: Placowka;
  numer?: number;
  wariant?: "siatka" | "duza" | "kompaktowa";
}) {
  if (wariant === "kompaktowa") {
    return (
      <div className="group rounded-card border border-accent/20 bg-surface p-6 transition-colors hover:border-primary">
        {numer !== undefined && (
          <div className="text-sm font-semibold tracking-[0.05em] text-text-muted">
            Placówka {String(numer).padStart(2, "0")}
          </div>
        )}
        <h3 className="mt-2 font-heading text-xl font-bold">
          {placowka.miasto}
        </h3>
        <Link
          href={`/placowki/${placowka.slug}`}
          className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary-dark transition-all hover:gap-3"
        >
          Zobacz <IconArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  if (wariant === "duza") {
    return (
      <article className="flex flex-col overflow-hidden rounded-card bg-surface shadow-card transition-shadow hover:shadow-card-hover sm:flex-row">
        <Zdjecie
          src={placowka.zdjecia.karta}
          opis={`Placówka ${placowka.miasto}`}
          sizes="(min-width: 640px) 40vw, 100vw"
          className="aspect-[4/3] w-full shrink-0 sm:aspect-auto sm:w-2/5 sm:max-w-xs"
        />

        <div className="flex flex-1 flex-col p-6 md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h3 className="font-heading text-2xl font-bold">
              {placowka.nazwa}
            </h3>
            <span className="rounded-full bg-accent px-4 py-1.5 text-xs font-semibold tracking-[0.05em] text-surface">
              {etykietaTypu(placowka.typ)}
            </span>
          </div>

          <div className="mt-4 space-y-2.5 text-sm text-text-muted">
            <p className="flex items-start gap-2.5">
              <IconLocation className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <span>{placowka.adres}</span>
            </p>
            <p className="flex items-start gap-2.5">
              <IconClock className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <span>{placowka.godzinyOtwarcia}</span>
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            {jestPlaceholderem(placowka.telefon) ? (
              <span className="inline-flex items-center gap-2.5 rounded-card bg-bg-soft px-5 py-3 text-sm font-bold text-text-muted">
                <IconPhone className="h-5 w-5 shrink-0" />
                {placowka.telefon}
              </span>
            ) : (
              <a
                href={`tel:${placowka.telefon.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2.5 rounded-card bg-primary px-5 py-3 text-sm font-bold text-secondary transition-colors hover:bg-primary-dark hover:text-surface"
              >
                <IconPhone className="h-5 w-5 shrink-0" />
                {placowka.telefon}
                <span className="sr-only"> — {placowka.miasto}</span>
              </a>
            )}

            <Link
              href={`/placowki/${placowka.slug}`}
              className="inline-flex items-center gap-2 text-sm font-bold text-primary-dark transition-all hover:gap-3"
            >
              {placowkiLista.linkPlacowki}
              <span className="sr-only"> — {placowka.miasto}</span>
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <div className="group flex flex-col overflow-hidden rounded-card bg-surface shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover">
      <div className="relative">
        <Zdjecie
          src={placowka.zdjecia.karta}
          opis={`Placówka ${placowka.miasto}`}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="aspect-[4/3] w-full"
        />
        <span className="absolute left-4 top-4 rounded-full bg-accent px-4 py-1.5 text-xs font-semibold tracking-[0.05em] text-surface">
          {etykietaTypu(placowka.typ)}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-8">
        <h3 className="font-heading text-xl font-bold">{placowka.miasto}</h3>

        <div className="mt-4 space-y-2.5 text-sm text-text-muted">
          <p className="flex items-start gap-2.5">
            <IconLocation className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <span>{placowka.adres}</span>
          </p>
          <p className="flex items-start gap-2.5">
            <IconPhone className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <Telefon numer={placowka.telefon} />
          </p>
        </div>

        <Link
          href={`/placowki/${placowka.slug}`}
          className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary-dark transition-all hover:gap-3"
        >
          Zobacz placówkę <IconArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
