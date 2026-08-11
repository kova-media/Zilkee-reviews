import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";

import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { JsonLd } from "@/components/json-ld";
import { ProductCta } from "@/components/product-cta";
import { company } from "@content/company";
import { navigation } from "@content/navigation";
import { seo } from "@content/seo";
import { buildGraph, organizationSchema, websiteSchema } from "@/lib/schema";

import "./globals.css";

/* Self-hosted by next/font — no runtime request to Google, and the
   fallback metrics are matched so there is no layout shift on swap. */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: seo.defaultTitle,
    template: seo.titleTemplate,
  },
  description: seo.description,
  applicationName: company.siteName,
  authors: [{ name: company.legalName, url: company.storeUrl }],
  creator: company.legalName,
  publisher: company.legalName,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: company.siteName,
    locale: company.locale,
    url: company.url,
    title: seo.defaultTitle,
    description: seo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: seo.defaultTitle,
    description: seo.description,
  },
  category: seo.keywordsCategory,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const graph = buildGraph([organizationSchema(), websiteSchema()]);

  return (
    <html lang={company.language} className={`${inter.variable} ${poppins.variable}`}>
      <body className="min-h-dvh bg-canvas antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          {navigation.skipToContent}
        </a>

        <Navbar />

        {/* No top offset: the header is fixed and transparent, and each
            page's opening section carries its own clearance so the hero
            can sit underneath it. */}
        <main id="main">{children}</main>

        {/* Rendered here rather than per page, so every route ends with
            the same way back to the product and none can carry two. */}
        <ProductCta />

        <Footer />
        <JsonLd graph={graph} />
      </body>
    </html>
  );
}
