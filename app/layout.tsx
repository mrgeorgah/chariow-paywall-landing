import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Epilogue, Sora } from "next/font/google";
import { JsonLd } from "@/components/json-ld";
import {
  siteDescription,
  siteName,
  siteUrl,
  twitterHandle,
} from "@/lib/site";
import "./globals.css";

/** Titres (H1, sections, cartes importantes) */
const epilogue = Epilogue({
  variable: "--font-epilogue",
  subsets: ["latin"],
  display: "swap",
});

/** Corps, descriptions, UI secondaire (Google Fonts : Sora, lisible avec Epilogue) */
const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFCC00" },
    { media: "(prefers-color-scheme: dark)", color: "#281D00" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} | Monétisez vos contenus premium`,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  keywords: [
    "WordPress",
    "paywall",
    "Chariow",
    "paiement mobile",
    "cartes bancaires",
    "abonnement",
    "plugin WordPress",
    "monétisation",
    "contenu premium",
  ],
  authors: [{ name: "Pepino GEORGAH" }],
  creator: "Pepino GEORGAH",
  publisher: siteName,
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    siteName,
    title: `${siteName} | Monétisez vos contenus premium`,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    site: twitterHandle,
    title: `${siteName} | Monétisez vos contenus premium`,
    description: siteDescription,
    creator: twitterHandle,
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: "/icon.svg",
  },
  alternates: { canonical: "/" },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${epilogue.variable} ${sora.variable} h-full`}
    >
      <body className="font-sans" suppressHydrationWarning>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-zinc-900 focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-brand"
        >
          Aller au contenu
        </a>
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
