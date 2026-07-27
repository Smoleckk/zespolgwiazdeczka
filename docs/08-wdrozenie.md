# Wdrożenie serwisu (hosting, domena, indeksowanie)

Stan na 2026-07-27. Konfiguracja jest **przygotowana, ale nic jeszcze nie zostało
wdrożone** — żaden deploy nie poszedł, domena nie jest kupiona.

## Decyzje

| Co | Wybór | Dlaczego |
|---|---|---|
| Hosting | **Cloudflare Workers** przez `@opennextjs/cloudflare` | 0 zł, użytek komercyjny dozwolony, nielimitowany transfer |
| Dlaczego nie Vercel | plan Hobby zabrania użytku komercyjnego, Pro to 20 USD/mc | ~960 zł/rok za jedną stronę |
| Dlaczego nie GitHub Pages | serwuje tylko pliki statyczne | formularz to Server Action — potrzebuje serwera |
| Wysyłka maili | Resend, plan darmowy (3 000/mc, 100/dzień) | z ogromnym zapasem wystarczy |

Repozytorium: `https://github.com/Smoleckk/zespolgwiazdeczka` (konto `Smoleckk`,
skonfigurowane per repo — reszta projektów działa na koncie domyślnym).

## Kluczowe rozróżnienie: build vs runtime

Najczęstsze źródło pomyłek przy tym stacku. Zmienne dzielą się na dwie grupy
i **ustawia się je w zupełnie innych miejscach**:

| | Zmienne | Gdzie ustawić | Dlaczego tam |
|---|---|---|---|
| **Build** | `SITE_URL`, `INDEKSOWANIE` | `.env.local` (lokalnie) lub zmienne CI | zasilają `metadataBase`, kanoniczne linki, JSON-LD i `sitemap.xml`, które powstają statycznie podczas builda |
| **Runtime** | `RESEND_API_KEY`, `CONTACT_EMAIL_TO`, `CONTACT_EMAIL_FROM` | `npx wrangler secret put <NAZWA>` (produkcja), `.dev.vars` (lokalny podgląd) | czyta je Server Action w momencie wysyłki formularza |

Wniosek praktyczny: **`wrangler secret put SITE_URL` nie zadziała.** Sekrety
Workera istnieją dopiero w runtime, czyli długo po tym, jak strony zostały
wygenerowane. Adres musi być znany w chwili builda.

## Indeksowanie — domyślnie zablokowane

`lib/site.ts` wystawia flagę `indeksowanieWlaczone`, którą włącza wyłącznie
`INDEKSOWANIE=tak`. Dopóki jest wyłączona:

- `app/robots.ts` generuje `robots.txt` z `Disallow: /` dla wszystkich botów
- `app/layout.tsx` dokłada `<meta name="robots" content="noindex, nofollow">`
  na każdej podstronie (łapie crawlera, który wszedł z zewnętrznego linku)

Blokada jest domyślna celowo. Serwis zawiera dziś przykładowe adresy, telefony
i ceny **czterech realnych placówek**. Zapomniana blokada na produkcji oznacza
opóźnione wejście do Google — odwracalne. Zaindeksowany nieprawdziwy cennik
Gwiazdeczki odwracalny nie jest.

Dodatkowe zabezpieczenie: przy `INDEKSOWANIE=tak` bez ustawionego `SITE_URL`
build celowo się wywala, żeby nie opublikować kanonicznych linków na `localhost`.

## Procedura A — pierwsze wdrożenie testowe

Efekt: strona pod darmowym adresem `gwiazdeczka.<subdomena>.workers.dev`,
niewidoczna dla Google.

```powershell
cd przedszkole-gwiazdeczka-fe
npx wrangler login          # logowanie do Cloudflare w przeglądarce
npm run cf:preview          # opcjonalnie: test lokalnie w runtime Workers
npm run cf:deploy           # wdrożenie
```

Po deployu:

1. **Zapisz adres**, który wypisze wrangler, do `SITE_URL` w `.env.local`
2. Ustaw sekrety formularza:
   ```powershell
   npx wrangler secret put RESEND_API_KEY
   npx wrangler secret put CONTACT_EMAIL_TO
   npx wrangler secret put CONTACT_EMAIL_FROM
   ```
   Na testach jako nadawcę użyj `onboarding@resend.dev` — maile dojdą tylko na
   adres właściciela konta Resend, ale potwierdzą, że wysyłka działa. Własnej
   domeny nadawcy nie zweryfikujesz przed jej kupnem.
