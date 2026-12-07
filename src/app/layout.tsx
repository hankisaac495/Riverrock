import type { Metadata } from "next";
import { Barlow } from "next/font/google";
import "./globals.css";

// Brand typeface. next/font self-hosts it at build time (no requests to Google from visitors).
const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-barlow",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "River Rock Creative — Building brand ecosystems",
    template: "%s · River Rock Creative",
  },
  description:
    "Cross-media branding and design for the AI era. River Rock Creative keeps every expression of your brand coherent, in every channel.",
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
