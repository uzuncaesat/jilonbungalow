import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
});

/* Canlı alan adı bağlandığında burayı güncelleyin */
const SITE_URL = "https://sapanca-jilon-villa.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Sapanca Jilon Villa — Göl Manzaralı Lüks A-Frame Bungalov",
  description:
    "Sapanca'nın eşsiz göl manzarasına hakim, doğanın kalbinde tamamen size özel lüks A-frame bungalov. Isıtmalı şelaleli havuz, klimalı loft yatak odası, 6 kişilik kapasite. WhatsApp'tan rezervasyon.",
  keywords: [
    "Sapanca bungalov",
    "Sapanca villa kiralama",
    "göl manzaralı bungalov",
    "ısıtmalı havuzlu bungalov",
    "A-frame bungalov",
    "Sapanca Jilon Villa",
  ],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: SITE_URL,
    siteName: "Sapanca Jilon Villa",
    title: "Sapanca Jilon Villa — Göl Manzaralı Lüks A-Frame Bungalov",
    description:
      "Isıtmalı şelaleli özel havuz, klimalı loft yatak odası ve göl manzarasıyla tamamen size özel bir kaçamak.",
    images: [
      {
        url: "/assets/og.jpg",
        width: 1200,
        height: 630,
        alt: "Sapanca Jilon Villa — gece aydınlatmalı A-frame ve özel havuz",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sapanca Jilon Villa — Göl Manzaralı Lüks A-Frame Bungalov",
    description:
      "Isıtmalı şelaleli özel havuz, klimalı loft yatak odası ve göl manzarasıyla tamamen size özel bir kaçamak.",
    images: ["/assets/og.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0B0908",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Sapanca Jilon Villa",
  description:
    "Sapanca'da göl manzaralı, ısıtmalı özel havuzlu, tamamen size özel lüks A-frame bungalov.",
  url: SITE_URL,
  image: `${SITE_URL}/assets/og.jpg`,
  geo: {
    "@type": "GeoCoordinates",
    latitude: 40.660976,
    longitude: 30.27161,
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Sapanca",
    addressRegion: "Sakarya",
    addressCountry: "TR",
  },
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Isıtmalı özel havuz" },
    { "@type": "LocationFeatureSpecification", name: "Göl manzarası" },
    { "@type": "LocationFeatureSpecification", name: "Klimalı loft yatak odası" },
    { "@type": "LocationFeatureSpecification", name: "Özel bahçe" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="bg-night font-sans text-cream">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
