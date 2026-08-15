import type { Metadata } from "next";

export const SITE_URL = "https://anugrahatextiles.com";

export const SEO_KEYWORDS = [
  "Anugraha Textiles",
  "Anugraha Textiles Bangalore",
  "Anugraha Textiles Bengaluru",
  "anugrahatextiles.com",
  "textile shop in Bangalore",
  "clothing store Bangalore",
  "textile store Bengaluru",
  "garments shop Bangalore",
  "saree shop Bangalore",
  "family clothing store Bangalore",
  "affordable textiles Bangalore",
  "textile shop Adugodi",
  "textile shop Nagarbhavi",
];

const DEFAULT_OG_IMAGE = "/whatsapp-card.jpg";

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
}

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized === "/" ? "" : normalized}`;
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
  ogImage = DEFAULT_OG_IMAGE,
}: PageSeoOptions): Metadata {
  const url = absoluteUrl(path);
  const fullTitle =
    path === "/"
      ? "Anugraha Textiles Bengaluru | 60+ Years of Trust & Quality"
      : `${title} | Anugraha Textiles Bengaluru`;

  return {
    title: path === "/" ? { absolute: fullTitle } : title,
    description,
    keywords: [...SEO_KEYWORDS, ...keywords],
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url,
      siteName: "Anugraha Textiles",
      title: fullTitle,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: "Anugraha Textiles — anugrahatextiles.com",
          type: "image/jpeg",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}

export const defaultOgImages = [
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
    alt: "Anugraha Textiles Bengaluru — anugrahatextiles.com",
    type: "image/jpeg",
  },
];
