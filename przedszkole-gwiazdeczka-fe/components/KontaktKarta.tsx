import { IconFacebook, IconMail, IconPhone } from "@/components/icons";
import { emailGlowny, jestPlaceholderem, telefonGlowny, ui } from "@/data/tresci";
import { adresFacebooka } from "@/lib/social";

const przycisk =
  "flex items-center gap-3 rounded-card px-5 py-4 font-bold transition-colors";

/**
 * Zamiast formularza: telefon, e-mail i Facebook. Formularz (`Formularz.tsx`)
 * zostaje w kodzie — można go przywrócić, gdy będzie skonfigurowana wysyłka maili.
 */
export default function KontaktKarta({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-hero bg-surface p-8 shadow-card md:p-10 ${className}`}>
      <h2 className="font-heading text-2xl font-bold md:text-3xl">{ui.kontaktKarta.naglowek}</h2>
      <p className="mt-3 leading-7 text-text-muted">{ui.kontaktKarta.opis}</p>

      <div className="mt-8 space-y-3">
        {jestPlaceholderem(telefonGlowny) ? (
          <p className={`${przycisk} bg-primary/40 text-secondary`}>
            <IconPhone className="h-5 w-5" /> {ui.przyciski.zadzwon}: {telefonGlowny}
          </p>
        ) : (
          <a
            href={`tel:${telefonGlowny.replace(/\s/g, "")}`}
            className={`${przycisk} bg-primary text-secondary hover:bg-primary-dark hover:text-surface`}
          >
            <IconPhone className="h-5 w-5" /> {ui.przyciski.zadzwon}: {telefonGlowny}
          </a>
        )}

        {jestPlaceholderem(emailGlowny) ? (
          <p className={`${przycisk} border-2 border-secondary/20 text-text-muted`}>
            <IconMail className="h-5 w-5" /> {ui.przyciski.napiszEmail}: {emailGlowny}
          </p>
        ) : (
          <a
            href={`mailto:${emailGlowny}`}
            className={`${przycisk} border-2 border-secondary/20 text-secondary hover:border-secondary`}
          >
            <IconMail className="h-5 w-5" /> {ui.przyciski.napiszEmail}: {emailGlowny}
          </a>
        )}

        {adresFacebooka && (
          <a
            href={adresFacebooka}
            target="_blank"
            rel="noopener noreferrer"
            className={`${przycisk} border-2 border-secondary/20 text-secondary hover:border-secondary`}
          >
            <IconFacebook className="h-5 w-5" /> {ui.przyciski.facebook}
          </a>
        )}
      </div>
    </div>
  );
}
