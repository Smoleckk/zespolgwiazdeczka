"use server";

import { Resend } from "resend";
import { z } from "zod";
import { formularzKomunikaty, placowki, getPlacowka } from "@/data/tresci";
import {
  POLE_CZAS,
  POLE_HONEYPOT,
  type StanFormularza,
  type WariantFormularza,
} from "@/lib/formularz";

const { walidacja, stan } = formularzKomunikaty;

/* ------------------------------------------------------------------ */
/* Antyspam (bez zewnętrznych usług — RODO/UX)                          */
/* ------------------------------------------------------------------ */

/** Człowiek nie wypełni formularza szybciej niż w 3 s. */
const MIN_CZAS_WYPELNIANIA_MS = 3_000;
/** Starszy timestamp = zwietrzała/spreparowana strona; każe odświeżyć. */
const MAX_CZAS_WYPELNIANIA_MS = 12 * 60 * 60 * 1000;

/* ------------------------------------------------------------------ */
/* Walidacja                                                            */
/* ------------------------------------------------------------------ */

const MAX_KROTKIE = 100;
const MAX_WIADOMOSC = 2000;

const slugiPlacowek = placowki.map((p) => p.slug) as [string, ...string[]];

/** Telefon PL i formaty międzynarodowe: cyfry, spacje, `+`, `-`, nawiasy. */
const telefonRegex = /^\+?[\d\s()-]{9,20}$/;

const zgodaRodo = z
  .literal("on", { error: walidacja.zgodaRodo })
  .transform(() => true);

const imieNazwisko = z
  .string()
  .trim()
  .min(2, walidacja.imieNazwisko)
  .max(MAX_KROTKIE, walidacja.zaDlugie);

/** Pola wspólne obu wariantom — honeypot i timestamp sprawdzamy osobno. */
const schemaRekrutacja = z.object({
  imieNazwisko,
  telefon: z
    .string()
    .trim()
    .regex(telefonRegex, walidacja.telefon)
    .max(MAX_KROTKIE, walidacja.zaDlugie),
  // E-mail opcjonalny: puste pole traktujemy jak brak, nie jak błąd.
  email: z
    .union([z.literal(""), z.email(walidacja.email).max(MAX_KROTKIE, walidacja.zaDlugie)])
    .optional(),
  placowka: z.enum(slugiPlacowek, { error: walidacja.placowka }),
  rodzaj: z.enum(["zlobek", "przedszkole"], { error: walidacja.rodzaj }),
  wiek: z.string().trim().max(MAX_KROTKIE, walidacja.zaDlugie).optional(),
  wiadomosc: z.string().trim().max(MAX_WIADOMOSC, walidacja.zaDlugie).optional(),
  zgodaRodo,
});

const schemaKontakt = z.object({
  imieNazwisko,
  // Jedno pole „e-mail lub telefon" — akceptujemy oba formaty.
  kontakt: z
    .string()
    .trim()
    .max(MAX_KROTKIE, walidacja.zaDlugie)
    .refine(
      (v) => z.email().safeParse(v).success || telefonRegex.test(v),
      walidacja.kontakt,
    ),
  // Wybór placówki opcjonalny (docs/strony/kontakt.md).
  placowka: z.union([z.literal(""), z.enum(slugiPlacowek)]).optional(),
  wiadomosc: z
    .string()
    .trim()
    .min(5, walidacja.wiadomosc)
    .max(MAX_WIADOMOSC, walidacja.zaDlugie),
  zgodaRodo,
});

type DaneRekrutacja = z.infer<typeof schemaRekrutacja>;
type DaneKontakt = z.infer<typeof schemaKontakt>;

/** Zod → mapa `nazwaPola: komunikat` dla pierwszego błędu każdego pola. */
function bledyPol(error: z.ZodError): Record<string, string> {
  const bledy: Record<string, string> = {};
  for (const issue of error.issues) {
    const pole = String(issue.path[0] ?? "");
    if (pole && !bledy[pole]) bledy[pole] = issue.message;
  }
  return bledy;
}

/* ------------------------------------------------------------------ */
/* Treść e-maila                                                        */
/* ------------------------------------------------------------------ */

