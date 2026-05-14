import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Riad Dar Zitoun — Marrakech",
    template: "%s | Riad Dar Zitoun",
  },
  description: "Location de riad de luxe au cœur de la médina de Marrakech. 5 chambres, piscine privée, hammam. Réservation en ligne.",
  keywords: ["riad", "marrakech", "médina", "location", "luxe", "maroc"],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    alternateLocale: ["en_US", "es_ES"],
    siteName: "Riad Dar Zitoun",
    images: ["/images/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
