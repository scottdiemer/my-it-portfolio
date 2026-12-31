import { siteConfig } from "@/lib/site-config";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/15 bg-forest text-white">
      <div className="site-container py-8 md:py-12">
        <div className="grid gap-6 md:grid-cols-3 md:gap-8">
          {/* Branding */}
          <div>
            <div className="font-display text-2xl font-semibold">
              {siteConfig.name}
            </div>

            <p className="mt-2 text-sm text-white/70">
              {siteConfig.title}
            </p>

            <p className="mt-1 text-sm text-white/70">Central Florida</p>
          </div>

          {/* Explore */}
          <nav aria-label="Footer navigation">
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
          </nav>

          {/* Connect */}
          <div>
            <div className="mb-3 text-sm font-semibold uppercase tracking-wider text-gold">
              Connect
            </div>

            <div className="flex flex-col gap-2 text-sm text-white/80">
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                LinkedIn
              </a>

              <a
                href={`mailto:${siteConfig.email}`}
                className="hover:text-white"
              >
                Email Me
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-6 border-t border-white/20 pt-5 text-xs text-white/60 md:mt-10 md:pt-6">
          &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
