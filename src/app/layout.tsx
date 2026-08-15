import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { siteConfig, stores } from "@/lib/data";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://anugrahatextiles.com"),
  title: {
    default: "Anugraha Textiles Bengaluru | 60+ Years of Trust & Quality",
    template: "%s | Anugraha Textiles Bengaluru",
  },
  description: siteConfig.description,
  keywords: [
    "Anugraha Textiles Bangalore",
    "Anugraha Textiles Bengaluru",
    "textile shop in Bangalore",
    "clothing store Bangalore",
    "textile store Bengaluru",
    "garments shop Bangalore",
    "saree shop Bangalore",
    "family clothing store Bangalore",
    "affordable textiles Bangalore",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
    title: "Anugraha Textiles Bengaluru | 60+ Years of Trust & Quality",
    description: siteConfig.description,
    images: [
      {
        url: "/whatsapp-card.jpg",
        width: 1200,
        height: 630,
        alt: "Anugraha Textiles — 60+ Years of Trust. Quality. Value.",
        type: "image/jpeg",
      },
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Anugraha Textiles Bengaluru",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anugraha Textiles Bengaluru",
    description: siteConfig.description,
    images: ["/whatsapp-card.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    "msapplication-TileColor": "#7B2D3B",
    "theme-color": "#7B2D3B",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: siteConfig.name,
  description: siteConfig.description,
  foundingDate: "1963",
  url: "https://anugrahatextiles.com",
  sameAs: [siteConfig.instagram.url],
  areaServed: {
    "@type": "City",
    name: "Bengaluru",
  },
  department: stores.map((store) => ({
    "@type": "ClothingStore",
    name: store.name,
    address: {
      "@type": "PostalAddress",
      streetAddress: store.address,
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    telephone: store.phoneTel,
    url: store.mapsUrl,
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
      </head>
      <body className="font-body antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
