import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Albert_Sans } from "next/font/google";
import { doctor } from "@/data";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import CookieConsentBanner from "@/components/CookieConsentBanner";
import BrandMotifDefs from "@/components/BrandMotifDefs";
import Header from "@/components/Header";
import HeaderHeightVar from "@/components/HeaderHeightVar";
import Footer from "@/components/Footer";
import StickyBottomNav from "@/components/StickyBottomNav";
import FloatingButtons from "@/components/FloatingButtons";
import "./globals.css";

const display = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});
const body = Albert_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: `${doctor.name} — ${doctor.specialty} en ${doctor.city}`,
    template: `%s | ${doctor.name}`,
  },
  description: `${doctor.name}, ${doctor.specialistTitle}. Medicina estética facial y corporal en ${doctor.city}.`,
  openGraph: {
    title: `${doctor.name} — ${doctor.specialty} en ${doctor.city}`,
    description: doctor.bio,
    locale: "es_MX",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1f3b32",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${display.variable} ${body.variable}`}>
      <body className="pb-16 md:pb-0">
        <GoogleAnalytics />
        <BrandMotifDefs />
        <HeaderHeightVar />
        <Header />
        {children}
        <Footer />
        <FloatingButtons />
        <StickyBottomNav />
        <CookieConsentBanner />
      </body>
    </html>
  );
}
