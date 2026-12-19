import type { Metadata } from "next";
import Link from "next/link";
import CtaBar from "@/components/CtaBar";
import WaveDivider from "@/components/WaveDivider";
import FaqAkordeon from "@/components/FaqAkordeon";
import Telefon from "@/components/Telefon";
import { IconArrowRight, IconHelp } from "@/components/icons";
import { faq, seo, telefonGlowny, ui, wszystkiePytania } from "@/data/tresci";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  // Sufiks „| Gwiazdeczka" dokłada szablon z app/layout.tsx
  title: seo.faq.tytul,
  description: seo.faq.opis,
  alternates: { canonical: "/faq" },
};

/**
 * `FAQPage` jest w całym serwisie TYLKO tutaj — te same pytania pokazujemy też
 * na /rekrutacja i stronach oferty, a Google zabrania oznaczania tej samej pary
 * pytanie–odpowiedź pod wieloma adresami (spec: docs/strony/faq.md).
 */
const jsonLdFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: wszystkiePytania.map((p) => ({
    "@type": "Question",
    name: p.pytanie,
    acceptedAnswer: {
      "@type": "Answer",
      text: p.odpowiedz,
    },
  })),
};

const jsonLdOkruszkow = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: faq.okruszki.start,
      item: SITE_URL,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: faq.okruszki.biezaca,
      item: `${SITE_URL}/faq`,
    },
  ],
};

/** Sekcje grup idą na przemian: jasna karta / piaskowe tło. */
function tloGrupy(i: number) {
  return i % 2 === 0 ? "bg-surface" : "bg-bg-soft";
}

/** Fala musi mieć kolor sekcji NASTĘPNEJ — po ostatniej grupie jest blok kontaktowy. */
function falaPoGrupie(i: number, ostatnia: number) {
  if (i === ostatnia) return "var(--color-bg-soft)";
  return i % 2 === 0 ? "var(--color-bg-soft)" : "var(--color-surface)";
}

export default function StronaFaq() {
  const ostatnia = faq.grupy.length - 1;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOkruszkow) }}
      />

      {/* 1. Hero kompaktowy + 2. spis sekcji */}
      <section className="bg-bg-soft">
        <div className="container-content py-12 md:py-16">
          <nav aria-label={ui.okruszkiAria} className="mb-4">
            <ol className="flex gap-2 text-sm font-semibold text-text-muted/70">
              <li>
                <Link href="/" className="hover:text-primary-dark">
                  {faq.okruszki.start}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-primary-dark">{faq.okruszki.biezaca}</li>
            </ol>
          </nav>

          <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
            {faq.hero.tytul}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-7 text-text-muted">
            {faq.hero.podtytul}
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-text-muted">
            {faq.hero.pomoc}{" "}
            <Telefon numer={telefonGlowny} className="font-bold text-primary-dark" />
          </p>

          {/* Skoki kotwicowe — czysty HTML, działają bez JavaScriptu */}
          <nav aria-label={faq.spis.naglowek} className="mt-10">
            <p className="text-sm font-semibold tracking-[0.05em] text-text-muted">
              {faq.spis.naglowek}
            </p>
            <ul className="mt-4 flex flex-wrap gap-3">
              {faq.grupy.map((grupa) => (
                <li key={grupa.id}>
                  <a
                    href={`#${grupa.id}`}
                    className="flex items-center gap-2 rounded-card bg-surface px-5 py-3 text-sm font-bold text-primary-dark shadow-card transition-shadow hover:shadow-card-hover"
                  >
                    {grupa.naglowek}
                    <span className="font-semibold text-text-muted">
                      {faq.spis.liczba.replace(
                        "{liczba}",
                        String(grupa.lista.length),
                      )}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <WaveDivider fill="var(--color-surface)" />
      </section>

      {/* 3–5. Grupy pytań */}
      {faq.grupy.map((grupa, i) => (
        <section
          key={grupa.id}
          id={grupa.id}
          className={`scroll-mt-20 ${tloGrupy(i)}`}
        >
          <div className="container-content py-14 md:py-20">
            <h2 className="flex items-center gap-3 font-heading text-3xl font-bold md:text-4xl">
              <IconHelp className="h-7 w-7 shrink-0 text-primary" />
              {grupa.naglowek}
            </h2>
            <p className="mt-3 max-w-2xl text-lg text-text-muted">
              {grupa.opis}
            </p>

            <div className="mx-auto mt-10 max-w-3xl">
              <FaqAkordeon pytania={grupa.lista} />
            </div>

            <div className="mx-auto mt-8 max-w-3xl">
              <Link
                href={grupa.href}
                className="inline-flex items-center gap-2 text-sm font-bold text-primary-dark transition-all hover:gap-3"
              >
                {grupa.link}
                <IconArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <WaveDivider fill={falaPoGrupie(i, ostatnia)} />
        </section>
      ))}

      {/* 6. Nadal masz pytanie? */}
      <section className="bg-bg-soft">
        <div className="container-content py-14 text-center md:py-16">
          <h2 className="font-heading text-3xl font-bold">
            {faq.kontakt.naglowek}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-lg leading-7 text-text-muted">
            {faq.kontakt.opis}
          </p>
          <Link
            href="/kontakt"
            className="mt-8 inline-flex rounded-card border-2 border-primary px-8 py-4 text-base font-bold tracking-[0.05em] text-primary-dark transition-colors hover:bg-primary hover:text-secondary"
          >
            {ui.przyciski.skontaktuj}
          </Link>
        </div>
        <WaveDivider fill="var(--color-secondary)" />
      </section>

      {/* 7. CTA końcowe */}
      <CtaBar />
    </>
  );
}
