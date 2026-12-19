import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBar from "@/components/CtaBar";
import WaveDivider from "@/components/WaveDivider";
import Zdjecie from "@/components/Zdjecie";
import MapaPlacowki from "@/components/MapaPlacowki";
import Telefon from "@/components/Telefon";
import StarIcon from "@/components/StarIcon";
import {
  IconArrowRight,
  IconBaby,
  IconClock,
  IconGraduationCap,
  IconGroups,
  IconLocation,
  IconPhone,
} from "@/components/icons";
import {
  etykietaTypu,
  etykietaTypuOpisowa,
  getPlacowka,
  jestPlaceholderem,
  placowkaStrona,
  placowki,
  seo,
  ui,
  ulicaZAdresu,
  zakresWieku,
  zdjeciaGalerii,
  type Placowka,
} from "@/data/tresci";
import { SITE_URL } from "@/lib/site";
import ZgodaCookies from "@/components/ZgodaCookies";

type Params = { params: Promise<{ slug: string }> };

/** 4 podstrony placówek prerenderowane na sztywno w czasie builda (SSG) */
export async function generateStaticParams() {
  return placowki.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const placowka = getPlacowka(slug);
  if (!placowka) return {};

  const typ = etykietaTypu(placowka.typ);
  const typOpisowy = etykietaTypuOpisowa(placowka.typ);

  return {
    // Sufiks „| Gwiazdeczka" dokłada szablon z app/layout.tsx.
    // Szablony tytułu/opisu (z tokenami {…}) żyją w Excelu → seo.placowka.
    title: seo.placowka.tytulSzablon
      .replace("{typ}", typ)
      .replace("{miasto}", placowka.miasto)
      .replace("{ulica}", ulicaZAdresu(placowka.adres)),
    description: seo.placowka.opisSzablon
      .replace("{typOpisowy}", typOpisowy)
      .replace("{adres}", placowka.adres)
      .replace("{godziny}", placowka.godzinyOtwarcia)
      .replace("{telefon}", placowka.telefon),
    alternates: { canonical: `/placowki/${placowka.slug}` },
  };
}

/**
 * „Pon–Pt: 6:30–17:00" → „Mo-Fr 06:30-17:00" (format schema.org).
 * Gdy godzin nie da się rozpoznać, pomijamy pole w JSON-LD zamiast zgadywać.
 */
function godzinyDoSchema(godziny: string): string | undefined {
  const czasy = godziny.match(/(\d{1,2})[:.](\d{2})/g);
  if (!czasy || czasy.length < 2 || !godziny.startsWith("Pon"))
    return undefined;
  const [od, doo] = czasy.map((c) => c.replace(".", ":").padStart(5, "0"));
  return `Mo-Fr ${od}-${doo}`;
}

