import type { Metadata } from "next";
import Link from "next/link";
import CtaBar from "@/components/CtaBar";
import WaveDivider from "@/components/WaveDivider";
import Telefon from "@/components/Telefon";
import StarIcon from "@/components/StarIcon";
import {
  IconArrowRight,
  IconDoc,
  IconDownload,
  IconPdf,
  IconSheet,
} from "@/components/icons";
import { pliki, seo, telefonGlowny, ui } from "@/data/tresci";
import {
  etykietaAktualizacji,
  etykietaPrzycisku,
  grupyDokumentow,
  wyroznioneDokumenty,
  type DokumentDoPobrania,
} from "@/lib/pliki";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  // Sufiks „| Gwiazdeczka" dokłada szablon z app/layout.tsx
  title: seo.pliki.tytul,
  description: seo.pliki.opis,
  alternates: { canonical: "/pliki" },
};

const jsonLdOkruszkow = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: pliki.okruszki.start,
      item: SITE_URL,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: pliki.okruszki.biezaca,
      item: `${SITE_URL}/pliki`,
    },
  ],
};

/** Ikona zależna od typu pliku (wzorzec „wiersz pliku" ze specyfikacji). */
const ikonyTypow = { PDF: IconPdf, DOC: IconDoc, DOCX: IconDoc, XLS: IconSheet, XLSX: IconSheet } as const;

function IkonaTypu({ typ, className }: { typ: string; className?: string }) {
  const Ikona = ikonyTypow[typ as keyof typeof ikonyTypow] ?? IconDoc;
  return <Ikona className={className} />;
}

/** Kolory kafli i pasków grup — cykl z palety ZATWIERDZONE.md */
const koloryKafli = [
  "bg-primary/20 text-primary-dark",
  "bg-accent/15 text-accent",
  "bg-secondary/10 text-secondary",
];
const koloryPaskow = ["bg-accent", "bg-primary", "bg-secondary"];

/** Metadane pliku + przycisk pobrania — prawa strona wiersza listy. */
function AkcjaPobrania({ dokument }: { dokument: DokumentDoPobrania }) {
  return (
    <div className="flex items-center justify-between gap-6 sm:justify-end">
      <div className="sm:text-right">
        <p className="text-xs font-bold uppercase tracking-[0.08em] text-text-muted">
          {dokument.typ} · {dokument.rozmiar}
        </p>
        <p className="mt-0.5 text-xs text-text-muted/80">
          {etykietaAktualizacji(dokument.aktualizacja)}
        </p>
      </div>
      <a
        href={dokument.sciezka}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={dokument.etykietaPobrania}
        className="inline-flex shrink-0 items-center gap-2 rounded-card border-2 border-primary px-5 py-2.5 text-sm font-bold text-primary-dark transition-colors hover:bg-primary hover:text-secondary"
      >
        <IconDownload className="h-4 w-4" />
        {ui.pliki.pobierz}
      </a>
    </div>
  );
}

