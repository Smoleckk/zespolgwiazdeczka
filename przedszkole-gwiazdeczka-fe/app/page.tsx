import type { ComponentType } from "react";
import Link from "next/link";
import CtaBar from "@/components/CtaBar";
import WaveDivider from "@/components/WaveDivider";
import Zdjecie from "@/components/Zdjecie";
import PlacowkaCard from "@/components/PlacowkaCard";
import {
  IconArrowRight,
  IconBadgeCheck,
  IconFacebook,
  IconBaby,
  IconGraduationCap,
  IconGroups,
  IconHome,
  IconPuzzle,
} from "@/components/icons";
import { placowki, seo, statystyki, stronaGlowna, ui, zdjeciaStron } from "@/data/tresci";
import { SITE_URL } from "@/lib/site";
import { adresFacebooka } from "@/lib/social";

/** Ikony nie są treścią do edycji — dobierane po `klucz`/nazwie oferty z data/tresci.ts. */
const ikonyOferty: Record<"zlobek" | "przedszkole", ComponentType<{ className?: string }>> = {
  zlobek: IconBaby,
  przedszkole: IconGraduationCap,
};

const ikonyWyroznikow: Record<string, ComponentType<{ className?: string }>> = {
  grupy: IconGroups,
  kadra: IconGraduationCap,
  atmosfera: IconHome,
  zajecia: IconPuzzle,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: seo.organizacja.nazwa,
  url: SITE_URL,
  foundingDate: statystyki.odRoku,
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Hero */}
      <section className="bg-bg-soft">
        <div className="container-content grid gap-12 py-16 md:grid-cols-2 md:items-center md:py-24">
          <div>
            <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
              {stronaGlowna.hero.tytul}
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-7 text-text-muted">
              {stronaGlowna.hero.podtytul}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/rekrutacja"
                className="rounded-card bg-primary px-8 py-4 text-base font-bold tracking-[0.05em] text-secondary shadow-card transition-colors hover:bg-primary-dark hover:text-surface"
              >
                {ui.przyciski.zapiszDziecko}
              </Link>
              <Link
                href="/placowki"
                className="rounded-card border-2 border-primary px-8 py-4 text-base font-bold tracking-[0.05em] text-primary-dark transition-colors hover:bg-primary/5"
              >
                {ui.przyciski.naszePlacowki}
              </Link>
            </div>
          </div>

          <Zdjecie
            src={zdjeciaStron.homeHero}
            opis={stronaGlowna.hero.opisZdjecia}
            priorytet
            className="aspect-[4/3] w-full rounded-hero shadow-card-hover"
          />
        </div>
        <WaveDivider fill="var(--color-surface)" />
      </section>

      {/* 2. Pasek zaufania */}
      <section className="bg-surface">
        <div className="container-content grid grid-cols-2 gap-8 py-16 text-center md:grid-cols-4">
          {stronaGlowna.paskZaufania.map((l) => (
            <div key={l.etykieta}>
              <p className="font-heading text-4xl font-extrabold text-primary-dark md:text-5xl">
                {l.wartosc}
              </p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.05em] text-text-muted">
                {l.etykieta}
              </p>
            </div>
          ))}
        </div>
        <WaveDivider fill="var(--color-bg-soft)" />
      </section>

      {/* 3. Nasze placówki */}
      <section className="bg-bg-soft">
        <div className="container-content py-16 md:py-20">
          <h2 className="text-center font-heading text-3xl font-bold md:text-4xl">
            {stronaGlowna.placowkiNaglowek}
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
            {placowki.map((p) => (
              <PlacowkaCard key={p.slug} placowka={p} />
            ))}
          </div>
        </div>
        <WaveDivider fill="var(--color-surface)" />
      </section>

      {/* 4. Oferta w skrócie */}
      <section className="bg-surface">
        <div className="container-content py-16 md:py-20">
          <div className="grid gap-8 md:grid-cols-2">
            {Object.entries(stronaGlowna.oferta).map(([klucz, o]) => {
              const Ikona = ikonyOferty[klucz as keyof typeof ikonyOferty];
              return (
                <div
                  key={klucz}
                  className="flex flex-col items-center gap-6 rounded-hero border border-accent/20 bg-bg-soft p-8 text-center sm:flex-row sm:text-left md:p-10"
                >
                  <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-card bg-surface text-secondary shadow-card">
                    <Ikona className="h-10 w-10" />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-bold">{o.tytul}</h3>
                    <p className="mt-3 leading-6 text-text-muted">{o.opis}</p>
                    {"dofinansowanie" in o && (
                      <Link
                        href="/oferta/zlobek#dofinansowanie"
                        className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent/15 px-4 py-1.5 text-sm font-bold text-accent transition-colors hover:bg-accent/25"
                      >
                        <IconBadgeCheck className="h-4 w-4" />
                        {o.dofinansowanie}
                      </Link>
                    )}
                    <br />
                    <Link
                      href={o.href}
                      className="mt-4 inline-flex items-center gap-2 font-bold text-primary-dark transition-all hover:gap-3"
                    >
                      Dowiedz się więcej <IconArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <WaveDivider fill="var(--color-bg-soft)" />
      </section>

      {/* 5. Dlaczego Gwiazdeczka */}
      <section className="bg-bg-soft">
        <div className="container-content py-16 md:py-20">
          <h2 className="text-center font-heading text-3xl font-bold md:text-4xl">
            {stronaGlowna.dlaczegoNaglowek}
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stronaGlowna.wyrozniki.map((w) => {
              const Ikona = ikonyWyroznikow[w.klucz as keyof typeof ikonyWyroznikow];
              return (
                <div
                  key={w.klucz}
                  className="flex flex-col items-center rounded-card bg-surface p-8 text-center shadow-card transition-colors hover:bg-primary/5"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/15 text-accent">
                    <Ikona className="h-7 w-7" />
                  </div>
                  <h3 className="mt-6 font-heading text-lg font-bold">
                    {w.tytul}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-text-muted">
                    {w.opis}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
        <WaveDivider fill={adresFacebooka ? "var(--color-surface)" : "var(--color-secondary)"} />
      </section>

      {/* 6. Obserwuj nas na Facebooku — aktualności żyją na FB, nie na stronie */}
      {adresFacebooka && (
        <section className="bg-surface">
          <div className="container-content py-16 md:py-20">
            <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 rounded-hero border border-accent/20 bg-bg-soft p-8 text-center sm:flex-row sm:text-left md:p-12">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-secondary text-surface shadow-card">
                <IconFacebook className="h-9 w-9" />
              </div>
              <div>
                <h2 className="font-heading text-2xl font-bold md:text-3xl">
                  {stronaGlowna.facebook.naglowek}
                </h2>
                <p className="mt-3 leading-7 text-text-muted">{stronaGlowna.facebook.opis}</p>
                <a
                  href={adresFacebooka}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-card bg-primary px-7 py-3.5 font-bold text-secondary shadow-card transition-colors hover:bg-primary-dark hover:text-surface"
                >
                  <IconFacebook className="h-5 w-5" />
                  {stronaGlowna.facebook.przycisk}
                </a>
              </div>
            </div>
          </div>
          <WaveDivider fill="var(--color-secondary)" />
        </section>
      )}

      {/* 6. Opinie rodziców — pominięte w MVP: brak zgód rodziców na publikację (spec docs/strony/strona-glowna.md) */}

      {/* 7. CTA końcowe */}
      <CtaBar />
    </>
  );
}
