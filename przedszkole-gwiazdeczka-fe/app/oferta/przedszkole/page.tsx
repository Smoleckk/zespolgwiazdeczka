import type { Metadata } from "next";
import type { ComponentType } from "react";
import Link from "next/link";
import CtaBar from "@/components/CtaBar";
import WaveDivider from "@/components/WaveDivider";
import Zdjecie from "@/components/Zdjecie";
import FaqAkordeon from "@/components/FaqAkordeon";
import StarIcon from "@/components/StarIcon";
import KosztyKarta from "@/components/KosztyKarta";
import {
  IconArrowRight,
  IconBook,
  IconGlobe,
  IconMeal,
  IconMusic,
  IconPalette,
  IconRun,
  IconSpeech,
} from "@/components/icons";
import { ofertaPrzedszkole, seo, ui, zdjeciaStron } from "@/data/tresci";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: seo.ofertaPrzedszkole.tytul,
  description: seo.ofertaPrzedszkole.opis,
};

const ikonyOferty: Record<string, ComponentType<{ className?: string }>> = {
  podstawa: IconBook,
  angielski: IconGlobe,
  rytmika: IconMusic,
  plastyka: IconPalette,
  gimnastyka: IconRun,
  specjalisci: IconSpeech,
  wyzywienie: IconMeal,
};

// JSON-LD `FAQPage` dla tych pytań jest wyłącznie na /faq — te same pary
// pytanie–odpowiedź nie mogą być oznaczone pod wieloma adresami (docs/03-seo.md).

const jsonLdBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: ofertaPrzedszkole.okruszki.start, item: SITE_URL },
    {
      "@type": "ListItem",
      position: 2,
      name: ofertaPrzedszkole.okruszki.biezaca,
      item: `${SITE_URL}/oferta/przedszkole`,
    },
  ],
};

export default function OfertaPrzedszkole() {
  const { hero, oferta, planDnia, zajeciaDodatkowe, cennik, faq, okruszki } =
    ofertaPrzedszkole;
  const IkonaWyzywienie = ikonyOferty[oferta.wyzywienie.klucz as keyof typeof ikonyOferty];

  return (
    <>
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
            </div>
            <Zdjecie
              src={zdjeciaStron.przedszkoleHero}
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

            <li className="rounded-card bg-bg-soft p-8 shadow-card sm:col-span-2 lg:col-span-3">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-input bg-primary/25 text-primary-dark">
                  <IkonaWyzywienie className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-bold">
                    {oferta.wyzywienie.tytul}
                  </h3>
                  <p className="mt-3 max-w-3xl leading-6 text-text-muted">
                    {oferta.wyzywienie.opis}
                  </p>
                </div>
              </div>
            </li>
          </ul>
        </div>
        <WaveDivider fill="var(--color-bg-soft)" />
      </section>

      {/* 3. Plan dnia */}
      <section className="bg-bg-soft">
        <div className="container-content grid gap-12 py-16 md:grid-cols-2 md:py-20">
          <div>
            <h2 className="font-heading text-3xl font-bold md:text-4xl">
              {planDnia.naglowek}
            </h2>
            <p className="mt-5 leading-7 text-text-muted">{planDnia.opis}</p>
            <Zdjecie
              src={zdjeciaStron.przedszkolePlanDnia}
              opis={planDnia.opisZdjecia}
              className="mt-8 aspect-[4/3] w-full rounded-hero shadow-card-hover"
            />
          </div>

          <ol className="relative space-y-6 border-l border-primary/30 pl-8 md:pt-2">
            {planDnia.lista.map((punkt) => (
              <li key={punkt.godzina} className="relative">
                <span className="absolute -left-[2.6rem] flex h-7 w-7 items-center justify-center rounded-full bg-primary text-secondary ring-4 ring-bg-soft">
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
        <WaveDivider fill="var(--color-surface)" />
      </section>

      {/* 4. Zajęcia dodatkowe */}
      <section className="bg-surface">
        <div className="container-content py-16 md:py-20">
          <h2 className="text-center font-heading text-3xl font-bold md:text-4xl">
            {zajeciaDodatkowe.naglowek}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center leading-7 text-text-muted">
            {zajeciaDodatkowe.opis}
          </p>

          <ul className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
            {zajeciaDodatkowe.lista.map((zajecie) => (
              <li
                key={zajecie.nazwa}
                className="flex items-center justify-between gap-4 rounded-card border border-accent/20 bg-surface p-5"
              >
                <span className="flex items-center gap-3 font-semibold">
                  <StarIcon className="h-4 w-4 shrink-0 text-primary" />
                  {zajecie.nazwa}
                </span>
                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${
                    zajecie.wCzesnym
                      ? "bg-accent/15 text-accent"
                      : "bg-primary/20 text-primary-dark"
                  }`}
                >
                  {zajecie.wCzesnym
                    ? zajeciaDodatkowe.etykietaWCzesnym
                    : zajeciaDodatkowe.etykietaPlatne}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <WaveDivider fill="var(--color-bg-soft)" />
      </section>

      {/* 5. Koszty — bez cen na stronie, podajemy je przez telefon */}
      <section className="bg-bg-soft">
        <div className="container-content py-16 md:py-20">
          <h2 className="text-center font-heading text-3xl font-bold md:text-4xl">
            {cennik.naglowek}
          </h2>
          <KosztyKarta opis={cennik.opis} className="mx-auto mt-12 max-w-2xl" />
        </div>
        <WaveDivider fill="var(--color-surface)" />
      </section>

      {/* 6. FAQ */}
      <section className="bg-surface">
        <div className="container-content py-16 md:py-20">
          <h2 className="text-center font-heading text-3xl font-bold md:text-4xl">
            {faq.naglowek}
          </h2>
          <div className="mx-auto mt-12 max-w-3xl">
            <FaqAkordeon pytania={faq.lista} />
            <Link
              href="/faq"
              className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary-dark transition-all hover:gap-3"
            >
              {ui.przyciski.wszystkiePytania}
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
        <WaveDivider fill="var(--color-secondary)" />
      </section>

      {/* 7. CTA końcowe */}
      <CtaBar />
    </>
  );
}
