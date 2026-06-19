import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n/i18n-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cybertura.com"),
  title: {
    default: "CYBERTURA | Tu web profesional en días",
    template: "%s | CYBERTURA",
  },
  description:
    "CYBERTURA crea páginas web profesionales, rápidas y orientadas a conversión para negocios modernos.",
  keywords: [
    "CYBERTURA",
    "diseño web",
    "landing page",
    "desarrollo web",
    "páginas web",
    "Vercel",
    "Next.js",
  ],
  authors: [{ name: "CYBERTURA" }],
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://cybertura.com",
    siteName: "CYBERTURA",
    title: "CYBERTURA | Tu web profesional en días",
    description:
      "Páginas web profesionales, rápidas y orientadas a conversión para negocios modernos.",
  },
  twitter: {
    card: "summary_large_image",
    title: "CYBERTURA | Tu web profesional en días",
    description:
      "Páginas web profesionales, rápidas y orientadas a conversión para negocios modernos.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth`}>
      <body className="min-h-full bg-background text-text antialiased">
        <LanguageProvider>
          <Navbar />
          {children}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
