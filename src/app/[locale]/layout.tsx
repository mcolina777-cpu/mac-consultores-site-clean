import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "../globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getDictionary } from "@/i18n/getDictionary";
import WhatsAppFloatButton from "@/components/WhatsAppFloatButton";
import TouchActiveEnabler from "@/components/TouchActiveEnabler";
import { BASE_URL } from "@/lib/site";
import { CONTACT_EMAIL } from "@/lib/constants";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: "Mac Consultores Jurídicos & Asociados | Excelencia Legal",
  description: "Firma boutique en Caracas especializada en litigio penal de alta complejidad, derecho constitucional y compliance corporativo preventivo.",
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/assets/mac/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/assets/mac/mac-icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/assets/mac/apple-touch-icon.png" },
    ],
  },
};

export function generateStaticParams() {
  return [{ locale: 'es' }, { locale: 'en' }];
}


export default async function RootLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>
}>) {
  const { locale } = await params;
  const dict = await getDictionary(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: "Mac Consultores Jurídicos & Asociados",
    url: BASE_URL,
    email: CONTACT_EMAIL,
    inLanguage: ["es", "en"],
  };

  return (
    <html lang={locale} className={`${cormorantGaramond.variable} ${inter.variable}`}>
      <body className="page-firma">
        <a href="#contenido-principal" className="skip-link">
          {locale === "en" ? "Skip to main content" : "Saltar al contenido principal"}
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar dict={dict.nav} locale={locale} />
        {children}
        <Footer dict={dict} locale={locale} />
        <WhatsAppFloatButton locale={locale} />
        <TouchActiveEnabler />
      </body>
    </html>
  );
}
