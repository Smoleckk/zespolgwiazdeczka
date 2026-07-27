import type { Metadata } from "next";
import type { ComponentType } from "react";
import Link from "next/link";
import CtaBar from "@/components/CtaBar";
import WaveDivider from "@/components/WaveDivider";
import Zdjecie from "@/components/Zdjecie";
import FaqAkordeon from "@/components/FaqAkordeon";
import StarIcon from "@/components/StarIcon";
import {
  IconBadgeCheck,
  IconGroups,
  IconMeal,
  IconMusic,
  IconPuzzle,
  IconRun,
  IconSpeech,
} from "@/components/icons";
import { ofertaZlobek, placowki, seo, ui, zdjeciaStron } from "@/data/tresci";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: seo.ofertaZlobek.tytul,
  description: seo.ofertaZlobek.opis,
};

const ikonyOferty: Record<string, ComponentType<{ className?: string }>> = {
  grupy: IconGroups,
  sensoryka: IconPuzzle,
  muzyka: IconMusic,
  spacery: IconRun,
  wyzywienie: IconMeal,
  raport: IconSpeech,
};

/** Żłobek prowadzą tylko placówki z typem zawierającym „zlobek". */
const placowkiZeZlobkiem = placowki.filter((p) => p.typ?.includes("zlobek"));

const jsonLdFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: ofertaZlobek.faq.lista.map((p) => ({
    "@type": "Question",
    name: p.pytanie,
    acceptedAnswer: {
      "@type": "Answer",
      text: p.odpowiedz,
    },
  })),
};

const jsonLdBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: ofertaZlobek.okruszki.start, item: SITE_URL },
    {
      "@type": "ListItem",
      position: 2,
      name: ofertaZlobek.okruszki.biezaca,
      item: `${SITE_URL}/oferta/zlobek`,
    },
  ],
};

