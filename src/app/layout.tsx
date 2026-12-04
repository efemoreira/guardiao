import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SITE_NAME, SITE_URL } from "@/lib/siteMetadata";
import GoogleAnalytics from "@/components/common/GoogleAnalytics";
import CookieConsentBanner from "@/components/shared/CookieConsentBanner";
import ScrollDepthTracker from "@/components/shared/ScrollDepthTracker";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" dir="ltr">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded focus:bg-white focus:p-4 focus:text-secondary">Pular para o conteúdo</a>
        <GoogleAnalytics />
        <CookieConsentBanner />
        <ScrollDepthTracker />
        {children}
      </body>
    </html>
  );
}