3. `npm run cf:deploy` jeszcze raz, żeby build wziął poprawny `SITE_URL`
4. Sprawdź `https://<adres>/robots.txt` — musi zawierać `Disallow: /`

## Procedura B — przejście na domenę produkcyjną

Warunek wstępny: **wszystkie fakty w Excelu mają status `GOTOWE`** (`/weryfikuj`
blokuje release, dopóki są niepotwierdzone) oraz uzupełnione dane administratora
RODO w polityce prywatności.

1. **Kup domenę** — `gwiazdeczka.pl` u polskiego rejestratora (OVH, nazwa.pl,
   dhosting, home.pl), ~60–100 zł/rok. Cloudflare Registrar **nie obsługuje
   końcówki `.pl`**, więc kupno bezpośrednio u nich odpada.
   Domenę rejestruj **na dane klienta**, nie wykonawcy.
2. **Przestaw nameservery** domeny na Cloudflare (plan darmowy wystarczy).
   Rejestrator zostaje ten sam — zmienia się tylko obsługa DNS.
3. **Dodaj Custom Domain** do Workera w panelu Cloudflare. Certyfikat SSL
   powstaje automatycznie i nic nie kosztuje.
4. **Przekierowanie `www`.** Custom Domain dopasowuje dokładny hostname, więc
   Worker pod `gwiazdeczka.pl` nie obsłuży `www.gwiazdeczka.pl`. Wybierz wersję
   kanoniczną (proponowana: bez `www`) i drugą przekieruj regułą w Cloudflare.
   Bez tego Google widzi dwie strony z identyczną treścią.
5. **Zweryfikuj domenę w Resend** — rekordy SPF/DKIM dodajesz w tym samym
   panelu DNS Cloudflare. Potem podmień sekret `CONTACT_EMAIL_FROM` na adres
   w domenie klienta.
6. **Włącz indeksowanie** w `.env.local`:
   ```
   SITE_URL=https://gwiazdeczka.pl
   INDEKSOWANIE=tak
   ```
7. `npm run cf:deploy`
8. **Sprawdź `robots.txt`** — ma być `Allow: /` i odwołanie do `sitemap.xml`
9. **Google Search Console** — dodaj własność i zgłoś `sitemap.xml`
10. **Profil Firmy w Google × 4 lokalizacje** — dla lokalnego biznesu daje
    zwykle więcej kontaktów niż sama strona. Darmowe, poza zakresem kodu.

## Znane ograniczenia

- **Rozmiar Workera: ~2,67 MiB po gzipie przy limicie 3 MiB** na planie
  darmowym (pomiar szacunkowy, dokładny podaje wrangler przy deployu). Zapas
  jest niewielki — każda cięższa zależność może przebić limit. Wtedy Workers
  Paid (5 USD/mc) podnosi limit do 10 MiB.
- **Next.js przypięty na 16.2.12.** OpenNext deklaruje peer
  `>=15.5.21 <16 || >=16.2.11`, więc wcześniejsze wersje 16.2.x nie przejdą
  instalacji. Przy aktualizacjach sprawdzaj ten zakres.
- **Brak cache przyrostowego (R2).** Serwis jest w całości SSG, więc nie ma
  czego cachować między requestami. Gdyby pojawiła się strona z `revalidate`,
  trzeba dodać `incrementalCache` w `open-next.config.ts` i binding R2.
- **`npm run build` nie wystarcza do wdrożenia** — `opennextjs-cloudflare build`
  nie przechodzi przez skrypt `build`, więc `prebuild` (Excel → JSON) sam by nie
  zadziałał. Dlatego `cf:preview` i `cf:deploy` odpalają `npm run tresci` jawnie.

## Szacunek kosztów rocznych

| Pozycja | Koszt |
|---|---|
| Hosting (Cloudflare Workers) | 0 zł |
| Domena `.pl` | ~60–100 zł/rok (pierwszy rok często ~15 zł) |
| Resend (plan darmowy) | 0 zł |
| SSL | 0 zł |
| **Razem** | **~60–100 zł/rok** |

Rezerwa na wypadek przekroczenia limitu Workera: +5 USD/mc.
