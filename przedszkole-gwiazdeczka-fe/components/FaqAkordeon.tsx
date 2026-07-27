"use client";

import { useId, useState } from "react";
import { IconChevronDown } from "@/components/icons";

/** Akordeon FAQ (jedna otwarta pozycja naraz) — treść pytań w `data/tresci.ts`. */
export default function FaqAkordeon({
  pytania,
}: {
  pytania: readonly { pytanie: string; odpowiedz: string }[];
}) {
  const [otwarty, setOtwarty] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="space-y-4">
      {pytania.map((p, i) => {
        const rozwiniete = otwarty === i;
        const panelId = `${baseId}-panel-${i}`;
        const buttonId = `${baseId}-button-${i}`;
        return (
          <div
            key={p.pytanie}
            className="overflow-hidden rounded-card border border-accent/20 bg-surface"
          >
            <button
              type="button"
              id={buttonId}
              aria-expanded={rozwiniete}
              aria-controls={panelId}
              onClick={() => setOtwarty(rozwiniete ? null : i)}
              className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors hover:bg-bg-soft"
            >
              <span className="font-heading text-lg font-bold">
                {p.pytanie}
              </span>
              <IconChevronDown
                className={`h-5 w-5 shrink-0 text-primary-dark transition-transform duration-300 ${
                  rozwiniete ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                rozwiniete ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 leading-6 text-text-muted">
                  {p.odpowiedz}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
