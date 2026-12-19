import type { Metadata } from "next";
import Link from "next/link";
import CtaBar from "@/components/CtaBar";
import MapaPlacowek from "@/components/MapaPlacowek";
import PlacowkaCard from "@/components/PlacowkaCard";
import WaveDivider from "@/components/WaveDivider";
import { IconLocation } from "@/components/icons";
import { placowki, placowkiLista, seo, ui } from "@/data/tresci";
import { SITE_URL } from "@/lib/site";
import ZgodaCookies from "@/components/ZgodaCookies";

export const metadata: Metadata = {
  // Sufiks „| Gwiazdeczka" dokłada szablon z app/layout.tsx
  title: seo.placowkiLista.tytul,
  description: seo.placowkiLista.opis,
  alternates: { canonical: "/placowki" },
};

const jsonLdOkruszkow = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: placowkiLista.okruszki.start,
      item: SITE_URL,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: placowkiLista.okruszki.biezaca,
      item: `${SITE_URL}/placowki`,
    },
  ],
};

/** Lista placówek jako ItemList — pojedyncze JSON-LD `Preschool` są na podstronach */
const jsonLdListy = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: placowkiLista.hero.tytul,
  itemListElement: placowki.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: p.nazwa,
    url: `${SITE_URL}/placowki/${p.slug}`,
  })),
};

export default function StronaPlacowek() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOkruszkow) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdListy) }}
      />

      {/* 1. Intro */}
      <section className="bg-bg-soft">
        <div className="container-content py-12 md:py-16">
          <nav aria-label={ui.okruszkiAria} className="mb-4">
            <ol className="flex gap-2 text-sm font-semibold text-text-muted/70">
              <li>
                <Link href="/" className="hover:text-primary-dark">
                  {placowkiLista.okruszki.start}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-primary-dark">
                {placowkiLista.okruszki.biezaca}
              </li>
            </ol>
          </nav>
          <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
            {placowkiLista.hero.tytul}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-7 text-text-muted">
            {placowkiLista.hero.podtytul}
          </p>
        </div>
      </section>

      {/* 2. Mapa poglądowa */}
      <section className="bg-bg-soft">
        <div className="container-content pb-12 md:pb-16">
          <div className="overflow-hidden rounded-hero bg-surface shadow-card">
            <div className="grid gap-8 p-6 md:grid-cols-[minmax(0,1fr)_2fr] md:items-center md:p-8">
              <div>
                <h2 className="font-heading text-2xl font-bold">
                  {placowkiLista.mapa.naglowek}
                </h2>
                <p className="mt-2 text-sm leading-6 text-text-muted">
                  {placowkiLista.mapa.opis}
                </p>
                <ul className="mt-6 space-y-3">
                  {placowki.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={`/placowki/${p.slug}`}
                        className="flex items-start gap-2.5 text-sm font-semibold transition-colors hover:text-primary-dark"
                      >
                        <IconLocation className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        {p.miasto}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <MapaPlacowek
                placowki={placowki}
                className="aspect-[16/10] w-full rounded-card md:aspect-[16/9]"
              />
            </div>
          </div>
        </div>
        <WaveDivider fill="var(--color-surface)" />
      </section>

      {/* 3. Karty placówek */}
      <section className="bg-surface">
        <div className="container-content py-16 md:py-20">
          <h2 className="sr-only">{ui.sekcje.listaPlacowek}</h2>
          <div className="flex flex-col gap-8">
            {placowki.map((p) => (
              <PlacowkaCard key={p.slug} placowka={p} wariant="duza" />
            ))}
          </div>
        </div>
      </section>

      {/* 4. CTA końcowe */}
      <CtaBar />
      {/* Baner zgody tylko tam, gdzie są Mapy Google */}
      <ZgodaCookies />
    </>
  );
}
