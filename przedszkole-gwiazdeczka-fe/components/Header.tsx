import Link from "next/link";
import StarIcon from "@/components/StarIcon";
import MobileMenu from "@/components/MobileMenu";
import { linkiOferta, linkiPlacowki, linkiProste } from "@/components/nav";
import { ui } from "@/data/tresci";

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
  "text-sm font-semibold tracking-[0.05em] text-text-muted transition-colors hover:text-primary-dark";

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
          className="hidden items-center gap-7 lg:flex"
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
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/rekrutacja"
            className="hidden rounded-card bg-primary px-6 py-2.5 text-sm font-bold tracking-[0.05em] text-secondary shadow-card transition-colors hover:bg-primary-dark hover:text-surface sm:inline-flex"
          >
            Zapisz dziecko
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
