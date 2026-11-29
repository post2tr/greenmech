import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Rajdhani, DM_Sans, Bebas_Neue, Share_Tech_Mono } from "next/font/google";
import {
  CAPABILITIES,
  CONTACT_INFO,
  FOUNDED_YEAR,
  SITE_DESC,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  SOCIAL_LINKS,
} from "@/data/siteData";
import "./globals.css";

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-rajdhani",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas-neue",
  display: "swap",
});

const shareTechMono = Share_Tech_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-share-tech-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESC,
  keywords: [
    "CNC machining Coimbatore",
    "VMC machining Tamil Nadu",
    "precision machining Coimbatore",
    "surface grinding Coimbatore",
    "CNC turning machined parts",
    "aerospace components",
    "oil gas components",
    "ISO 9001 certified machining",
    "GreenMech Automation",
    "VMC machined parts Coimbatore",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESC,
  },
};

const LD_JSON = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: SITE_NAME,
  foundingDate: String(FOUNDED_YEAR),
  description: SITE_DESC,
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/greenmech-logo-512.png`,
    width: 512,
    height: 512,
  },
  image: `${SITE_URL}/opengraph-image`,
  telephone: CONTACT_INFO.phones.map((p) => p.schema),
  email: CONTACT_INFO.email,
  taxID: CONTACT_INFO.gstin,
  address: {
    "@type": "PostalAddress",
    streetAddress: CONTACT_INFO.streetAddress,
    addressLocality: CONTACT_INFO.addressLocality,
    addressRegion: CONTACT_INFO.addressRegion,
    postalCode: CONTACT_INFO.postalCode,
    addressCountry: CONTACT_INFO.addressCountry,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: CONTACT_INFO.geo.latitude,
    longitude: CONTACT_INFO.geo.longitude,
  },
  hasMap: CONTACT_INFO.googleMapsUrl,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  areaServed: { "@type": "Country", name: "India" },
  sameAs: SOCIAL_LINKS.filter((s) => s.id !== "whatsapp").map((s) => s.href),
  knowsAbout: [
    "CNC Machining",
    "VMC Machining",
    "Surface Grinding",
    "Heavy Rough Milling",
    "M1TR DRO Milling",
    "Precision Engineering",
    "Aerospace Components",
    "Oil & Gas Components",
  ],
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "certification",
    name: "ISO 9001",
    recognizedBy: { "@type": "Organization", name: "TUV India" },
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Precision Machining Services",
    itemListElement: CAPABILITIES.map((cap) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: cap.name,
        description: cap.desc,
        url: `${SITE_URL}/services/${cap.slug}`,
      },
    })),
  },
};

const GTM_ID = "GTM-PR2R46KH";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${rajdhani.variable} ${dmSans.variable} ${bebasNeue.variable} ${shareTechMono.variable}`}
    >
      <body className="antialiased" suppressHydrationWarning>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Script id="gtm-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        <Script
          id="gtm-script"
          src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
          strategy="afterInteractive"
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-[#F47920] focus:text-[#071523] focus:font-bold focus:text-sm focus:shadow-xl"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_JSON) }}
        />
        {children}
      </body>
    </html>
  );
}