export default function StronaPlikow() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOkruszkow) }}
      />

      {/* 1. Hero kompaktowy */}
      <section className="bg-bg-soft">
        <div className="container-content py-12 md:py-16">
          <nav aria-label={ui.okruszkiAria} className="mb-4">
            <ol className="flex gap-2 text-sm font-semibold text-text-muted/70">
              <li>
                <Link href="/" className="hover:text-primary-dark">
                  {pliki.okruszki.start}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-primary-dark">{pliki.okruszki.biezaca}</li>
            </ol>
          </nav>
          <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
            {pliki.hero.tytul}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-7 text-text-muted">
            {pliki.hero.podtytul}
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-text-muted">
            {pliki.hero.pomoc}{" "}
            <Telefon numer={telefonGlowny} className="font-bold text-primary-dark" />
          </p>
        </div>
        <WaveDivider fill="var(--color-surface)" />
      </section>

      {/* 2. Najczęściej pobierane */}
      {wyroznioneDokumenty.length > 0 && (
        <section className="bg-surface">
          <div className="container-content py-14 md:py-20">
            <h2 className="flex items-center gap-3 font-heading text-3xl font-bold md:text-4xl">
              <StarIcon className="h-7 w-7 shrink-0 text-primary" />
              {pliki.wyroznione.naglowek}
            </h2>
            <ul className="mt-10 grid gap-6 md:grid-cols-3 md:gap-8">
              {wyroznioneDokumenty.map((dokument, i) => (
                <li
                  key={dokument.id}
                  className="flex flex-col items-center rounded-hero bg-bg-soft p-8 text-center shadow-card transition-shadow hover:shadow-card-hover"
                >
                  <span
                    className={`flex h-16 w-16 items-center justify-center rounded-full ${koloryKafli[i % koloryKafli.length]}`}
                  >
                    <IkonaTypu typ={dokument.typ} className="h-8 w-8" />
                  </span>
                  <h3 className="mt-6 font-heading text-xl font-bold">
                    {dokument.nazwa}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-text-muted">
                    {dokument.opis}
                  </p>
                  <p className="mt-4 text-xs font-bold uppercase tracking-[0.08em] text-text-muted">
                    {dokument.typ} · {dokument.rozmiar}
                  </p>
                  <a
                    href={dokument.sciezka}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={dokument.etykietaPobrania}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-card bg-primary px-6 py-3 text-sm font-bold text-secondary shadow-card transition-colors hover:bg-primary-dark hover:text-surface"
                  >
                    <IconDownload className="h-4 w-4" />
                    {etykietaPrzycisku(dokument.typ)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <WaveDivider fill="var(--color-bg-soft)" />
        </section>
      )}

      {/* 3. Wszystkie dokumenty — pogrupowane */}
      <section className="bg-bg-soft">
        <div className="container-content py-14 md:py-20">
          <h2 className="font-heading text-3xl font-bold md:text-4xl">
            {pliki.lista.naglowek}
          </h2>

          <div className="mt-10 space-y-12">
            {grupyDokumentow.map((grupa, i) => (
              <div key={grupa.id}>
                <h3 className="flex items-center gap-3 font-heading text-2xl font-bold">
                  <span
                    aria-hidden="true"
                    className={`h-8 w-2 shrink-0 rounded-full ${koloryPaskow[i % koloryPaskow.length]}`}
                  />
                  {grupa.naglowek}
                </h3>

                <ul className="mt-5 divide-y divide-outline/40 overflow-hidden rounded-hero bg-surface shadow-card">
                  {grupa.dokumenty.map((dokument) => (
                    <li
                      key={dokument.id}
                      className="flex flex-col gap-4 p-5 transition-colors hover:bg-bg-soft md:flex-row md:items-center md:justify-between md:gap-8 md:p-6"
                    >
                      <div className="flex items-start gap-4">
                        <span className="shrink-0 rounded-input bg-accent/15 p-3 text-accent">
                          <IkonaTypu typ={dokument.typ} />
                        </span>
                        <div>
                          <h4 className="font-heading text-base font-bold">
                            {dokument.nazwa}
                          </h4>
                          <p className="mt-1 text-sm leading-6 text-text-muted">
                            {dokument.opis}
                          </p>
                        </div>
                      </div>
                      <AkcjaPobrania dokument={dokument} />
                    </li>
                  ))}

                  {/* Pozycja, która jest stroną, nie plikiem (RODO) */}
                  {grupa.link && (
                    <li className="p-5 transition-colors hover:bg-bg-soft md:p-6">
                      <Link
                        href={grupa.link.href}
                        className="group flex items-start gap-4"
                      >
                        <span className="shrink-0 rounded-input bg-secondary/10 p-3 text-secondary">
                          <IconArrowRight className="h-6 w-6" />
                        </span>
                        <span>
                          <span className="block font-heading text-base font-bold text-secondary group-hover:text-primary-dark">
                            {grupa.link.nazwa}
                          </span>
                          <span className="mt-1 block text-sm leading-6 text-text-muted">
                            {grupa.link.opis}
                          </span>
                        </span>
                      </Link>
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <WaveDivider fill="var(--color-secondary)" />
      </section>

      {/* 4. CTA końcowe */}
      <CtaBar naglowek={pliki.cta.naglowek} opis={pliki.cta.opis} />
    </>
  );
}