export default function OfertaZlobek() {
  const { hero, oferta, adaptacja, planDnia, cennik, faq, okruszki } =
    ofertaZlobek;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />

      {/* 1. Intro */}
      <section className="bg-bg-soft">
        <div className="container-content py-12 md:py-16">
          <nav aria-label={ui.okruszkiAria} className="mb-6">
            <ol className="flex flex-wrap gap-2 text-sm font-semibold text-text-muted/70">
              <li>
                <Link href="/" className="hover:text-primary-dark">
                  {okruszki.start}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>{okruszki.oferta}</li>
              <li aria-hidden="true">/</li>
              <li className="text-primary-dark">{okruszki.biezaca}</li>
            </ol>
          </nav>

          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-accent/15 px-4 py-1.5 text-sm font-bold text-accent">
                <StarIcon className="h-4 w-4" />
                {hero.odznaka}
              </span>
              <h1 className="mt-5 font-heading text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
                {hero.tytul}
              </h1>
              <p className="mt-5 max-w-xl leading-7 text-text-muted">
                {hero.podtytul}
              </p>
              <p className="mt-4 max-w-xl text-sm leading-6 text-text-muted">
                {hero.placowkiPrefiks}{" "}
                {placowkiZeZlobkiem.map((p, i) => (
                  <span key={p.slug}>
                    {i > 0 && ", "}
                    <Link
                      href={`/placowki/${p.slug}`}
                      className="font-semibold text-primary-dark underline underline-offset-4 hover:text-accent"
                    >
                      {p.miasto}
                    </Link>
                  </span>
                ))}
                .
              </p>
            </div>
            <Zdjecie
              src={zdjeciaStron.zlobekHero}
              opis={hero.opisZdjecia}
              priorytet
              className="aspect-[4/3] w-full rounded-hero shadow-card-hover"
            />
          </div>
        </div>
        <WaveDivider fill="var(--color-surface)" />
      </section>

      {/* 2. Co oferujemy */}
      <section className="bg-surface">
        <div className="container-content py-16 md:py-20">
          <h2 className="text-center font-heading text-3xl font-bold md:text-4xl">
            {oferta.naglowek}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center leading-7 text-text-muted">
            {oferta.opis}
          </p>

          <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {oferta.lista.map((pozycja) => {
              const Ikona = ikonyOferty[pozycja.klucz as keyof typeof ikonyOferty];
              return (
                <li
                  key={pozycja.klucz}
                  className="rounded-card bg-surface p-8 shadow-card transition-shadow hover:shadow-card-hover"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-input bg-accent/15 text-accent">
                    <Ikona className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 font-heading text-xl font-bold">
                    {pozycja.tytul}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-text-muted">
                    {pozycja.opis}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
        <WaveDivider fill="var(--color-bg-soft)" />
      </section>

      {/* 3. Adaptacja */}
      <section className="bg-bg-soft">
        <div className="container-content py-16 md:py-20">
          <h2 className="text-center font-heading text-3xl font-bold md:text-4xl">
            {adaptacja.naglowek}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center leading-7 text-text-muted">
            {adaptacja.opis}
          </p>

          <ol className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {adaptacja.kroki.map((krok, i) => (
              <li
                key={krok.tytul}
                className="rounded-card bg-surface p-7 text-center shadow-card"
              >
                <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary font-heading text-lg font-extrabold text-secondary">
                  {i + 1}
                </span>
                <h3 className="mt-5 font-heading text-lg font-bold">
                  {krok.tytul}
                </h3>
                <p className="mt-3 text-sm leading-6 text-text-muted">
                  {krok.opis}
                </p>
              </li>
            ))}
          </ol>
        </div>
        <WaveDivider fill="var(--color-surface)" />
      </section>

      {/* 4. Plan dnia */}
      <section className="bg-surface">
        <div className="container-content grid gap-12 py-16 md:grid-cols-2 md:py-20">
          <div>
            <h2 className="font-heading text-3xl font-bold md:text-4xl">
              {planDnia.naglowek}
            </h2>
            <p className="mt-5 leading-7 text-text-muted">{planDnia.opis}</p>
            <Zdjecie
              src={zdjeciaStron.zlobekPlanDnia}
              opis={planDnia.opisZdjecia}
              className="mt-8 aspect-[4/3] w-full rounded-hero shadow-card-hover"
            />
          </div>

          <ol className="relative space-y-6 border-l border-primary/30 pl-8 md:pt-2">
            {planDnia.lista.map((punkt) => (
              <li key={punkt.godzina} className="relative">
                <span className="absolute -left-[2.6rem] flex h-7 w-7 items-center justify-center rounded-full bg-primary text-secondary ring-4 ring-surface">
                  <StarIcon className="h-3.5 w-3.5" />
                </span>
                <p className="text-sm font-bold text-primary-dark">
                  {punkt.godzina}
                </p>
                <p className="mt-1 font-semibold">{punkt.opis}</p>
              </li>
            ))}
          </ol>
        </div>
        <WaveDivider fill="var(--color-bg-soft)" />
      </section>

      {/* 5. Cennik + dofinansowania */}
      <section className="bg-bg-soft">
        <div className="container-content py-16 md:py-20">
          <h2 className="text-center font-heading text-3xl font-bold md:text-4xl">
            {cennik.naglowek}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center leading-7 text-text-muted">
            {cennik.opis}
          </p>

          <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:items-start">
            <div className="overflow-hidden rounded-hero bg-surface shadow-card-hover">
              <div className="relative overflow-hidden bg-secondary px-8 py-7 text-center">
                <StarIcon className="absolute -right-2 top-2 h-20 w-20 rotate-12 text-surface/10" />
                <h3 className="relative z-10 font-heading text-2xl font-bold text-surface">
                  {cennik.kartaTytul}
                </h3>
                <p className="relative z-10 mt-2 text-sm text-surface/80">
                  {cennik.kartaPodtytul}
                </p>
              </div>

              <dl className="divide-y divide-accent/20 px-8 py-4">
                {cennik.pozycje.map((pozycja) => (
                  <div
                    key={pozycja.etykieta}
                    className="flex items-baseline justify-between gap-4 py-5"
                  >
                    <dt className="text-xs font-bold uppercase tracking-[0.1em] text-text-muted">
                      {pozycja.etykieta}
                    </dt>
                    <dd className="font-heading text-3xl font-extrabold text-primary-dark">
                      {pozycja.kwota}
                      <span className="ml-1 align-middle text-sm font-bold text-text-muted">
                        {pozycja.jednostka}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="px-8 pb-8 text-xs italic leading-5 text-text-muted">
                {cennik.uwaga}
              </p>
            </div>

            <div className="rounded-hero bg-secondary p-8 shadow-card-hover">
              <div className="flex items-center gap-3 text-primary">
                <IconBadgeCheck className="h-7 w-7" />
                <h3 className="font-heading text-2xl font-bold text-surface">
                  {cennik.dofinansowania.naglowek}
                </h3>
              </div>
              <p className="mt-4 leading-7 text-surface/80">
                {cennik.dofinansowania.opis}
              </p>

              <ul className="mt-6 space-y-4">
                {cennik.dofinansowania.lista.map((pozycja) => (
                  <li key={pozycja} className="flex gap-3 text-surface">
                    <StarIcon className="mt-1 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-sm leading-6">{pozycja}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-sm leading-6 text-surface/70">
                {cennik.dofinansowania.uwaga}
              </p>

              <Link
                href="/rekrutacja"
                className="mt-7 inline-block rounded-card bg-primary px-7 py-3.5 text-sm font-bold tracking-[0.05em] text-secondary transition-colors hover:bg-primary-dark hover:text-surface"
              >
                {cennik.dofinansowania.cta}
              </Link>
            </div>
          </div>
        </div>
        <WaveDivider fill="var(--color-surface)" />
      </section>

      {/* 6. FAQ */}
      <section className="bg-surface">
        <div className="container-content py-16 md:py-20">
          <h2 className="text-center font-heading text-3xl font-bold md:text-4xl">
            {faq.naglowek}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center leading-7 text-text-muted">
            {faq.opis}
          </p>
          <div className="mx-auto mt-12 max-w-3xl">
            <FaqAkordeon pytania={faq.lista} />
          </div>
        </div>
        <WaveDivider fill="var(--color-secondary)" />
      </section>

      {/* 7. CTA końcowe */}
      <CtaBar />
    </>
  );
}