const escapeHtml = (v: string) =>
  v.replace(/[&<>"']/g, (z) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[z]!,
  );

/**
 * Buduje e-mail wyłącznie z tego, co wpisał rodzic (RODO — nic ponad to).
 * Zwraca temat + treść tekstową i HTML.
 */
function zbudujEmail(
  wariant: WariantFormularza,
  dane: DaneRekrutacja | DaneKontakt,
) {
  const nazwaPlacowki = dane.placowka
    ? (getPlacowka(dane.placowka)?.miasto ?? dane.placowka)
    : "nie wybrano";

  const wiersze: [string, string][] =
    wariant === "rekrutacja"
      ? (() => {
          const d = dane as DaneRekrutacja;
          return [
            ["Rodzic", d.imieNazwisko],
            ["Telefon", d.telefon],
            ["E-mail", d.email || "nie podano"],
            ["Placówka", nazwaPlacowki],
            ["Rodzaj", d.rodzaj === "zlobek" ? "Żłobek" : "Przedszkole"],
            ["Wiek dziecka / start", d.wiek || "nie podano"],
            ["Wiadomość", d.wiadomosc || "—"],
          ];
        })()
      : (() => {
          const d = dane as DaneKontakt;
          return [
            ["Imię i nazwisko", d.imieNazwisko],
            ["Kontakt", d.kontakt],
            ["Placówka", nazwaPlacowki],
            ["Wiadomość", d.wiadomosc],
          ];
        })();

  const temat =
    wariant === "rekrutacja"
      ? `Zgłoszenie rekrutacyjne — ${nazwaPlacowki} (${dane.imieNazwisko})`
      : `Wiadomość z formularza kontaktowego — ${dane.imieNazwisko}`;

  const text = wiersze.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<table cellpadding="6" style="font-family:sans-serif;font-size:14px;border-collapse:collapse">
${wiersze
  .map(
    ([k, v]) =>
      `<tr><td style="border:1px solid #ddd"><strong>${escapeHtml(k)}</strong></td><td style="border:1px solid #ddd">${escapeHtml(v).replace(/\n/g, "<br>")}</td></tr>`,
  )
  .join("\n")}
</table>`;

  return { temat, text, html };
}

/* ------------------------------------------------------------------ */
/* Server Action                                                        */
/* ------------------------------------------------------------------ */

/**
 * Waliduje zgłoszenie i wysyła je e-mailem przez Resend.
 * Wariant przekazujemy przez `.bind()` w komponencie, żeby nie dało się go
 * podmienić z klienta polem formularza.
 *
 * Zgodnie z RODO nie logujemy niczego, co wpisał rodzic — do konsoli trafiają
 * wyłącznie błędy konfiguracji i techniczne błędy Resend.
 */
export async function wyslijFormularz(
  wariant: WariantFormularza,
  _poprzedniStan: StanFormularza,
  formData: FormData,
): Promise<StanFormularza> {
  // 1. Honeypot — ukryte pole wypełnia tylko bot.
  if (String(formData.get(POLE_HONEYPOT) ?? "").trim() !== "") {
    return { status: "blad", komunikat: stan.odrzucono };
  }

  // 2. Czas wypełniania — zbyt szybkie wysłanie to sygnaturka bota.
  const czasOtwarcia = Number(formData.get(POLE_CZAS));
  const uplynelo = Date.now() - czasOtwarcia;
  if (
    !Number.isFinite(czasOtwarcia) ||
    uplynelo < MIN_CZAS_WYPELNIANIA_MS ||
    uplynelo > MAX_CZAS_WYPELNIANIA_MS
  ) {
    return { status: "blad", komunikat: stan.odrzucono };
  }

  // 3. Walidacja serwerowa (HTML `required` to tylko wygoda użytkownika).
  const schema = wariant === "rekrutacja" ? schemaRekrutacja : schemaKontakt;
  const wynik = schema.safeParse(Object.fromEntries(formData));
  if (!wynik.success) {
    return {
      status: "blad",
      komunikat: stan.bledyWalidacji,
      bledyPol: bledyPol(wynik.error),
    };
  }

  // 4. Konfiguracja — bez kluczy formularz ma się zbudować, ale nie wysyłać.
  const apiKey = process.env.RESEND_API_KEY;
  const adresDo = process.env.CONTACT_EMAIL_TO;
  const adresOd = process.env.CONTACT_EMAIL_FROM;
  if (!apiKey || !adresDo || !adresOd) {
    console.error(
      "[formularz] Brak konfiguracji wysyłki: uzupełnij RESEND_API_KEY, CONTACT_EMAIL_TO i CONTACT_EMAIL_FROM w .env.local (wzór w .env.example).",
    );
    return { status: "blad", komunikat: stan.bladKonfiguracji };
  }

  // 5. Wysyłka.
  const { temat, text, html } = zbudujEmail(wariant, wynik.data);
  // Odpowiedź na e-mail zgłoszenia trafia od razu do rodzica, jeśli podał adres.
  const replyTo =
    wariant === "rekrutacja"
      ? (wynik.data as DaneRekrutacja).email || undefined
      : z.email().safeParse((wynik.data as DaneKontakt).kontakt).success
        ? (wynik.data as DaneKontakt).kontakt
        : undefined;

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from: adresOd,
      to: adresDo,
      subject: temat,
      text,
      html,
      ...(replyTo ? { replyTo } : {}),
    });
    if (error) {
      console.error("[formularz] Resend odrzucił wysyłkę:", error.name, error.message);
      return { status: "blad", komunikat: stan.bladWysylki };
    }
  } catch (e) {
    console.error("[formularz] Błąd wysyłki:", e instanceof Error ? e.message : e);
    return { status: "blad", komunikat: stan.bladWysylki };
  }

  return { status: "sukces" };
}
