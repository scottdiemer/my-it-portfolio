import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t boarder-white/15 bg-forest text-white">
      <div className="site-container py-8 md:py-12">
        <div className="grid gap-6 md:grid-cols-3 md:gap-8">
          {/* Branding */}
          <div>
            <div className="font-display text-2xl font-semibold">
              Scott Diemer
            </div>

            <p className="mt-2 text-sm text-white/70">
              Pet Industry Professional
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

        {/* Copyright */}
        <div className="mt-6 border-t border-white/20 pt-5 text-xs text-white/60 md:mt-10 md:pt-6">
          &copy; {new Date().getFullYear()} Scott Diemer. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
