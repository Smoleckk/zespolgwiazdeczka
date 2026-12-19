import { profileSpolecznosciowe } from "@/data/tresci";

/**
 * Adres profilu z Excela (zakładka „Kontakt”) albo `null`, gdy jeszcze go nie ma.
 * Ikony i przyciski profilu bez adresu po prostu się nie renderują.
 */
function adresProfilu(klucz: string): string | null {
  const url = profileSpolecznosciowe.find((p) => p.klucz === klucz)?.url?.trim();
  return url ? url : null;
}

export const adresFacebooka = adresProfilu("facebook");
export const adresInstagrama = adresProfilu("instagram");
