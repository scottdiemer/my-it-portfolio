import { siteConfig } from "@/lib/site-config";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  TrendingUp,
  Handshake,
  Package,
  BookOpen,
  Store,
  Monitor,
  ArrowRight,
} from "lucide-react";
import PortraitImage from "@/components/PortraitImage";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const expertise = [
  {
    icon: TrendingUp,
    title: "Brand Development",
    description:
      "Understanding how product positioning, retailer education and customer trust contribute to long-term brand success.",
  },
  {
    icon: Handshake,
    title: "Business Relationships",
    description:
      "Building lasting relationships with manufacturers, distributors, commercial accounts and independent retail customers.",
  },
  {
    icon: Package,
    title: "Purchasing & Distribution",
    description:
      "Evaluating product assortments, pricing, distribution channels and supplier partnerships from a retailer's perspective.",
  },
  {
    icon: BookOpen,
    title: "Product Education",
    description:
      "Helping customers make informed decisions through practical knowledge of pet nutrition, product differences and animal care.",
  },
  {
    icon: Store,
    title: "Retail Strategy",
    description:
      "Identifying opportunities through merchandising, category development, customer preferences and competitive positioning.",
  },
  {
    icon: Monitor,
    title: "Business Technology",
    description:
      "Recognizing opportunities to improve business operations through modern technology, better reporting and more informed decisions.",
  },
];

