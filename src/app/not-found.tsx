import Link from "next/link";
import { House, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center bg-cream py-16 md:py-24">
      <div className="site-container text-center">
        <div className="mx-auto max-w-2xl">
          <p
            className="mb-4 font-display text-7xl font-semibold text-sage sm:text-8xl md:text-9xl"
            aria-hidden="true"
          >
            404
          </p>

          <h1 className="mb-6 text-4xl sm:text-5xl">Page Not Found</h1>

          <p className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-charcoal/80">
            The page you&apos;re looking for may have been moved, renamed or no
            longer exists. You can return to the homepage or explore my
            professional experience.
          </p>

          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/"
              className="btn-primary inline-flex items-center justify-center gap-2"
            >
              <House className="size-5" aria-hidden="true" />
              Back to Home
            </Link>

            <Link
              href="/experience/"
              className="btn-secondary inline-flex items-center justify-center gap-2"
            >
              View My Experience
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
