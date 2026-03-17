import type { Metadata } from "next";
import { Playfair_Display, Source_Serif_4 } from "next/font/google";
import AnnouncementBanner from "@/components/home/AnnouncementBanner";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ScalpPro Massager",
    template: "%s | ScalpPro",
  },
  description:
    "El masajeador de cuero cabelludo definitivo. Estimula la circulación, reduce el estrés y promueve el crecimiento del cabello.",
  icons: {
    icon:  "/images/logo.png",
    apple: "/images/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${playfair.variable} ${sourceSerif.variable}`}>
      <body className="antialiased bg-cream text-ink font-body">
        <AnnouncementBanner />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
