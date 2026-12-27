import "./globals.css";
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Script from "next/script";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { defaultOpenGraph, defaultTwitter } from "../lib/social-metadata";
import JsonLd from "@/components/JsonLd";
import { createWebsiteSchema } from "@/lib/structured-data";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://scottdiemer.com"),

  title: {
    default: "Scott Diemer | Pet Industry Professional",
    template: "%s | Scott Diemer",
  },

  description:
    "Pet industry professional with over three decades of experience in independent retail, purchasing, brand development, product education and business relationships.",

  authors: [{ name: "Scott Diemer" }],

  openGraph: {
    ...defaultOpenGraph,
    title: "Scott Diemer | Pet Industry Professional",
    description:
      "A retailer's perspective. A manufacturer's advantage. Over three decades of hands-on pet industry experience.",
    url: "https://scottdiemer.com",
    type: "website",
  },

  twitter: {
    ...defaultTwitter,
    title: "Scott Diemer | Pet Industry Professional",
    description:
      "Independent retail expertise, pet industry experience and business relationships.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${playfair.variable}`}
    >
      <body className="min-h-screen flex flex-col">
        <JsonLd data={createWebsiteSchema()} />

        {/* Production Analytics */}
        {process.env.NODE_ENV === "production" && (
          <Script
            src="https://cloud.umami.is/script.js"
            data-website-id="7420e08c-9fdc-47dd-9452-d683df642cb4"
            strategy="afterInteractive"
          />
        )}

        {/* Accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-4"
        >
          Skip to content
        </a>

        <Header />

        <main id="main-content" className="grow">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
