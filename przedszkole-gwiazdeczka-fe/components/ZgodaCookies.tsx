"use client";

import Link from "next/link";
import { ustawZgode, useZgoda } from "@/lib/zgoda";
import { ui } from "@/data/tresci";

/** Prosty baner: „Akceptuję / Odrzucam”. Znika po wyborze; wraca z „Ustawień cookies”. */
export default function ZgodaCookies() {
  const zgoda = useZgoda();
  if (zgoda !== null) return null;

  return (
    <div
      role="dialog"
      aria-label={ui.cookies.aria}
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-3xl rounded-card bg-secondary p-5 text-surface shadow-card-hover sm:inset-x-6 sm:bottom-6 sm:flex sm:items-center sm:gap-6"
    >
      <p className="text-sm leading-6">
        {ui.cookies.tekst}{" "}
        <Link href="/polityka-prywatnosci" className="font-bold underline underline-offset-2 hover:text-primary">
          {ui.cookies.wiecej}
        </Link>
      </p>
      <div className="mt-4 flex shrink-0 gap-3 sm:mt-0">
        <button
          type="button"
          onClick={() => ustawZgode("nie")}
          className="rounded-card border-2 border-surface/40 px-5 py-2.5 text-sm font-bold transition-colors hover:border-surface"
        >
          {ui.cookies.odrzuc}
        </button>
        <button
          type="button"
          onClick={() => ustawZgode("tak")}
          className="rounded-card bg-primary px-5 py-2.5 text-sm font-bold text-secondary transition-colors hover:bg-primary-dark hover:text-surface"
        >
          {ui.cookies.akceptuj}
        </button>
      </div>
    </div>
  );
}

/** Link w stopce: kasuje wybór, więc baner pojawia się ponownie. */
export function UstawieniaCookies({ className = "" }: { className?: string }) {
  return (
    <button type="button" onClick={() => ustawZgode(null)} className={className}>
      {ui.stopka.cookies}
    </button>
  );
}
