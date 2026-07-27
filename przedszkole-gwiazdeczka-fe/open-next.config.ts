import { defineCloudflareConfig } from "@opennextjs/cloudflare";

/**
 * Serwis jest w całości statyczny (SSG) — jedyna część dynamiczna to Server
 * Action formularza, która nic nie cachuje. Dlatego świadomie nie podpinamy
 * `incrementalCache` (R2): nie ma stron ISR, których wynik trzeba by trzymać
 * między requestami, a każdy override to dodatkowy zasób do utrzymania.
 * Jeśli kiedyś pojawi się `revalidate`, trzeba tu dodać cache i binding R2.
 */
export default defineCloudflareConfig();
