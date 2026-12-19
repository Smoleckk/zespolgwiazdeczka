import type { Metadata } from "next";
import Link from "next/link";
import CtaBar from "@/components/CtaBar";
import KontaktKarta from "@/components/KontaktKarta";
import MapaPlacowki from "@/components/MapaPlacowki";
import WaveDivider from "@/components/WaveDivider";
import {
  IconArrowRight,
  IconClock,
  IconFacebook,
  IconInstagram,
  IconLocation,
  IconMail,
  IconPhone,
} from "@/components/icons";
import {
  jestPlaceholderem,
  kontakt,
  placowki,
  seo,
  slugPlacowkiGlownej,
  ui,
  DO_UZUPELNIENIA,
} from "@/data/tresci";
import { SITE_URL } from "@/lib/site";
import ZgodaCookies from "@/components/ZgodaCookies";

export const metadata: Metadata = {
  title: seo.kontakt.tytul,
  description: seo.kontakt.opis,
};

const jsonLdBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: kontakt.okruszki.start, item: SITE_URL },
    { "@type": "ListItem", position: 2, name: kontakt.okruszki.biezaca, item: `${SITE_URL}/kontakt` },
  ],
};

const ikonySocial = {
  facebook: IconFacebook,
  instagram: IconInstagram,
} as const;

