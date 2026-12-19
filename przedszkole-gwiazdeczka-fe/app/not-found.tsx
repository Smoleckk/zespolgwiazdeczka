import type { Metadata } from "next";
import Link from "next/link";
import StarIcon from "@/components/StarIcon";
import Telefon from "@/components/Telefon";
import { kontakt, nieZnaleziono, seo, telefonGlowny, ui } from "@/data/tresci";

export const metadata: Metadata = {
  title: seo.nieZnaleziono.tytul,
};

export default function NieZnaleziono() {
  return (
    <section className="bg-bg-soft">
      <div className="container-content flex flex-col items-center py-24 text-center md:py-32">
        <StarIcon className="h-14 w-14 text-primary" />
        <p className="mt-6 font-heading text-6xl font-extrabold text-primary-dark">404</p>
        <h1 className="mt-4 font-heading text-3xl font-bold md:text-4xl">{nieZnaleziono.tytul}</h1>
        <p className="mt-4 max-w-xl leading-7 text-text-muted">{nieZnaleziono.opis}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="rounded-card bg-primary px-7 py-3.5 font-bold text-secondary shadow-card transition-colors hover:bg-primary-dark hover:text-surface"
          >
            {kontakt.okruszki.start}
          </Link>
          <Link
            href="/placowki"
            className="rounded-card border-2 border-primary px-7 py-3.5 font-bold text-primary-dark transition-colors hover:bg-primary/5"
          >
            {ui.przyciski.naszePlacowki}
          </Link>
        </div>
        <p className="mt-8 font-semibold">
          {ui.przyciski.zadzwon}: <Telefon numer={telefonGlowny} />
        </p>
      </div>
    </section>
  );
}
