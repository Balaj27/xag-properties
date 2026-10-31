import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "./brand.css";
import "./actions.css";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
  title: {
    default: "XAG Properties — Real Estate",
    template: "%s | XAG Properties",
  },
  description:
    "Local expertise. Global connections. Exceptional properties and experienced real estate advisors.",
  icons: { icon: brand.icon, apple: "/assets/brand/xag logo square.png" },
  openGraph: {
    title: brand.name,
    siteName: brand.name,
    images: [
      {
        url: brand.socialImage,
        width: 1200,
        height: 630,
        alt: "XAG Properties — Houston & Southeast Texas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: brand.name,
    images: [brand.socialImage],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
