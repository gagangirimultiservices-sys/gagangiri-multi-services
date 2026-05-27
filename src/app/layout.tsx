import type { Metadata, Viewport } from "next";
import { Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { translations } from "@/lib/i18n/translations";

const noto = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  variable: "--font-noto",
  display: "swap",
});

const meta = translations.mr.meta;

export const metadata: Metadata = {
  metadataBase: new URL("https://gagangiri-multi-services.vercel.app"),
  title: meta.title,
  description: meta.description,
  keywords: [
    "गगनगिरी मल्टी सर्व्हिसेस",
    "Gagangiri Multi Services",
    "संगमनेर पासपोर्ट",
    "PAN card Sangamner",
    "शासकीय प्रमाणपत्र संगमनेर",
    "RTO Sangamner",
    "GST registration Sangamner",
  ],
  authors: [{ name: "Sudarshan Somnath Pund" }],
  openGraph: {
    title: meta.title,
    description: meta.description,
    locale: "mr_IN",
    type: "website",
    images: [{ url: "/images/hero-banner.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: meta.title,
    description: meta.description,
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a2540",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mr" className={noto.variable} suppressHydrationWarning>
      <body className={noto.className}>{children}</body>
    </html>
  );
}