function jsonLdPlacowki(placowka: Placowka) {
  const [ulica, reszta] = placowka.adres.split(",").map((c) => c.trim());
  const kod = reszta?.match(/\d{2}-\d{3}/)?.[0];
  const godziny = godzinyDoSchema(placowka.godzinyOtwarcia);

  return {
    "@context": "https://schema.org",
    "@type": "Preschool",
    name: `${etykietaTypu(placowka.typ)} Gwiazdeczka — ${placowka.miasto}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: ulica,
      addressLocality: placowka.miasto,
      ...(kod ? { postalCode: kod } : {}),
      addressCountry: "PL",
    },
    ...(placowka.geo
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: placowka.geo.lat,
            longitude: placowka.geo.lng,
          },
        }
      : {}),
    ...(jestPlaceholderem(placowka.telefon)
      ? {}
      : { telephone: placowka.telefon }),
    ...(godziny ? { openingHours: godziny } : {}),
    url: `${SITE_URL}/placowki/${placowka.slug}`,
    foundingDate: placowka.rokOtwarcia,
  };
}

function jsonLdOkruszkow(placowka: Placowka) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: placowkaStrona.okruszki.start,
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: placowkaStrona.okruszki.placowki,
        item: `${SITE_URL}/placowki`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: placowka.miasto,
        item: `${SITE_URL}/placowki/${placowka.slug}`,
      },
    ],
  };
}

export default async function StronaPlacowki({ params }: Params) {
  const { slug } = await params;
  const placowka = getPlacowka(slug);
  if (!placowka) notFound();

  const maPrzedszkole =
    placowka.typ === "przedszkole" || placowka.typ === "przedszkole-i-zlobek";
  const maZlobek =
    placowka.typ === "zlobek" || placowka.typ === "przedszkole-i-zlobek";

  const kartyOferty = [
    ...(maPrzedszkole
      ? [{ ...placowkaStrona.oferta.przedszkole, Ikona: IconGraduationCap }]
      : []),
    ...(maZlobek ? [{ ...placowkaStrona.oferta.zlobek, Ikona: IconBaby }] : []),
  ];

  // Kafle galerii to te same zdjęcia co na stronie /galeria — opisy są tam
  // unikalne dla każdej lokalizacji, co jest istotne dla SEO (alt).
  const zdjeciaTejPlacowki = zdjeciaGalerii.filter(
    (z) => z.placowka === placowka.slug,
  );

  const paskInfo = [
    {
      Ikona: IconBaby,
      etykieta: placowkaStrona.paskInfo.wiek,
      wartosc: zakresWieku(placowka.typ),
    },
    {
      Ikona: IconClock,
      etykieta: placowkaStrona.paskInfo.godziny,
      wartosc: placowka.godzinyOtwarcia,
    },
    {
      Ikona: IconGroups,
      etykieta: placowkaStrona.paskInfo.grupy,
      wartosc: placowka.liczbaGrup,
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdPlacowki(placowka)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdOkruszkow(placowka)),
        }}
      />

      {/* 1. Hero placówki */}
      <section className="bg-bg-soft">
        <div className="container-content py-10 md:py-14">
          <nav aria-label={ui.okruszkiAria} className="mb-4">
            <ol className="flex flex-wrap gap-2 text-sm font-semibold text-text-muted/70">
              <li>
                <Link href="/" className="hover:text-primary-dark">
                  {placowkaStrona.okruszki.start}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/placowki" className="hover:text-primary-dark">
                  {placowkaStrona.okruszki.placowki}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-primary-dark">{placowka.miasto}</li>
            </ol>
          </nav>

          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <h1 className="font-heading text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
              {placowka.nazwa} — {etykietaTypuOpisowa(placowka.typ)}
            </h1>
            <span className="w-fit shrink-0 rounded-full bg-accent px-4 py-1.5 text-xs font-semibold tracking-[0.05em] text-surface">
              {etykietaTypu(placowka.typ)}
            </span>
          </div>

          {/* Adres, telefon i godziny — widoczne bez scrollowania */}
          <div className="mt-6 flex flex-col gap-3 text-text-muted sm:flex-row sm:flex-wrap sm:gap-x-8">
            <p className="flex items-start gap-2.5">
              <IconLocation className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <span>{placowka.adres}</span>
            </p>
            <p className="flex items-start gap-2.5">
              <IconPhone className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <Telefon numer={placowka.telefon} className="font-bold" />
            </p>
            <p className="flex items-start gap-2.5">
              <IconClock className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <span>{placowka.godzinyOtwarcia}</span>
            </p>
          </div>

          {/* Zapisy: dokumenty do wypełnienia w domu */}
          <Link
            href="/pliki"
            className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary-dark transition-all hover:gap-3"
          >
            {placowkaStrona.linkPlikow}
            <IconArrowRight className="h-4 w-4" />
          </Link>

          <Zdjecie
            src={placowka.zdjecia.budynek}
            opis={`Budynek placówki ${placowka.miasto}`}
            priorytet
            sizes="100vw"
            className="mt-8 aspect-[16/9] w-full rounded-hero shadow-card-hover md:aspect-[21/9]"
          />
        </div>
      </section>

      {/* 2. Pasek szybkich informacji */}
      <section aria-label={ui.najwazniejszeInfo} className="bg-bg-soft">
        <div className="container-content pb-12 md:pb-16">
          <div className="grid grid-cols-1 gap-6 rounded-card bg-surface p-6 shadow-card sm:grid-cols-2 lg:grid-cols-4 md:p-8">
            {paskInfo.map(({ Ikona, etykieta, wartosc }) => (
              <div key={etykieta} className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-input bg-accent/15 text-accent">
                  <Ikona className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-semibold tracking-[0.05em] text-text-muted">
                    {etykieta}
                  </p>
                  <p className="font-heading text-lg font-bold">{wartosc}</p>
                </div>
              </div>
            ))}
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-input bg-primary/20 text-primary-dark">
                <IconPhone className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-semibold tracking-[0.05em] text-text-muted">
                  {placowkaStrona.paskInfo.telefon}
                </p>
                <Telefon
                  numer={placowka.telefon}
                  className="font-heading text-lg font-bold text-primary-dark"
                />
              </div>
            </div>
          </div>
        </div>
        <WaveDivider fill="var(--color-surface)" />
      </section>

      {/* 3. O placówce — tekst unikalny dla tej lokalizacji */}
      <section className="bg-surface">
        <div className="container-content grid gap-12 py-16 md:grid-cols-2 md:items-center md:py-20">
          <div>
            <h2 className="font-heading text-3xl font-bold">
              {placowkaStrona.oPlacowce.naglowek}
            </h2>
            <div className="mt-6 space-y-4 leading-7 text-text-muted">
              {placowka.opis.map((akapit) => (
                <p key={akapit}>{akapit}</p>
              ))}
            </div>
            <ul className="mt-8 flex flex-wrap gap-3">
              {placowka.wyroznikiLokalne.map((wyroznik) => (
                <li
                  key={wyroznik}
                  className="flex items-center gap-2 rounded-full bg-bg-soft px-4 py-2 text-sm font-bold text-primary-dark"
                >
                  <StarIcon className="h-4 w-4 text-primary" />
                  {wyroznik}
                </li>
              ))}
            </ul>
          </div>
          <Zdjecie
            src={placowka.zdjecia.wnetrze}
            opis={`${placowkaStrona.oPlacowce.opisZdjecia} — ${placowka.miasto}`}
            className="aspect-square w-full rounded-hero shadow-card-hover"
          />
        </div>
        <WaveDivider fill="var(--color-bg-soft)" />
      </section>

      {/* 4. Galeria placówki */}
      <section className="bg-bg-soft">
        <div className="container-content py-16 md:py-20">
          <h2 className="font-heading text-3xl font-bold md:text-4xl">
            {placowkaStrona.galeria.naglowek}
          </h2>
          <p className="mt-3 text-lg text-text-muted">
            {placowkaStrona.galeria.podtytul}
          </p>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
            {zdjeciaTejPlacowki.map((zdjecie, i) => (
              <Zdjecie
                key={zdjecie.opis}
                src={zdjecie.src}
                opis={zdjecie.opis}
                sizes="(min-width: 768px) 33vw, 50vw"
                className={`aspect-square w-full rounded-card ${
                  i === 0 ? "md:col-span-2 md:row-span-2 md:aspect-auto" : ""
                }`}
              />
            ))}
          </div>
        </div>
        {/* Bez kart oferty (typ placówki niepotwierdzony) następna sekcja jest jasna */}
        <WaveDivider
          fill={
            kartyOferty.length > 0
              ? "var(--color-surface)"
              : "var(--color-bg-soft)"
          }
        />
      </section>

      {/* 5. Oferta w tej placówce */}
      {kartyOferty.length > 0 && (
        <section className="bg-surface">
          <div className="container-content py-16 md:py-20">
            <h2 className="text-center font-heading text-3xl font-bold md:text-4xl">
              {placowkaStrona.oferta.naglowek}
            </h2>
            <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
              {kartyOferty.map(({ tytul, opis, href, Ikona }) => (
                <div
                  key={tytul}
                  className="flex flex-col rounded-card bg-bg-soft p-8 shadow-card transition-shadow hover:shadow-card-hover"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-input bg-accent/15 text-accent">
                    <Ikona className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 font-heading text-xl font-bold">
                    {tytul}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-text-muted">
                    {opis}
                  </p>
                  <Link
                    href={href}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary-dark transition-all hover:gap-3"
                  >
                    {placowkaStrona.oferta.link}
                    <span className="sr-only"> — {tytul}</span>
                    <IconArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
          <WaveDivider fill="var(--color-bg-soft)" />
        </section>
      )}

      {/* 7. Mapa i dojazd (sekcja 6 „Kadra" — pominięta do czasu zgód, wg speca) */}
      <section className="bg-bg-soft">
        <div className="container-content grid gap-12 py-16 md:grid-cols-2 md:items-center md:py-20">
          <div>
            <h2 className="font-heading text-3xl font-bold">
              {placowkaStrona.dojazd.naglowek}
            </h2>
            <p className="mt-6 flex items-start gap-2.5 font-bold">
              <IconLocation className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <span>{placowka.adres}</span>
            </p>
            <p className="mt-6 border-l-4 border-primary/40 pl-4 leading-7 text-text-muted">
              {placowka.dojazd}
            </p>
          </div>
          <MapaPlacowki
            placowka={placowka}
            className="aspect-[4/3] w-full rounded-hero shadow-card"
          />
        </div>
      </section>

      {/* 8. CTA końcowe — z telefonem TEJ placówki */}
      <CtaBar telefon={placowka.telefon} />
      {/* Baner zgody tylko tam, gdzie są Mapy Google */}
      <ZgodaCookies />
    </>
  );
}
