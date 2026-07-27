"use client";

import { useActionState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import { wyslijFormularz } from "@/app/actions/formularz";
import { IconBadgeCheck } from "@/components/icons";
import {
  POLE_CZAS,
  POLE_HONEYPOT,
  stanPoczatkowy,
  type WariantFormularza,
} from "@/lib/formularz";
import { formularzKomunikaty, kontakt, placowki, rekrutacja, ui } from "@/data/tresci";

const inputClass =
  "w-full rounded-input border-2 border-accent/25 bg-surface px-4 py-3 text-text transition-colors focus:border-secondary focus:outline-none";
const inputBladClass = "border-red-500 focus:border-red-600";
const labelClass = "text-sm font-bold tracking-[0.02em] text-text-muted";

export type { WariantFormularza };

/** Błędy pól z Server Action — przekazywane w dół do obu zestawów pól. */
type BledyPol = Record<string, string>;

/** Komunikat błędu pod polem + `aria-describedby` spinające je z inputem. */
function BladPola({ id, tresc }: { id: string; tresc?: string }) {
  if (!tresc) return null;
  return (
    <p id={id} className="text-sm font-semibold text-red-600">
      {tresc}
    </p>
  );
}

/**
 * Formularz zgłoszeniowy (rekrutacja) i kontaktowy — jeden komponent, dwa
 * zestawy pól. Wysyłka idzie Server Action `wyslijFormularz` (Resend);
 * walidacja i antyspam są po stronie serwera, atrybuty HTML tylko dla wygody.
 */
export default function Formularz({
  wariant = "rekrutacja",
}: {
  wariant?: WariantFormularza;
}) {
  const tresc = wariant === "kontakt" ? kontakt.formularz : rekrutacja.formularz;
  // Wariant wiążemy po stronie serwera — nie da się go podmienić polem formularza.
  const akcja = useMemo(() => wyslijFormularz.bind(null, wariant), [wariant]);
  const [stan, formAction, wysylanie] = useActionState(akcja, stanPoczatkowy);

  // Znacznik czasu otwarcia formularza — Server Action odrzuca zbyt szybkie
  // wysyłki. Stemplujemy pole dopiero po zamontowaniu: strony są statyczne
  // (SSG), więc wartość policzona w renderze zapiekłaby się w HTML-u z buildu.
  const czasRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (czasRef.current) czasRef.current.value = String(Date.now());
  }, []);

  const bledy: BledyPol = stan.bledyPol ?? {};

  if (stan.status === "sukces") {
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-4 rounded-hero bg-surface p-8 text-center shadow-card md:p-10"
      >
        <IconBadgeCheck className="h-12 w-12 text-accent" />
        <p className="text-lg font-bold text-secondary">{tresc.komunikatSukcesu}</p>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      className="space-y-6 rounded-hero bg-surface p-6 shadow-card md:p-10"
    >
      <h2 className="font-heading text-2xl font-bold md:text-3xl">{tresc.naglowek}</h2>

      {/* Antyspam: pułapka dla botów. Ukryta wizualnie i przed czytnikami ekranu. */}
      <div aria-hidden="true" className="absolute h-px w-px overflow-hidden opacity-0">
        <label htmlFor="strona-www">{ui.formularz.honeypot}</label>
        <input
          id="strona-www"
          name={POLE_HONEYPOT}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>
      <input ref={czasRef} type="hidden" name={POLE_CZAS} defaultValue="0" />

      {wariant === "kontakt" ? (
        <PolaKontakt bledy={bledy} />
      ) : (
        <PolaRekrutacja bledy={bledy} />
      )}

      <div className="space-y-2">
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            name="zgodaRodo"
            required
            aria-describedby={bledy.zgodaRodo ? "blad-zgoda" : undefined}
            className="mt-1 h-5 w-5 shrink-0 accent-primary"
          />
          <span className="text-sm leading-relaxed text-text-muted">
            {tresc.zgodaRodo}{" "}
            <Link
              href="/polityka-prywatnosci"
              className="font-semibold text-primary-dark hover:underline"
            >
              {tresc.zgodaRodoLink}
            </Link>
            .
          </span>
        </label>
        <BladPola id="blad-zgoda" tresc={bledy.zgodaRodo} />
      </div>

      {stan.status === "blad" && stan.komunikat && (
        <p
          role="alert"
          className="rounded-card border-2 border-red-500/40 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
        >
          {stan.komunikat}
        </p>
      )}

      <button
        type="submit"
        disabled={wysylanie}
        className="w-full rounded-card bg-primary py-4 text-base font-bold tracking-[0.05em] text-secondary shadow-card transition-colors hover:bg-primary-dark hover:text-surface disabled:cursor-not-allowed disabled:opacity-60"
      >
        {wysylanie ? formularzKomunikaty.stan.wysylanie : tresc.przycisk}
      </button>
    </form>
  );
}

