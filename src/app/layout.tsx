import type { Metadata } from "next";
import { Caveat_Brush, Oswald, Outfit, Syncopate, Syne } from "next/font/google";
import JsonLd from "@/components/JsonLd";
import { ThemeProvider } from "@/components/ThemeProvider";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const caveatBrush = Caveat_Brush({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["400"],
});

const syncopate = Syncopate({
  variable: "--font-hero",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const syne = Syne({
  variable: "--font-premium",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "BLT Yapı & Emlak | Tokat Emlak, Anahtar Teslim Villa & Güçlendirme",
    template: "%s | BLT Yapı & Emlak",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "BLT Emlak Tokat",
    "Tokat emlak",
    "Tokat köy evi",
    "Tokat hobi bahçesi",
    "Tokat satılık daire",
    "Tokat kiralık",
    "Tokat arsa",
    "Tokat satılık ev",
    "sahibinden Tokat",
    "Tokat emlak ofisi",
  ],
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "BLT Emlak Tokat | Köy Evleri, Hobi Bahçeleri & Emlak İlanları",
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "tr_TR",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "BLT Emlak Tokat - Köy evleri ve hobi bahçeleri emlak ilanları",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BLT Emlak Tokat | Köy Evleri & Hobi Bahçeleri",
    description: SITE_DESCRIPTION,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "real estate",
};

const themeScript = `
(function() {
  try {
    var t = localStorage.getItem('blt-theme');
    document.documentElement.setAttribute('data-theme', t === 'light' ? 'light' : 'dark');
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      data-theme="dark"
      suppressHydrationWarning
      className={`${outfit.variable} ${oswald.variable} ${caveatBrush.variable} ${syncopate.variable} ${syne.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>{children}</ThemeProvider>
        <JsonLd />
      </body>
    </html>
  );
}
