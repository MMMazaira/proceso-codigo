import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import CookieConsent from "@/components/CookieConsent";

// Space Grotesk para títulos, Inter para el texto
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Automatizaciones con IA para pymes en el Anoia | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  alternates: {
    // Cada página declara su propia URL (con el dominio de site.url) como canónica
    canonical: "./",
  },
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    title: site.name,
    description: site.description,
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: "Armartech: automatizaciones con IA para pymes" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // data-scroll-behavior: el desplazamiento suave solo se usa en los enlaces dentro de la página;
    // al cambiar de página, Next.js va arriba de golpe, sin "saltos".
    // suppressHydrationWarning: ignora los atributos que añaden extensiones del navegador.
    <html lang="es" className={`${inter.variable} ${spaceGrotesk.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="min-h-dvh">
        {children}
        <Analytics />
        <CookieConsent />
      </body>
    </html>
  );
}
