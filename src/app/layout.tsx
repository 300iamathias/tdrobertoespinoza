import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { cardConfig } from "@/data/card";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(cardConfig.website),
  title: `${cardConfig.name} — ${cardConfig.profession}`,
  description: cardConfig.pwa.description,
  keywords: [
    "Roberto Espinoza",
    "periodista",
    "Ecuador",
    "Guayaquil",
    "comunicación estratégica",
    "tarjeta digital",
    "tarjeta de presentación",
  ],
  authors: [{ name: cardConfig.name }],
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/images/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/images/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/images/icon-512.png", sizes: "512x512", type: "image/png" }],
  },
  openGraph: {
    title: `${cardConfig.name} — ${cardConfig.profession}`,
    description: cardConfig.quote,
    url: cardConfig.website,
    siteName: cardConfig.name,
    type: "profile",
    locale: "es_EC",
    images: [{ url: cardConfig.profileImage }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${cardConfig.name} — ${cardConfig.profession}`,
    description: cardConfig.quote,
    images: [cardConfig.profileImage],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: cardConfig.pwa.themeColor,
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        style={{
          backgroundColor: "#0A0A0A",
          color: "#FFFFFF",
          minHeight: "100vh",
        }}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
