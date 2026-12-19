import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_URL, indeksowanieWlaczone } from "@/lib/site";
import { seo } from "@/data/tresci";

// Fonty trzymamy lokalnie (app/fonts), bez pobierania z Google przy starcie.
// Wycięte do znaków łacińskich z polskimi literami.
const nunitoSans = localFont({
  src: "./fonts/nunito-sans.woff2",
  variable: "--font-nunito-sans",
  weight: "700 800",
  display: "swap",
});

const jakartaSans = localFont({
  src: "./fonts/plus-jakarta-sans.woff2",
  variable: "--font-jakarta",
  weight: "200 800",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: seo.layout.tytulDomyslny,
    template: seo.layout.tytulSzablon,
  },
  description: seo.layout.opis,
  openGraph: {
    type: "website",
    locale: "pl_PL",
    siteName: seo.organizacja.nazwa,
    title: seo.layout.tytulDomyslny,
    description: seo.layout.ogOpis,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: seo.layout.ogAlt }],
  },
  // Druga warstwa blokady obok robots.txt — łapie crawlery wchodzące z linku.
  ...(indeksowanieWlaczone ? {} : { robots: { index: false, follow: false } }),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pl"
      className={`${nunitoSans.variable} ${jakartaSans.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
