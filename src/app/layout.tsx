import type { Metadata, Viewport } from "next";
import { Outfit, Inter, Barlow } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/data/site";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-heading-src",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body-src",
  display: "swap",
});

// Heavy display face for the homepage hero headline and uppercase UI labels.
const barlow = Barlow({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display-src",
  display: "swap",
});

export const metadata: Metadata = {
  // Internal review copy: keep it out of search results.
  robots: { index: false, follow: false },
  metadataBase: new URL(site.url),
  title: {
    default: "BANFF Tyres | The BANFF tyre range",
    template: "%s | BANFF Tyres",
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_AU",
    url: "/",
    title: "BANFF Tyres",
    description: site.description,
    images: [
      {
        url: site.ogImage.src,
        width: site.ogImage.width,
        height: site.ogImage.height,
        alt: site.ogImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BANFF Tyres",
    description: site.description,
    images: [site.ogImage.src],
  },
};

export const viewport: Viewport = {
  themeColor: "#081627",
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/logo.png`,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-AU"
      data-scroll-behavior="smooth"
      className={`${outfit.variable} ${inter.variable} ${barlow.variable}`}
    >
      <body className="flex min-h-screen flex-col overflow-x-clip font-body">
        <a
          href="#main"
          className="sr-only z-[60] rounded-md bg-white px-4 py-2 text-sm font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </body>
    </html>
  );
}
