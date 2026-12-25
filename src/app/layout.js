import { SOCIAL } from "../lib/social";
import { Inter } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Providers } from "../lib/providers";

// Apple devices use their own San Francisco, the app's font. Everyone else gets
// Inter, its closest relative; without the preload Apple devices never fetch it.
const inter = Inter({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
  preload: false,
});

export const metadata = {
  metadataBase: new URL("https://loadzeta.com"),
  title: "LoadZeta - Know Your Loads. Track Your Earnings.",
  description:
    "Load parsing and income tracking for U.S. truckers. Parse loads in seconds, track loaded and deadhead miles, and know your real pay. 30 days free, no card.",
  keywords: ["trucking app", "load tracking", "owner operator", "company driver", "CPM calculator", "trucker income", "settlement", "deadhead miles", "rate confirmation parser", "trucker bookkeeping"],
  applicationName: "LoadZeta",
  authors: [{ name: "Load Zeta" }],
  alternates: {
    canonical: "https://loadzeta.com",
    languages: {
      en: "https://loadzeta.com",
      tr: "https://loadzeta.com/tr",
      es: "https://loadzeta.com/es",
      ru: "https://loadzeta.com/ru",
      "x-default": "https://loadzeta.com",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    title: "LoadZeta - Know Your Loads. Track Your Earnings.",
    description: "Load parsing & income tracking for U.S. truckers. 30 days free, no credit card required.",
    url: "https://loadzeta.com",
    siteName: "LoadZeta",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LoadZeta - Know Your Loads. Track Your Earnings.",
    description: "Load parsing & income tracking for U.S. truckers. 30 days free, no credit card required.",
  },
  icons: { icon: "/favicon.svg", apple: "/favicon.svg" },
  // Safari on iPhone and iPad pins its own banner at the top of every page:
  // "Get" opens the App Store page, "Open" once the app is installed. Other
  // browsers ignore the tag. Same id as APP_STORE_URL (src/lib/translations.js).
  itunes: { appId: "6798843515" },
};

// Structured data (JSON-LD) - helps Google render a rich result and understand
// the product + pricing. Pricing mirrors the live model.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "LoadZeta",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, iOS, Android",
  description:
    "Load parsing and income tracking for U.S. truck drivers - company drivers and owner-operators.",
  url: "https://loadzeta.com",
  offers: {
    "@type": "Offer",
    price: "5.99",
    priceCurrency: "USD",
    description: "30 days free, then $5.99/mo. No credit card required to start.",
  },
  publisher: {
    "@type": "Organization",
    name: "Load Zeta",
    url: "https://loadzeta.com",
    logo: "https://loadzeta.com/favicon.svg",
    sameAs: SOCIAL.map((s) => s.href),
  },
};

// Set the theme class before paint to avoid a flash. Default: light; the
// dark class is added only if the user has explicitly chosen dark.
const themeScript = `
(function(){try{var t=localStorage.getItem('lz_theme');if(t==='dark'){document.documentElement.classList.add('dark');}var seg=location.pathname.split('/')[1];if(['tr','es','ru'].indexOf(seg)>-1){document.documentElement.lang=seg;}else{var l=localStorage.getItem('lz_lang');if(l){document.documentElement.lang=l;}}}catch(e){}})();
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
