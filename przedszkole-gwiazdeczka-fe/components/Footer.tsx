import Link from "next/link";
import StarIcon from "@/components/StarIcon";
import Telefon from "@/components/Telefon";
import {
  placowki,
  emailGlowny,
  jestPlaceholderem,
  stopka,
  ui,
} from "@/data/tresci";

const linkiSkroty = [
  { href: "/o-nas", label: ui.linki.oNas },
  { href: "/oferta/przedszkole", label: ui.linki.ofertaPrzedszkola },
  { href: "/oferta/zlobek", label: ui.linki.ofertaZlobka },
  { href: "/rekrutacja", label: ui.linki.rekrutacja },
  { href: "/galeria", label: ui.linki.galeria },
  { href: "/kontakt", label: ui.linki.kontakt },
  { href: "/polityka-prywatnosci", label: ui.linki.politykaPrywatnosci },
];

export default function Footer() {
  return (
    <footer className="border-t border-outline/40 bg-bg-sand text-text">
      <div className="container-content pb-8 pt-16 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Marka */}
          <div className="lg:col-span-4">
            <p className="flex items-center gap-2 font-heading text-2xl font-extrabold tracking-tight">
              <StarIcon className="h-7 w-7 text-primary" />
              {ui.marka}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-6 text-text-muted">
              {stopka.opis}
            </p>
            <p className="mt-4 text-sm text-text-muted">
              {ui.stopka.emailLabel}{" "}
              {jestPlaceholderem(emailGlowny) ? (
                <span>{emailGlowny}</span>
              ) : (
                <a
                  href={`mailto:${emailGlowny}`}
                  className="transition-colors hover:text-primary-dark"
                >
                  {emailGlowny}
                </a>
              )}
            </p>
            {/* Social media: [DO UZUPEŁNIENIA — czy placówka ma Facebooka?] */}
          </div>

          {/* 4 placówki */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-6">
            {placowki.map((p) => (
              <div key={p.slug} className="text-sm">
                <Link
                  href={`/placowki/${p.slug}`}
                  className="font-heading text-base font-bold transition-colors hover:text-primary-dark"
                >
                  {p.miasto}
                </Link>
                <p className="mt-2 text-text-muted">{p.adres}</p>
                <p className="mt-1 text-text-muted">
                  <Telefon numer={p.telefon} />
                </p>
              </div>
            ))}
          </div>

          {/* Szybkie linki */}
          <div className="lg:col-span-2">
            <p className="font-heading text-base font-bold">{ui.stopka.naSkroty}</p>
            <ul className="mt-3 space-y-2 text-sm">
              {linkiSkroty.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-text-muted transition-colors hover:text-primary-dark"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-outline/40 pt-6 text-sm text-text-muted">
          <p>
            © {new Date().getFullYear()} {ui.marka}. {ui.stopka.prawa}
          </p>
        </div>
      </div>
    </footer>
  );
}
