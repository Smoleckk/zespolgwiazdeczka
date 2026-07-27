import type { Metadata } from "next";
import Link from "next/link";
import WaveDivider from "@/components/WaveDivider";
import { politykaPrywatnosci, seo, ui } from "@/data/tresci";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: seo.politykaPrywatnosci.tytul,
  description: seo.politykaPrywatnosci.opis,
  alternates: { canonical: `${SITE_URL}/polityka-prywatnosci` },
};

export default function PolitykaPrywatnosci() {
  return (
    <>
      {/* Hero */}
      <section className="bg-bg-soft">
        <div className="container-content py-12 md:py-16">
          <nav aria-label={ui.okruszkiAria} className="mb-4">
            <ol className="flex gap-2 text-sm font-semibold text-text-muted/70">
              <li>
                <Link href="/" className="hover:text-primary-dark">
                  {politykaPrywatnosci.okruszki.start}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-primary-dark">
                {politykaPrywatnosci.okruszki.biezaca}
              </li>
            </ol>
          </nav>
          <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
            {politykaPrywatnosci.hero.tytul}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-7 text-text-muted">
            {politykaPrywatnosci.hero.podtytul}
          </p>
        </div>
        <WaveDivider fill="var(--color-surface)" />
      </section>

      {/* Treść dokumentu */}
      <section className="bg-surface">
        <div className="container-content py-14 md:py-20">
          <p className="mb-10 rounded-card border-l-4 border-primary bg-bg-soft p-5 text-sm font-semibold text-text-muted">
            {politykaPrywatnosci.ostrzezenie}
          </p>

          <div className="max-w-3xl space-y-10">
            {politykaPrywatnosci.sekcje.map((sekcja) => (
              <article key={sekcja.naglowek}>
                <h2 className="font-heading text-2xl font-bold md:text-3xl">
                  {sekcja.naglowek}
                </h2>
                <div className="mt-4 space-y-4 leading-7 text-text-muted">
                  {sekcja.akapity.map((akapit) => (
                    <p key={akapit}>{akapit}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