export default function Kontakt() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />

      {/* Hero */}
      <section className="bg-bg-soft">
        <div className="container-content py-12 md:py-16">
          <nav aria-label={ui.okruszkiAria} className="mb-4">
            <ol className="flex gap-2 text-sm font-semibold text-text-muted/70">
              <li>
                <Link href="/" className="hover:text-primary-dark">
                  {kontakt.okruszki.start}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-primary-dark">{kontakt.okruszki.biezaca}</li>
            </ol>
          </nav>
          <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
            {kontakt.hero.tytul}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-7 text-text-muted">
            {kontakt.hero.podtytul}
          </p>
        </div>
        <WaveDivider fill="var(--color-surface)" />
      </section>

      {/* 1. Karty kontaktowe placówek */}
      <section className="bg-surface">
        <div className="container-content py-14 md:py-20">
          <h2 className="sr-only">{kontakt.karty.naglowek}</h2>
          <div className="grid gap-6 md:grid-cols-2 md:gap-8">
            {placowki.map((p) => (
              <article
                key={p.slug}
                className="flex flex-col rounded-hero bg-surface p-6 shadow-card md:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h3 className="font-heading text-2xl font-bold">{p.miasto}</h3>
                  {p.slug === slugPlacowkiGlownej && (
                    <span className="rounded-full bg-accent px-4 py-1.5 text-xs font-bold uppercase tracking-[0.05em] text-surface">
                      {kontakt.karty.odznakaGlowna}
                    </span>
                  )}
                </div>

                <dl className="mt-5 space-y-3 text-sm text-text-muted">
                  <div className="flex items-start gap-3">
                    <dt className="mt-0.5 shrink-0 text-primary">
                      <IconLocation />
                      <span className="sr-only">{ui.kartaKontakt.adres}</span>
                    </dt>
                    <dd>{p.adres}</dd>
                  </div>
                  <div className="flex items-start gap-3">
                    <dt className="mt-0.5 shrink-0 text-primary">
                      <IconMail />
                      <span className="sr-only">{ui.kartaKontakt.email}</span>
                    </dt>
                    <dd>
                      {jestPlaceholderem(p.email) ? (
                        p.email
                      ) : (
                        <a
                          href={`mailto:${p.email}`}
                          className="transition-colors hover:text-primary-dark"
                        >
                          {p.email}
                          <span className="sr-only"> — {p.miasto}</span>
                        </a>
                      )}
                    </dd>
                  </div>
                  <div className="flex items-start gap-3">
                    <dt className="mt-0.5 shrink-0 text-primary">
                      <IconClock className="h-5 w-5" />
                      <span className="sr-only">{ui.kartaKontakt.godziny}</span>
                    </dt>
                    <dd>{p.godzinyOtwarcia}</dd>
                  </div>
                </dl>

                <MapaPlacowki
                  placowka={p}
                  className="mt-6 aspect-[16/7] w-full overflow-hidden rounded-card"
                />

                {jestPlaceholderem(p.telefon) ? (
                  <span className="mt-6 inline-flex items-center justify-center gap-2.5 rounded-card bg-bg-soft py-3.5 text-sm font-bold text-text-muted">
                    <IconPhone />
                    {p.telefon}
                  </span>
                ) : (
                  <a
                    href={`tel:${p.telefon.replace(/\s/g, "")}`}
                    className="mt-6 inline-flex items-center justify-center gap-2.5 rounded-card bg-primary py-3.5 text-sm font-bold text-secondary transition-colors hover:bg-primary-dark hover:text-surface"
                  >
                    <IconPhone />
                    {p.telefon}
                    <span className="sr-only"> — {p.miasto}</span>
                  </a>
                )}

                <Link
                  href={`/placowki/${p.slug}`}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary-dark transition-all hover:gap-3"
                >
                  {kontakt.karty.linkPlacowki}
                  <span className="sr-only"> — {p.miasto}</span>
                  <IconArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
        <WaveDivider fill="var(--color-bg-soft)" />
      </section>

      {/* 2. Telefon / e-mail / FB + dane organizacyjne + social media */}
      <section className="bg-bg-soft">
        <div className="container-content grid gap-10 py-14 md:py-20 lg:grid-cols-2 lg:gap-14">
          <KontaktKarta className="self-start" />

          <div className="space-y-12">
            {/* Dane firmy */}
            <div>
              <h2 className="font-heading text-2xl font-bold md:text-3xl">
                {kontakt.daneFirmy.naglowek}
              </h2>
              <div className="mt-6 rounded-card border-l-4 border-primary bg-surface p-6 shadow-card">
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-text-muted">
                  {kontakt.daneFirmy.etykietaNazwa}
                </p>
                <p className="mt-1 font-heading text-xl font-bold">
                  {kontakt.daneFirmy.nazwa}
                </p>
              </div>
              <dl className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.08em] text-text-muted">
                    {kontakt.daneFirmy.etykietaNip}
                  </dt>
                  <dd className="mt-1 font-semibold">{kontakt.daneFirmy.nip}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.08em] text-text-muted">
                    {kontakt.daneFirmy.etykietaAdres}
                  </dt>
                  <dd className="mt-1 font-semibold">
                    {kontakt.daneFirmy.adresSiedziby.map((linia) => (
                      <span key={linia} className="block">
                        {linia}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Social media */}
            <div>
              <h2 className="font-heading text-2xl font-bold md:text-3xl">
                {kontakt.social.naglowek}
              </h2>
              <p className="mt-3 text-text-muted">{kontakt.social.opis}</p>
              <ul className="mt-6 space-y-3">
                {kontakt.social.profile.map((profil) => {
                  const Ikona = ikonySocial[profil.klucz as keyof typeof ikonySocial];
                  return (
                    <li key={profil.klucz}>
                      {profil.url ? (
                        <a
                          href={profil.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-3 font-semibold text-secondary transition-colors hover:text-primary-dark"
                        >
                          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-surface transition-colors group-hover:bg-primary-dark">
                            <Ikona className="h-5 w-5" />
                          </span>
                          {profil.nazwa}
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-3 text-sm font-semibold text-text-muted">
                          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-bg-soft text-text-muted">
                            <Ikona className="h-5 w-5" />
                          </span>
                          {profil.nazwa} — adres profilu {DO_UZUPELNIENIA}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Sekcja pomocnicza: dokumenty do pobrania */}
            <div className="rounded-card border border-accent/20 bg-surface p-6 shadow-card">
              <h2 className="font-heading text-xl font-bold">
                {kontakt.pliki.naglowek}
              </h2>
              <p className="mt-3 text-sm leading-6 text-text-muted">
                {kontakt.pliki.opis}
              </p>
              <Link
                href="/pliki"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary-dark transition-all hover:gap-3"
              >
                {kontakt.pliki.link}
                <IconArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
        <WaveDivider fill="var(--color-secondary)" />
      </section>

      <CtaBar />
      {/* Baner zgody tylko tam, gdzie są Mapy Google */}
      <ZgodaCookies />
    </>
  );
}
