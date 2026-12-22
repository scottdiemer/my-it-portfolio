import "./globals.css";
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Link from "next/link";
import Script from "next/script";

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
    title: "Scott Diemer | Pet Industry Professional",
    description:
      "A retailer's perspective. A manufacturer's advantage. Over three decades of hands-on pet industry experience.",
    url: "https://scottdiemer.com",
    siteName: "Scott Diemer",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Scott Diemer | Pet Industry Professional",
    description:
      "Independent retail expertise, pet industry experience and business relationships.",
  },
};

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about/" },
  { name: "Experience", href: "/experience/" },
  { name: "Insights", href: "/insights/" },
  { name: "Contact", href: "/contact/" },
];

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
        {process.env.NODE_ENV === "production" && (
          <Script
            src="https://cloud.umami.is/script.js"
            data-website-id="7420e08c-9fdc-47dd-9452-d683df642cb4"
            strategy="afterInteractive"
          />
        )}

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-4"
        >
          Skip to content
        </a>

        {/* Header */}
        <header className="sticky top-0 z-40 border-b border-forest/10 bg-white/95 backdrop-blur">
          <div className="site-container flex flex-col gap-4 py-5 md:flex-row md:items-center md:justify-between">
            <Link href="/" className="group">
              <div className="font-display text-2xl font-bold text-forest">
                Scott Diemer
              </div>

              <div className="text-[10px] font-medium uppercase tracking-[0.18em] text-sage">
                Pet Industry Professional
              </div>
            </Link>

            <nav
              aria-label="Main navigation"
              className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-charcoal"
            >
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hover:text-sage"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>
        </header>

        {/* Main content */}
        <main id="main-content" className="flex-grow">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-forest text-white">
          <div className="site-container py-12">
            <div className="grid gap-8 md:grid-cols-3">
              <div>
                <div className="font-display text-2xl font-semibold">
                  Scott Diemer
                </div>

                <p className="mt-2 text-sm text-white/70">
                  Pet Industry Professional
                </p>

                <p className="mt-1 text-sm text-white/70">Central Florida</p>
              </div>

              <div>
                <div className="mb-3 text-sm font-semibold uppercase tracking-wider text-gold">
                  Explore
                </div>

                <div className="flex flex-col gap-2 text-sm text-white/80">
                  <Link href="/about/" className="hover:text-white">
                    About Me
                  </Link>

                  <Link href="/experience/" className="hover:text-white">
                    Industry Experience
                  </Link>

                  <Link href="/insights/" className="hover:text-white">
                    Industry Insights
                  </Link>

                  <Link href="/technology/" className="hover:text-white">
                    Technology
                  </Link>
                </div>
              </div>

              <div>
                <div className="mb-3 text-sm font-semibold uppercase tracking-wider text-gold">
                  Connect
                </div>

                <div className="flex flex-col gap-2 text-sm text-white/80">
                  <a
                    href="https://www.linkedin.com/in/scott-diemer-6b76241b8/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    LinkedIn
                  </a>

                  <a
                    href="mailto:scott@scottdiemer.com"
                    className="hover:text-white"
                  >
                    Email Me
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-10 border-t border-white/20 pt-6 text-xs text-white/60">
              &copy; {new Date().getFullYear()} Scott Diemer. All rights
              reserved.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
