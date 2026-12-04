import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import RevealObserver from "./components/RevealObserver";

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const siteUrl = "https://nextwisdomtech.com";

// Runs before first paint: applies the saved theme (or the OS preference) so the page never flashes the wrong theme.
const themeScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.dataset.theme=t}catch(e){d.dataset.theme='light'}d.classList.add('js')})();`;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f5f6" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0e13" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Nextwisdom Tech - Smart Solutions, Smarter Tomorrow",
    template: "%s | Nextwisdom Tech",
  },
  description:
    "Nextwisdom Tech is a software studio in Bangalore, India, delivering web development, mobile apps, AI solutions, and digital transformation services.",
  keywords: [
    "software company Bangalore",
    "web development India",
    "mobile app development",
    "AI solutions",
    "digital transformation",
    "IT company Karnataka",
    "Nextwisdom Tech",
  ],
  authors: [{ name: "Nextwisdom Tech", url: siteUrl }],
  creator: "Nextwisdom Tech",
  publisher: "Nextwisdom Tech",
  icons: {
    icon: "/icon.png",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Nextwisdom Tech",
    title: "Nextwisdom Tech - Smart Solutions, Smarter Tomorrow",
    description:
      "Leading software company delivering innovative web, mobile, AI, and cloud solutions that drive business growth and digital transformation.",
    images: [
      {
        url: "/logo.png",
        width: 1024,
        height: 1024,
        alt: "Nextwisdom Tech",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Nextwisdom Tech - Smart Solutions, Smarter Tomorrow",
    description:
      "Leading software company delivering innovative web, mobile, AI, and cloud solutions.",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Nextwisdom Tech",
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    description:
      "Software studio in Bangalore, India, delivering web development, mobile apps, AI solutions, and digital transformation services.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Brookefield",
      addressLocality: "Bangalore",
      addressRegion: "Karnataka",
      postalCode: "560048",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-8630211986",
      contactType: "customer service",
      email: "info@nextwisdomtech.com",
      availableLanguage: ["English", "Hindi"],
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
    },
    sameAs: [],
  };

  return (
    <html lang="en" suppressHydrationWarning className={`${schibsted.variable} ${plexMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main id="main" style={{ minHeight: "60vh" }}>
          {children}
        </main>
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
