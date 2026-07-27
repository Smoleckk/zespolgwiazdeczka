import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;

/**
 * Udostępnia bindingi Cloudflare (ASSETS, IMAGES) w `next dev`, żeby lokalny
 * development zachowywał się jak środowisko docelowe. Nie ma wpływu na build
 * produkcyjny — tam bindingi wstrzykuje sam Worker.
 */
initOpenNextCloudflareForDev();