const caseStudies = [
  {
    category: "Brand Development",
    title: "Building Demand for Emerging Brands",
    description:
      "Introducing alternative pet food brands during industry supply disruptions and developing customer confidence through product education.",
    href: "/experience/#brand-development",
  },
  {
    category: "Customer Retention",
    title: "Maintaining Loyalty Through Change",
    description:
      "Successfully transitioning established customers to alternative products while maintaining their trust through informed recommendations.",
    href: "/experience/#customer-retention",
  },
  {
    category: "Distribution Strategy",
    title: "The Value of Strong Retail Partnerships",
    description:
      "Evaluating distributor relationships based on reliability, communication, pricing and the support provided to independent retailers.",
    href: "/experience/#distribution",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-forest text-white">
        <div className="site-container grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Experience. Knowledge. Relationships.
            </p>

            <h1 className="text-4xl leading-tight text-white sm:text-5xl">
              A Retailer&apos;s Perspective.
              <span className="mt-2 block text-gold">
                A Manufacturer&apos;s Advantage.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
              Bringing over three decades of independent pet retail, purchasing,
              product knowledge and business relationships to the manufacturer
              and distribution side of the pet industry.
            </p>

            <div className="mt-7 flex flex-wrap gap-4">
              <Link
                href="/experience/"
                className="rounded-md bg-cream px-6 py-3 text-sm font-semibold text-forest hover:bg-white"
              >
                Explore My Experience
              </Link>

              <Link
                href="/contact/"
                className="rounded-md border border-white/40 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Let&apos;s Connect
              </Link>
            </div>
          </div>

          <div className="relative mx-auto aspect-5/4 w-full max-w-lg overflow-hidden rounded-xl border-2 border-gold shadow-xl">
            <PortraitImage
              src="/images/personal/scott-portrait.webp"
              alt="Scott Diemer, pet industry professional based in Central Florida"
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 639px) calc(100vw - 40px), 512px"
              className="object-cover object-[center_8%]"
            />
          </div>
        </div>
      </section>

      {/* Experience Highlights */}
      <section className="border-b border-forest/10 bg-cream">
        <div className="site-container grid gap-6 py-7 text-center md:grid-cols-3">
          <div>
            <div className="font-display text-4xl font-semibold text-forest">
              33+
            </div>
            <p className="mt-1 text-sm text-sage">
              Years of Industry Experience
            </p>
          </div>

          <div className="md:border-x md:border-forest/15">
            <div className="font-display text-4xl font-semibold text-forest">
              B2B &amp; B2C
            </div>
            <p className="mt-1 text-sm text-sage">
              Business &amp; Customer Relationships
            </p>
          </div>

          <div>
            <div className="font-display text-4xl font-semibold text-forest">
              Florida
            </div>
            <p className="mt-1 text-sm text-sage">Based in Central Florida</p>
          </div>
        </div>
      </section>

      {/* Professional Introduction */}
      <section className="bg-white py-12 md:py-16">
        <div className="site-container grid items-center gap-10 lg:grid-cols-2">
          <div className="relative aspect-3/2 overflow-hidden rounded-xl shadow-md">
            <Image
              src="/images/industry/independent-pet-retail.webp"
              alt="Illustrative independent pet specialty retailer with organized pet food shelves, treats and accessories"
              fill
              sizes="(max-width: 1023px) 90vw, 550px"
              className="object-cover"
            />
          </div>

          <div>
            <p className="section-label">About Me</p>

            <h2 className="mt-3 text-3xl leading-tight sm:text-4xl">
              Understanding the Business Behind the Brand
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-charcoal">
              <p>
                My career in the pet industry began more than three decades ago
                at Farm City, a family-owned independent pet food and animal
                feed retailer in Central Florida.
              </p>

              <p>
                Throughout my career, I&apos;ve worked directly with
                manufacturers, distributors, sales representatives and
                customers. My responsibilities have included purchasing, product
                selection, customer education, merchandising and day-to-day
                business operations.
              </p>

              <p>
                That experience has given me a firsthand understanding of what
                retailers need from their manufacturer and distributor partners,
                and what it takes to build lasting demand for a brand.
              </p>
            </div>

            <Link
              href="/about/"
              className="mt-5 inline-flex items-center gap-2 font-semibold text-sage hover:text-forest"
            >
              More About My Background
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Core Expertise */}
      <section className="bg-cream py-12 md:py-16">
        <div className="site-container">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="section-label">Core Expertise</p>

            <h2 className="mt-3 text-3xl sm:text-4xl">
              Experience That Extends Beyond Retail
            </h2>

            <p className="mt-4 text-charcoal/80">
              A practical understanding of the relationships, products and
              business decisions that drive the independent pet industry.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {expertise.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="rounded-lg border border-forest/10 bg-white p-6 transition-shadow hover:shadow-md"
                >
                  <div className="inline-flex rounded-lg bg-cream p-3 text-sage">
                    <Icon size={27} strokeWidth={1.6} aria-hidden="true" />
                  </div>

                  <h3 className="mt-4 text-xl">{item.title}</h3>

                  <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experience in Action */}
      <section className="bg-white py-12 md:py-16">
        <div className="site-container">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="section-label">Experience in Action</p>

            <h2 className="mt-3 text-3xl sm:text-4xl">
              Real-World Business Experience
            </h2>

            <p className="mt-4 text-charcoal/80">
              Practical experience gained through decades of independent retail
              operations, customer relationships and business decisions.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((study) => (
              <article
                key={study.title}
                className="flex flex-col rounded-lg border border-forest/10 bg-cream p-7"
              >
                <div className="mb-5 h-1 w-12 bg-gold" />

                <p className="text-xs font-semibold uppercase tracking-wider text-sage">
                  {study.category}
                </p>

                <h3 className="mt-3 text-2xl leading-snug">{study.title}</h3>

                <p className="mt-4 grow text-sm leading-relaxed text-charcoal/80">
                  {study.description}
                </p>

                <Link
                  href={study.href}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-sage hover:text-forest"
                >
                  Explore Experience
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Philosophy */}
      <section className="bg-forest py-14 text-white md:py-16">
        <div className="site-container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold">
              My Approach
            </p>

            <blockquote className="mt-5 font-display text-3xl leading-relaxed text-white sm:text-4xl">
              Getting a product onto the shelf is only the beginning. Building
              lasting demand is what makes a brand successful.
            </blockquote>

            <div className="mx-auto my-6 h-1 w-16 bg-gold" />

            <p className="text-white/80">
              Successful partnerships are built through reliability, product
              knowledge, communication and a genuine understanding of the
              customer&apos;s business.
            </p>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-cream py-12 md:py-16">
        <div className="site-container text-center">
          <h2 className="text-3xl">Let&apos;s Connect</h2>

          <p className="mx-auto mt-4 max-w-xl text-charcoal/80">
            I&apos;m always interested in connecting with pet industry
            professionals, manufacturers and distributors who value strong
            relationships and independent retail.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <Link href="/contact/" className="btn-primary">
              Get in Touch
            </Link>

            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
