import type { Metadata } from "next";
import { Inter, Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import CalculatorScroll from "@/components/calculator-scroll";
import SiteChrome from "@/components/site-chrome";
import CookieKoekje from "@/components/cookie-koekje";
import JsonLd from "@/components/json-ld";
import ExitPopup from "@/components/exit-popup";
import { SITE, bedrijfSchema, websiteSchema } from "@/lib/seo";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "MOS-X | Dakontmossing en dakcoating in Vlaanderen",
    template: "%s | MOS-X",
  },
  description:
    "MOS-X ontmost, reinigt en coat daken in Antwerpen, Vlaams-Brabant en Limburg. Gratis plaatsbezoek, vaste prijs vooraf en 10 jaar garantie op coating.",
  applicationName: "MOS-X",
  icons: {
    icon: "/images/Favicon Mos-x.png",
    shortcut: "/images/Favicon Mos-x.png",
    apple: "/images/Favicon Mos-x.png",
  },
  openGraph: {
    siteName: "MOS-X",
    title: "MOS-X | Dakontmossing en dakcoating in Vlaanderen",
    description: "Je dak opnieuw proper en beschermd. Dakontmossing, dakcoating en dakonderhoud door MOS-X.",
    type: "website",
    locale: "nl_BE",
    url: SITE,
    images: [{ url: "/images/16.JPEG", alt: "Een verzorgd dak na de werken van MOS-X" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="nl" className={`${inter.variable} ${montserrat.variable} ${playfair.variable}`}>
      <body className="antialiased" style={{ overflowX: "clip" }}>
        <JsonLd data={[bedrijfSchema, websiteSchema]} />
        {children}
        <CalculatorScroll />
        {/* Bezoekers tellen in Beavr (zonder cookies, zonder IP-adres) */}
        <Script src="https://app.beavr.be/stats.js" data-key="in_908Bq5cIovRHuq3g531bEQ" strategy="afterInteractive" />
        <SiteChrome>
        <ExitPopup />
        <CookieKoekje />
        <div>
          <a
            href="https://wa.me/32468352869"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat via WhatsApp"
            className="whatsapp-fab"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
          </a>
        </div>
        </SiteChrome>
      </body>
    </html>
  );
}
