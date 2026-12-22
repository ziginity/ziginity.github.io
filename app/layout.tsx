import "./css/style.css";

import type { Metadata } from "next";
import localFont from "next/font/local";

import { SITE_URL } from "@/lib/site";
import SharePoster from "@/public/images/games/chess-bang/share.jpg";

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
});

const sora = localFont({
  src: "./fonts/sora-latin.woff2",
  weight: "100 800",
  style: "normal",
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ziginity — Playful apps and games",
    template: "%s — Ziginity",
  },
  description:
    "Ziginity: A studio crafting playful apps and games — original, surprising, and made with care.",
  // Pages without their own og:title fall back to <title>.
  openGraph: {
    type: "website",
    siteName: "Ziginity",
    images: [SharePoster.src],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable} scroll-smooth`}>
      <body className="font-inter tracking-tight text-fg antialiased">
        <div className="flex min-h-screen flex-col overflow-hidden supports-[overflow:clip]:overflow-clip">
          {children}
        </div>
      </body>
    </html>
  );
}