/** Pola wariantu kontaktowego — prostsze niż rekrutacyjne (docs/strony/kontakt.md). */
function PolaKontakt({ bledy }: { bledy: BledyPol }) {
  const { pola, placeholdery } = kontakt.formularz;

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="k-imie-nazwisko" className={labelClass}>
            {pola.imieNazwisko} *
          </label>
          <input
            id="k-imie-nazwisko"
            name="imieNazwisko"
            type="text"
            required
            autoComplete="name"
            maxLength={100}
            placeholder={placeholdery.imieNazwisko}
            aria-invalid={Boolean(bledy.imieNazwisko)}
            aria-describedby={bledy.imieNazwisko ? "blad-k-imie" : undefined}
            className={`${inputClass} ${bledy.imieNazwisko ? inputBladClass : ""}`}
          />
          <BladPola id="blad-k-imie" tresc={bledy.imieNazwisko} />
        </div>
        <div className="space-y-2">
          <label htmlFor="k-kontakt" className={labelClass}>
            {pola.kontakt} *
          </label>
          <input
            id="k-kontakt"
            name="kontakt"
            type="text"
            required
            maxLength={100}
            placeholder={placeholdery.kontakt}
            aria-invalid={Boolean(bledy.kontakt)}
            aria-describedby={bledy.kontakt ? "blad-k-kontakt" : undefined}
            className={`${inputClass} ${bledy.kontakt ? inputBladClass : ""}`}
          />
          <BladPola id="blad-k-kontakt" tresc={bledy.kontakt} />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="k-placowka" className={labelClass}>
          {pola.placowka}
        </label>
        <select id="k-placowka" name="placowka" defaultValue="" className={inputClass}>
          <option value="">{placeholdery.wybierzPlacowke}</option>
          {placowki.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.miasto}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label htmlFor="k-wiadomosc" className={labelClass}>
          {pola.wiadomosc} *
        </label>
        <textarea
          id="k-wiadomosc"
          name="wiadomosc"
          rows={5}
          required
          maxLength={2000}
          placeholder={placeholdery.wiadomosc}
          aria-invalid={Boolean(bledy.wiadomosc)}
          aria-describedby={bledy.wiadomosc ? "blad-k-wiadomosc" : undefined}
          className={`${inputClass} ${bledy.wiadomosc ? inputBladClass : ""}`}
        />
        <BladPola id="blad-k-wiadomosc" tresc={bledy.wiadomosc} />
      </div>
    </>
  );
}

/** Pola wariantu rekrutacyjnego (docs/strony/rekrutacja.md). */
function PolaRekrutacja({ bledy }: { bledy: BledyPol }) {
  const { pola, placeholdery } = rekrutacja.formularz;

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="imie-nazwisko" className={labelClass}>
            {pola.imieNazwisko} *
          </label>
          <input
            id="imie-nazwisko"
            name="imieNazwisko"
            type="text"
            required
            autoComplete="name"
            maxLength={100}
            placeholder={placeholdery.imieNazwisko}
            aria-invalid={Boolean(bledy.imieNazwisko)}
            aria-describedby={bledy.imieNazwisko ? "blad-imie" : undefined}
            className={`${inputClass} ${bledy.imieNazwisko ? inputBladClass : ""}`}
          />
          <BladPola id="blad-imie" tresc={bledy.imieNazwisko} />
        </div>
        <div className="space-y-2">
          <label htmlFor="telefon" className={labelClass}>
            {pola.telefon} *
          </label>
          <input
            id="telefon"
            name="telefon"
            type="tel"
            required
            autoComplete="tel"
            maxLength={100}
            placeholder={placeholdery.telefon}
            aria-invalid={Boolean(bledy.telefon)}
            aria-describedby={bledy.telefon ? "blad-telefon" : undefined}
            className={`${inputClass} ${bledy.telefon ? inputBladClass : ""}`}
          />
          <BladPola id="blad-telefon" tresc={bledy.telefon} />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="email" className={labelClass}>
            {pola.email}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={100}
            placeholder={placeholdery.email}
            aria-invalid={Boolean(bledy.email)}
            aria-describedby={bledy.email ? "blad-email" : undefined}
            className={`${inputClass} ${bledy.email ? inputBladClass : ""}`}
          />
          <BladPola id="blad-email" tresc={bledy.email} />
        </div>
        <div className="space-y-2">
          <label htmlFor="placowka" className={labelClass}>
            {pola.placowka} *
          </label>
          <select
            id="placowka"
            name="placowka"
            required
            defaultValue=""
            aria-invalid={Boolean(bledy.placowka)}
            aria-describedby={bledy.placowka ? "blad-placowka" : undefined}
            className={`${inputClass} ${bledy.placowka ? inputBladClass : ""}`}
          >
            <option value="" disabled>
              {placeholdery.wybierzPlacowke}
            </option>
            {placowki.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.miasto}
              </option>
            ))}
          </select>
          <BladPola id="blad-placowka" tresc={bledy.placowka} />
        </div>
      </div>

      <fieldset className="space-y-3">
        <legend className={labelClass}>{pola.rodzaj} *</legend>
        <div className="flex gap-6">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="radio"
              name="rodzaj"
              value="zlobek"
              required
              className="h-5 w-5 accent-primary"
            />
            <span>{pola.rodzajZlobek}</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="radio"
              name="rodzaj"
              value="przedszkole"
              required
              className="h-5 w-5 accent-primary"
            />
            <span>{pola.rodzajPrzedszkole}</span>
          </label>
        </div>
        <BladPola id="blad-rodzaj" tresc={bledy.rodzaj} />
      </fieldset>

      <div className="space-y-2">
        <label htmlFor="wiek" className={labelClass}>
          {pola.wiek}
        </label>
        <input
          id="wiek"
          name="wiek"
          type="text"
          maxLength={100}
          placeholder={placeholdery.wiek}
          className={inputClass}
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="wiadomosc" className={labelClass}>
          {pola.wiadomosc}
        </label>
        <textarea
          id="wiadomosc"
          name="wiadomosc"
          rows={4}
          maxLength={2000}
          placeholder={placeholdery.wiadomosc}
          className={inputClass}
        />
      </div>
    </>
  );
}
