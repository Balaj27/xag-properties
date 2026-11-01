import type { Metadata } from "next";
import { brand } from "./brand";

// Override for the final deployment origin, including a www subdomain if needed.
export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://xag-properties.vercel.app",
);
export const defaultDescription =
  "Commercial real estate in Houston and Southeast Texas. XAG Properties specializes in land, commercial leasing, tenant advisory, and investment sales.";
export const socialImage = {
  url: brand.socialImage,
  width: 1200,
  height: 630,
  alt: "XAG Properties — Space for what’s next. Real estate services in Houston and Southeast Texas.",
};

export function metaSummary(text: string, maxLength = 160) {
  if (text.length <= maxLength) return text;
  const clipped = text.slice(0, maxLength - 1);
  return `${clipped.slice(0, clipped.lastIndexOf(" "))}…`;
}

export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${brand.name}`;
  const summary = metaSummary(description);
  return {
    title: { absolute: fullTitle },
    description: summary,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description: summary,
      url: path,
      type,
      siteName: brand.name,
      locale: "en_US",
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: summary,
      images: [{ url: brand.socialImage, alt: socialImage.alt }],
    },
  };
}
