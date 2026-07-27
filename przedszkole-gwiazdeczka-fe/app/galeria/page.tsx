import type { Metadata } from "next";
import Link from "next/link";
import CtaBar from "@/components/CtaBar";
import GaleriaSiatka, { type ZakladkaGalerii } from "@/components/GaleriaSiatka";
import WaveDivider from "@/components/WaveDivider";
import { galeria, placowki, seo, ui, zdjeciaGalerii } from "@/data/tresci";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  // Sufiks „| Gwiazdeczka" dokłada szablon z app/layout.tsx
  title: seo.galeria.tytul,
  description: seo.galeria.opis,
  alternates: { canonical: "/galeria" },
};

const jsonLdOkruszkow = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: galeria.okruszki.start,
      item: SITE_URL,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: galeria.okruszki.biezaca,
      item: `${SITE_URL}/galeria`,
    },
  ],
};

/** Wszystkie + jedna zakładka na placówkę (kolejność jak w `placowki`) */
const zakladki: ZakladkaGalerii[] = [
  { slug: "wszystkie", etykieta: galeria.filtry.wszystkie },
  ...placowki.map((p) => ({ slug: p.slug, etykieta: p.miasto })),
];

export default function StronaGalerii() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOkruszkow) }}
      />

      {/* 1. Hero + okruszki */}
      <section className="bg-bg-soft">
        <div className="container-content py-12 md:py-16">
          <nav aria-label={ui.okruszkiAria} className="mb-4">
            <ol className="flex gap-2 text-sm font-semibold text-text-muted/70">
              <li>
                <Link href="/" className="hover:text-primary-dark">
                  {galeria.okruszki.start}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-primary-dark">{galeria.okruszki.biezaca}</li>
            </ol>
          </nav>
          <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
            {galeria.hero.tytul}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-7 text-text-muted">
            {galeria.hero.podtytul}
          </p>
        </div>
        <WaveDivider fill="var(--color-surface)" />
      </section>

      {/* 2. Filtry per placówka + 3. siatka zdjęć z lightboxem */}
      <section className="bg-surface">
        <div className="container-content py-12 md:py-16">
          <h2 className="sr-only">{ui.sekcje.galeriaZdjecia}</h2>
          <GaleriaSiatka zdjecia={zdjeciaGalerii} zakladki={zakladki} />
        </div>
      </section>

      {/* 4. CTA końcowe */}
      <CtaBar />
    </>
  );
}
