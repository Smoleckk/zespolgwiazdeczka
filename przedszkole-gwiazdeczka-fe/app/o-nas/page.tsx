import type { Metadata } from "next";
import type { ComponentType } from "react";
import Link from "next/link";
import CtaBar from "@/components/CtaBar";
import WaveDivider from "@/components/WaveDivider";
import Zdjecie from "@/components/Zdjecie";
import PlacowkaCard from "@/components/PlacowkaCard";
import {
  IconBadgeCheck,
  IconGroups,
  IconRocket,
  IconShield,
  IconSparkle,
} from "@/components/icons";
import { oNas, placowki, seo, ui, zdjeciaStron } from "@/data/tresci";

export const metadata: Metadata = {
  title: seo.oNas.tytul,
  description: seo.oNas.opis,
};

const ikonyWartosci: Record<string, ComponentType<{ className?: string }>> = {
  bezpieczenstwo: IconShield,
  indywidualnosc: IconSparkle,
  rozwoj: IconRocket,
  partnerstwo: IconGroups,
};

export default function ONas() {
  return (
    <>
      {/* 1. Hero */}
      <section className="bg-bg-soft">
        <div className="container-content py-12 md:py-16">
          <nav aria-label={ui.okruszkiAria} className="mb-4">
            <ol className="flex gap-2 text-sm font-semibold text-text-muted/70">
              <li>
                <Link href="/" className="hover:text-primary-dark">
                  {oNas.okruszki.start}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-primary-dark">{oNas.okruszki.biezaca}</li>
            </ol>
          </nav>
          <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
            {oNas.hero.tytul}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-7 text-text-muted">
            {oNas.hero.podtytul}
          </p>
        </div>
        <WaveDivider fill="var(--color-surface)" />
      </section>

      {/* 2. Nasza historia */}
      <section className="bg-surface">
        <div className="container-content py-16 md:py-20">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="font-heading text-3xl font-bold">
                {oNas.historia.naglowek}
              </h2>
              <div className="mt-6 space-y-4 leading-7 text-text-muted">
                {oNas.historia.akapity.map((akapit) => (
                  <p key={akapit}>{akapit}</p>
                ))}
              </div>
            </div>
            <Zdjecie
              src={zdjeciaStron.oNasHistoria}
              opis={oNas.historia.opisZdjecia}
              className="aspect-[4/3] w-full rounded-hero shadow-card-hover"
            />
          </div>

          {/* Oś czasu */}
          <div className="relative mt-16 grid grid-cols-2 gap-8 md:mt-20 md:grid-cols-4">
            <div
              aria-hidden="true"
              className="absolute top-2 left-0 hidden h-px w-full bg-accent/30 md:block"
            />
            {oNas.historia.osOtwarcia.map((etap) => (
              <div
                key={etap.miejsce}
                className="relative flex flex-col items-center text-center"
              >
                <span
                  aria-hidden="true"
                  className="mb-4 h-4 w-4 rounded-full bg-primary ring-8 ring-surface"
                />
                <span className="text-sm font-bold text-primary-dark">
                  {etap.rok}
                </span>
                <p className="mt-1 px-2 text-sm font-semibold">
                  {etap.miejsce}
                </p>
              </div>
            ))}
          </div>
        </div>
        <WaveDivider fill="var(--color-bg-soft)" />
      </section>

      {/* 3. Misja i wartości */}
      <section className="bg-bg-soft">
        <div className="container-content py-16 md:py-20">
          <h2 className="text-center font-heading text-3xl font-bold md:text-4xl">
            {oNas.wartosci.naglowek}
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {oNas.wartosci.lista.map((w) => {
              const Ikona = ikonyWartosci[w.klucz as keyof typeof ikonyWartosci];
              return (
                <div
                  key={w.klucz}
                  className="rounded-card bg-surface p-8 shadow-card transition-shadow hover:shadow-card-hover"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-input bg-accent/15 text-accent">
                    <Ikona className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 font-heading text-xl font-bold">
                    {w.tytul}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-text-muted">
                    {w.opis}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
        <WaveDivider fill="var(--color-surface)" />
      </section>

      {/* 4. Nasza kadra */}
      <section className="bg-surface">
        <div className="container-content flex flex-col items-center gap-12 py-16 md:flex-row md:py-20">
          <Zdjecie
            src={zdjeciaStron.oNasKadra}
            opis={oNas.kadra.opisZdjecia}
            className="aspect-[4/3] w-full rounded-hero shadow-card-hover md:w-1/2"
          />
          <div className="md:w-1/2">
            <h2 className="font-heading text-3xl font-bold">
              {oNas.kadra.naglowek}
            </h2>
            <p className="mt-6 leading-7 text-text-muted">
              {oNas.kadra.akapit}
            </p>
            <div className="mt-6 flex items-center gap-3 text-primary-dark">
              <IconBadgeCheck className="h-6 w-6 shrink-0" />
              <span className="text-sm font-bold tracking-[0.05em]">
                {oNas.kadra.odznaka}
              </span>
            </div>
          </div>
        </div>
        <WaveDivider fill="var(--color-bg-soft)" />
      </section>

      {/* 5. Placówki w skrócie */}
      <section className="bg-bg-soft">
        <div className="container-content py-16 md:py-20">
          <h2 className="text-center font-heading text-3xl font-bold md:text-4xl">
            {oNas.placowkiNaglowek}
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {placowki.map((p, i) => (
              <PlacowkaCard
                key={p.slug}
                placowka={p}
                numer={i + 1}
                wariant="kompaktowa"
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. CTA końcowe */}
      <CtaBar />
    </>
  );
}
