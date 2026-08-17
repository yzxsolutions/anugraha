import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { siteConfig, stores } from "@/lib/data";
import { SITE_URL, SEO_KEYWORDS, defaultOgImages } from "@/lib/seo";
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
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Anugraha Textiles Bengaluru | 60+ Years of Trust & Quality",
    template: "%s | Anugraha Textiles Bengaluru",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: SITE_URL }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  keywords: SEO_KEYWORDS,
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/favicon-48x48.png", sizes: "48x48", type: "image/png" },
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
    url: SITE_URL,
    siteName: siteConfig.name,
    title: "Anugraha Textiles Bengaluru | 60+ Years of Trust & Quality",
    description: siteConfig.description,
    images: defaultOgImages,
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
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  other: {
    "msapplication-TileColor": "#7B2D3B",
    "theme-color": "#7B2D3B",
    "facebook-domain-verification": "1l3rnlq7jobxnhc5t47uw7n860ew66",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: SITE_URL,
  logo: `${SITE_URL}/images/anugraha-logo.png`,
  description: siteConfig.description,
  foundingDate: "1963",
  sameAs: [siteConfig.instagram.url],
  contactPoint: stores.map((store) => ({
    "@type": "ContactPoint",
    telephone: store.phoneTel,
    contactType: "customer service",
    areaServed: "IN",
    availableLanguage: ["English", "Kannada", "Hindi"],
  })),
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.name,
  url: SITE_URL,
  description: siteConfig.description,
  inLanguage: "en-IN",
  publisher: {
    "@type": "Organization",
    name: siteConfig.name,
    url: SITE_URL,
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: siteConfig.name,
  description: siteConfig.description,
  foundingDate: "1963",
  url: SITE_URL,
  image: `${SITE_URL}/whatsapp-card.jpg`,
  logo: `${SITE_URL}/images/anugraha-logo.png`,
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
  const structuredData = [organizationSchema, websiteSchema, localBusinessSchema];

  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/icons/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/icons/favicon-16x16.png"
        />
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="canonical" href={SITE_URL} />
        <meta
          name="facebook-domain-verification"
          content="1l3rnlq7jobxnhc5t47uw7n860ew66"
        />
        <meta property="og:site_name" content={siteConfig.name} />
        <meta property="og:url" content={SITE_URL} />
        <meta name="twitter:domain" content={siteConfig.domain} />
        <meta name="twitter:url" content={SITE_URL} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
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
