import Link from "next/link";
import StarIcon from "@/components/StarIcon";
import MobileMenu from "@/components/MobileMenu";
import { IconFacebook, IconPhone } from "@/components/icons";
import { adresFacebooka } from "@/lib/social";
import {
  linkiDlaRodzicow,
  linkiOferta,
  linkiPlacowki,
  linkiProste,
} from "@/components/nav";
import { jestPlaceholderem, telefonGlowny, ui } from "@/data/tresci";

function ChevronDown({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

const navLinkClass =
  "whitespace-nowrap text-sm font-semibold tracking-[0.05em] text-text-muted transition-colors hover:text-primary-dark";

function Dropdown({
  label,
  href,
  items,
}: {
  label: string;
  href?: string;
  items: { href: string; label: string }[];
}) {
  const trigger = (
    <span className="inline-flex items-center gap-1">
      {label}
      <ChevronDown className="h-4 w-4" />
    </span>
  );

  return (
    <div className="group relative">
      {href ? (
        <Link href={href} className={navLinkClass}>
          {trigger}
        </Link>
      ) : (
        <button type="button" className={`${navLinkClass} cursor-default`}>
          {trigger}
        </button>
      )}
      <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-3 opacity-0 transition-all duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
        <ul className="min-w-52 rounded-card bg-surface p-2 shadow-card-hover">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block rounded-input px-4 py-2.5 text-sm font-semibold text-text-muted transition-colors hover:bg-bg-soft hover:text-primary-dark"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-bg-soft/90 backdrop-blur-md">
      <div className="container-content flex h-20 items-center justify-between gap-4">
        {/* Logo tekstowe z gwiazdką — do podmiany, gdy dostaniemy plik logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 font-heading text-2xl font-extrabold tracking-tight text-secondary"
        >
          <StarIcon className="h-7 w-7 text-primary" />
          {ui.marka}
        </Link>

        <nav
          aria-label={ui.nawigacja.ariaGlowna}
          className="hidden items-center gap-4 lg:flex xl:gap-6"
        >
          {linkiProste.przed.map((link) => (
            <Link key={link.href} href={link.href} className={navLinkClass}>
              {link.label}
            </Link>
          ))}
          <Dropdown label={ui.nawigacja.grupaOferta} items={linkiOferta} />
          <Dropdown label={ui.nawigacja.grupaPlacowki} href="/placowki" items={linkiPlacowki} />
          {linkiProste.po.map((link) => (
            <Link key={link.href} href={link.href} className={navLinkClass}>
              {link.label}
            </Link>
          ))}
          <Dropdown
            label={ui.nawigacja.grupaDlaRodzicow}
            items={linkiDlaRodzicow}
          />
          {linkiProste.koniec.map((link) => (
            <Link key={link.href} href={link.href} className={navLinkClass}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 xl:gap-3">
          {/* Telefon: sama słuchawka, numer w etykiecie dla czytników ekranu */}
          {!jestPlaceholderem(telefonGlowny) && (
            <a
              href={`tel:${telefonGlowny.replace(/\s/g, "")}`}
              aria-label={`${ui.przyciski.zadzwon}: ${telefonGlowny}`}
              className="flex h-10 items-center gap-2 rounded-full px-2 text-sm font-bold text-secondary transition-colors hover:text-primary-dark"
            >
              <IconPhone className="h-5 w-5" />
            </a>
          )}
          {adresFacebooka && (
            <a
              href={adresFacebooka}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={ui.social.facebookAria}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-surface transition-colors hover:bg-primary-dark"
            >
              <IconFacebook className="h-4 w-4" />
            </a>
          )}
          <Link
            href="/rekrutacja"
            className="hidden whitespace-nowrap rounded-card bg-primary px-5 py-2.5 text-sm font-bold tracking-[0.05em] text-secondary shadow-card transition-colors hover:bg-primary-dark hover:text-surface sm:inline-flex"
          >
            {ui.przyciski.zapiszDziecko}
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
