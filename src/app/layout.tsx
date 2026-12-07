import type { Metadata } from "next";
import { Barlow } from "next/font/google";
import { SITE_NAME, allowIndexing, siteUrl } from "@/lib/site";
import "./globals.css";

// Brand typeface. next/font self-hosts it at build time (no requests to Google from visitors).
const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "River Rock Creative — Building brand ecosystems",
    template: "%s · River Rock Creative",
  },
  description:
    "Cross-media branding and design for the AI era. River Rock Creative keeps every expression of your brand coherent, in every channel.",
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US" },
  twitter: { card: "summary_large_image" },
  // Kept out of search results until launch (ALLOW_INDEXING=true; see lib/site.ts).
  robots: allowIndexing ? undefined : { index: false, follow: false },
};

// Root layout: html/body only. The public site chrome lives in app/(site)/layout.tsx
// so the embedded Studio at /studio gets a clean full-screen page.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${barlow.variable} antialiased`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
