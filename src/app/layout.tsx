import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "./brand.css";
import "./actions.css";
import { brand } from "@/lib/brand";
import { siteUrl, defaultDescription, socialImage } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "XAG Properties | Houston Commercial Real Estate",
    template: "%s | XAG Properties",
  },
  description: defaultDescription,
  applicationName: brand.name,
  publisher: brand.name,
  category: "Commercial Real Estate",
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
  icons: { icon: brand.icon, apple: "/assets/brand/xag logo square.png" },
  openGraph: {
    title: "XAG Properties | Houston Commercial Real Estate",
    description: defaultDescription,
    type: "website",
    locale: "en_US",
    siteName: brand.name,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "XAG Properties | Houston Commercial Real Estate",
    description: defaultDescription,
    images: [brand.socialImage],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const business = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": new URL("/#business", siteUrl).href,
    name: brand.name,
    url: siteUrl.href,
    logo: new URL(brand.logo, siteUrl).href,
    image: new URL(brand.socialImage, siteUrl).href,
    description: defaultDescription,
    telephone: brand.phone,
    email: brand.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: brand.address.street,
      addressLocality: "Richmond",
      addressRegion: "TX",
      postalCode: "77406",
      addressCountry: "US",
    },
    areaServed: ["Houston", "Southeast Texas"],
    sameAs: brand.socials.map((social) => social.url),
  };
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(business).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
