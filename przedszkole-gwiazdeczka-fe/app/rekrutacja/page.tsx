import type { Metadata } from "next";
import Link from "next/link";
import CtaBar from "@/components/CtaBar";
import WaveDivider from "@/components/WaveDivider";
import Zdjecie from "@/components/Zdjecie";
import FaqAkordeon from "@/components/FaqAkordeon";
import Formularz from "@/components/Formularz";
import Telefon from "@/components/Telefon";
import { IconArrowRight, IconHelp, IconPhone } from "@/components/icons";
import { placowki, rekrutacja, seo, ui, zdjeciaStron } from "@/data/tresci";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: seo.rekrutacja.tytul,
  description: seo.rekrutacja.opis,
};

const koloryKrokow = [
  "bg-primary text-secondary",
  "bg-accent/20 text-accent",
  "bg-secondary text-surface",
  "bg-accent text-surface",
];

const jsonLdFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: rekrutacja.faq.lista.map((p) => ({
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
    { "@type": "ListItem", position: 1, name: rekrutacja.okruszki.start, item: SITE_URL },
    { "@type": "ListItem", position: 2, name: rekrutacja.okruszki.biezaca, item: `${SITE_URL}/rekrutacja` },
  ],
};

export default function Rekrutacja() {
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

      {/* 1. Hero */}
      <section className="bg-bg-soft">
        <div className="container-content py-12 md:py-16">
          <nav aria-label={ui.okruszkiAria} className="mb-4">
            <ol className="flex gap-2 text-sm font-semibold text-text-muted/70">
              <li>
                <Link href="/" className="hover:text-primary-dark">
                  {rekrutacja.okruszki.start}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-primary-dark">{rekrutacja.okruszki.biezaca}</li>
            </ol>
          </nav>
          <h1 className="max-w-2xl font-heading text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
            {rekrutacja.hero.tytul}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-7 text-text-muted">
            {rekrutacja.hero.podtytul}
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-text-muted">
            {rekrutacja.hero.wiekInfo}
          </p>
          <Link
            href="#formularz"
            className="mt-8 inline-flex items-center gap-2 rounded-card bg-primary px-8 py-4 text-base font-bold tracking-[0.05em] text-secondary shadow-card transition-colors hover:bg-primary-dark hover:text-surface"
          >
            {rekrutacja.hero.cta}
            <span aria-hidden="true">↓</span>
          </Link>
        </div>
        <WaveDivider fill="var(--color-surface)" />
      </section>

      {/* 2. Jak zapisać dziecko */}
      <section className="bg-surface">
        <div className="container-content py-16 md:py-20">
          <h2 className="text-center font-heading text-3xl font-bold md:text-4xl">
            {rekrutacja.kroki.naglowek}
          </h2>
          <div className="relative mt-14 grid grid-cols-2 gap-8 md:grid-cols-4">
            <div
              aria-hidden="true"
              className="absolute top-10 left-0 hidden h-px w-full bg-accent/30 md:block"
            />
            {rekrutacja.kroki.lista.map((krok, i) => (
              <div
                key={krok}
                className="relative z-10 flex flex-col items-center text-center"
              >
                <div
                  className={`flex h-20 w-20 items-center justify-center rounded-full font-heading text-2xl font-extrabold shadow-card ${koloryKrokow[i % koloryKrokow.length]}`}
                >
                  {i + 1}
                </div>
                <p className="mt-4 px-2 font-heading text-base font-bold leading-tight">
                  {krok}
                </p>
              </div>
            ))}
          </div>
        </div>
        <WaveDivider fill="var(--color-bg-soft)" />
      </section>

      {/* 3. Formularz zgłoszeniowy + kontakt bezpośredni */}
      <section id="formularz" className="scroll-mt-20 bg-bg-soft">
        <div className="container-content grid gap-8 py-16 md:py-20 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Formularz wariant="rekrutacja" />
          </div>

          <div className="space-y-8">
            <div className="rounded-hero bg-secondary p-8 text-surface shadow-card">
              <h3 className="font-heading text-xl font-bold">
                {rekrutacja.kontaktBezposredni.naglowek}
              </h3>
              <p className="mt-3 text-sm leading-6 text-surface/80">
                {rekrutacja.kontaktBezposredni.opis}
              </p>
              <ul className="mt-6 space-y-3">
                {placowki.map((p) => (
                  <li key={p.slug}>
                    <a
                      href={`tel:${p.telefon.replace(/\s/g, "")}`}
                      className="group flex items-center justify-between rounded-input bg-surface/10 p-3 transition-colors hover:bg-surface/20"
                    >
                      <span className="flex flex-col">
                        <span className="font-bold">{p.miasto}</span>
                        <span className="text-sm text-surface/80">
                          <Telefon numer={p.telefon} className="text-surface/80" />
                        </span>
                      </span>
                      <IconPhone className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-card border border-accent/20 bg-surface p-6">
              <div className="flex items-center gap-3 text-primary-dark">
                <IconHelp className="h-6 w-6" />
                <h4 className="font-heading text-base font-bold">
                  {rekrutacja.pomoc.naglowek}
                </h4>
              </div>
              <p className="mt-3 text-sm leading-6 text-text-muted">
                {rekrutacja.pomoc.opis}
              </p>
              <Link
                href="#faq"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary-dark transition-all hover:gap-3"
              >
                {rekrutacja.pomoc.link} <IconArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <Zdjecie
              src={zdjeciaStron.rekrutacja}
              opis={rekrutacja.opisZdjecia}
              className="aspect-[4/3] w-full rounded-card shadow-card"
            />
          </div>
        </div>
        <WaveDivider fill="var(--color-surface)" />
      </section>

      {/* 4. FAQ rekrutacyjne */}
      <section id="faq" className="scroll-mt-20 bg-surface">
        <div className="container-content py-16 md:py-20">
          <h2 className="text-center font-heading text-3xl font-bold md:text-4xl">
            {rekrutacja.faq.naglowek}
          </h2>
          <div className="mx-auto mt-12 max-w-3xl">
            <FaqAkordeon pytania={rekrutacja.faq.lista} />
          </div>
        </div>
        <WaveDivider fill="var(--color-secondary)" />
      </section>

      {/* 5. CTA końcowe */}
      <CtaBar />
    </>
  );
}
