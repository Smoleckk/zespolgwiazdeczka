import Link from "next/link";
import StarIcon from "@/components/StarIcon";
import Telefon from "@/components/Telefon";
import { IconArrowRight, IconFacebook, IconInstagram } from "@/components/icons";
import { UstawieniaCookies } from "@/components/ZgodaCookies";
import {
  emailGlowny,
  jestPlaceholderem,
  kontakt,
  placowki,
  stopka,
  telefonGlowny,
  ui,
} from "@/data/tresci";
import { grupyDokumentow } from "@/lib/pliki";
import { adresFacebooka, adresInstagrama } from "@/lib/social";

/** Standardy ochrony małoletnich — link pojawia się, gdy plik jest w public/pliki/. */
const standardy = grupyDokumentow
  .flatMap((g) => g.dokumenty)
  .find((d) => d.id === "standardy-ochrony-maloletnich");

const linkiDolne = [
  { href: "/faq", label: ui.linki.faq },
  { href: "/pliki", label: ui.linki.pliki },
  { href: "/polityka-prywatnosci", label: ui.linki.politykaPrywatnosci },
];

const naglowek = "font-heading text-base font-bold text-text";
const link = "transition-colors hover:text-primary-dark";
/** Kropka przed każdym linkiem poza pierwszym. */
const separator = "[&+li]:before:mr-2 [&+li]:before:content-['·']";
const ikonaSocial =
  "flex h-9 w-9 items-center justify-center rounded-full bg-secondary/80 text-surface transition-colors hover:bg-primary-dark";

export default function Footer() {
  return (
    <footer className="bg-bg-sand/70 text-sm text-text-muted">
      <div className="container-content pb-6 pt-12 md:pt-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Marka */}
          <div className="lg:col-span-3">
            <p className="flex items-center gap-2 font-heading text-xl font-extrabold tracking-tight text-secondary">
              <StarIcon className="h-6 w-6 text-primary" />
              {ui.marka}
            </p>
            <p className="mt-4 max-w-xs leading-6">{stopka.opis}</p>
          </div>

          {/* Placówki */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-6 sm:col-span-2 lg:col-span-6">
            {placowki.map((p) => (
              <div key={p.slug}>
                <p className={naglowek}>{p.miasto}</p>
                <p className="mt-2 leading-6">{p.adres}</p>
                <Link
                  href={`/placowki/${p.slug}`}
                  className={`mt-1.5 inline-flex items-center gap-1.5 ${link}`}
                >
                  {kontakt.karty.linkPlacowki}
                  <IconArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>

          {/* Kontakt */}
          <div className="lg:col-span-3">
            <p className={naglowek}>{ui.linki.kontakt}</p>
            <p className="mt-2 leading-6">
              <Telefon numer={telefonGlowny} />
            </p>
            <p className="leading-6">
              {jestPlaceholderem(emailGlowny) ? (
                emailGlowny
              ) : (
                <a href={`mailto:${emailGlowny}`} className={link}>
                  {emailGlowny}
                </a>
              )}
            </p>
            {(adresFacebooka || adresInstagrama) && (
              <div className="mt-4 flex gap-2.5">
                {adresFacebooka && (
                  <a href={adresFacebooka} target="_blank" rel="noopener noreferrer" aria-label={ui.social.facebookAria} className={ikonaSocial}>
                    <IconFacebook className="h-4 w-4" />
                  </a>
                )}
                {adresInstagrama && (
                  <a href={adresInstagrama} target="_blank" rel="noopener noreferrer" aria-label={ui.social.instagramAria} className={ikonaSocial}>
                    <IconInstagram className="h-4 w-4" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-outline/30 pt-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {ui.marka}. {ui.stopka.prawa}
          </p>
          <ul className="flex flex-wrap gap-x-2 gap-y-1">
            {linkiDolne.map((l) => (
              <li key={l.href} className={separator}>
                <Link href={l.href} className={link}>
                  {l.label}
                </Link>
              </li>
            ))}
            {standardy && (
              <li className={separator}>
                <a href={standardy.sciezka} className={link}>
                  {ui.stopka.standardy}
                </a>
              </li>
            )}
            <li className={separator}>
              <UstawieniaCookies className={link} />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
