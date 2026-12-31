import { siteConfig } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/social-metadata";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Handshake, BookOpen, TrendingUp } from "lucide-react";
import PortraitImage from "@/components/PortraitImage";

export const metadata = createPageMetadata({
  title: "About Me",
  description:
    "Learn about Scott Diemer's 33 years of pet and animal industry experience, independent retail background, business philosophy and professional journey.",
  path: "/about/",
  socialDescription:
    "Discover my professional journey, independent retail experience and business philosophy.",
});

const principles = [
  {
    icon: Handshake,
    title: "Relationships Matter",
    description:
      "Strong business relationships are built through reliability, communication and a genuine understanding of what your customers need.",
  },
  {
    icon: BookOpen,
    title: "Knowledge Builds Confidence",
    description:
      "Educated retail employees make better recommendations, build customer trust and help manufacturers establish lasting demand for their products.",
  },
  {
    icon: TrendingUp,
    title: "Success Should Be Mutual",
    description:
      "The strongest partnerships are those where manufacturers, distributors and retailers work together toward sustainable growth.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Page Introduction */}
      <section className="bg-forest text-white">
        <div className="site-container py-12 text-center md:py-16">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            About Me
          </p>

          <h1 className="font-display text-4xl leading-tight text-white sm:text-5xl">
            Experience That Goes
            <span className="mt-2 block text-gold">Beyond the Shelf.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
            More than three decades of working with customers, manufacturers and
            distributors have shaped how I understand the pet and animal
            industry.
          </p>
        </div>
      </section>

      {/* Professional Journey */}
      <section className="bg-white py-9 sm:py-12 md:py-16">
        <div className="site-container grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="section-label mb-3">My Professional Journey</p>

            <h2 className="text-3xl leading-tight md:text-4xl">
              Three Decades in the Pet and Animal Industry
            </h2>

            <div className="mt-6 space-y-4 text-charcoal/85">
              <p>
                My journey in the pet and animal industry began in 1993 while I
                was still in high school. Through my school&apos;s DECA program,
                I worked half days at Farm City, our family-owned independent
                pet food and animal feed business in Central Florida.
              </p>

              <p>
                I started at our Orlando location before transferring to our
                Apopka store, where I worked into my early twenties and began
                taking on responsibilities in pet food purchasing. I eventually
                returned to the Orlando location, where my responsibilities
                continued to grow into retail management, purchasing and overall
                business operations.
              </p>

              <p>
                As my career progressed, I assumed responsibility for all pet
                food purchasing, along with product selection, inventory
                management, merchandising, employee training and commercial
                customer relationships.
              </p>

              <p>
                Working in an independent business has given me exposure to
                nearly every aspect of retail. My experience extends beyond
                companion animals to equine nutrition, livestock feed and
                agricultural products.
              </p>

              <p>
                I've worked directly with manufacturer representatives and
                distributors, attended industry trade shows and helped customers
                navigate an increasingly competitive and complex product
                marketplace.
              </p>
            </div>
          </div>

          <figure>
            <div className="relative aspect-3/2 overflow-hidden rounded-xl shadow-md">
              <Image
                src="/images/industry/animal-feed-warehouse.webp"
                alt="Illustrative independent animal feed warehouse with equine and livestock feed stacked on pallets"
                fill
                sizes="(max-width: 1023px) 90vw, 550px"
                className="object-cover"
              />
            </div>

            <figcaption className="mt-3 text-xs text-sage">
              Illustrative image of an independent animal feed retail
              environment.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Business Philosophy */}
      <section className="bg-cream py-9 sm:py-12 md:py-16">
        <div className="site-container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-label mb-3">My Business Philosophy</p>

            <h2 className="text-3xl md:text-4xl">What Retail Has Taught Me</h2>

            <p className="mt-4 text-charcoal/80">
              Working on the retail side of the industry has given me a
              firsthand understanding of what makes manufacturer and distributor
              partnerships successful.
            </p>
          </div>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((principle) => {
              const Icon = principle.icon;

              return (
                <article
                  key={principle.title}
                  className="rounded-lg border border-forest/10 bg-white p-6 sm:last:col-span-2 lg:last:col-span-1"
                >
                  <div className="mb-5 inline-flex rounded-lg bg-cream p-3 text-sage">
                    <Icon size={28} strokeWidth={1.6} aria-hidden="true" />
                  </div>

                  <h3 className="text-xl">{principle.title}</h3>

                  <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
                    {principle.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Career Transition */}
      <section className="bg-white py-9 sm:py-12 md:py-16">
        <div className="site-container">
          <div className="mx-auto max-w-3xl">
            <p className="section-label mb-3">Looking Ahead</p>

            <h2 className="text-3xl md:text-4xl">
              A New Chapter in a Familiar Industry
            </h2>

            <div className="mt-6 space-y-4 text-charcoal/85">
              <p>
                With my father approaching retirement and our family business
                preparing to close, I'm looking forward to bringing my
                experience to the manufacturer or distribution side of the pet
                industry.
              </p>

              <p>
                I see this transition as an opportunity to apply what I've
                learned from decades of working directly with retailers,
                customers, sales representatives and distributors.
              </p>

              <p>
                Having spent years making purchasing decisions and evaluating
                products from a retailer's perspective, I understand the
                challenges independent businesses face and the support they need
                from their industry partners.
              </p>

              <p>
                I'm particularly interested in opportunities involving account
                management, territory sales, business development and brand
                growth.
              </p>
            </div>

            <div className="mt-8 border-l-4 border-gold bg-cream p-5 sm:p-7">
              <blockquote className="font-display text-xl leading-relaxed text-forest sm:text-2xl">
                My goal is to help brands succeed by understanding the
                businesses and people responsible for bringing their products to
                customers.
              </blockquote>
            </div>

            <Link
              href="/experience/"
              className="mt-7 inline-flex items-center gap-2 font-semibold text-sage hover:text-forest"
            >
              Explore My Industry Experience
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="border-y border-forest/10 bg-cream py-9 sm:py-12 md:py-16">
        <div className="site-container">
          <div className="mx-auto max-w-3xl">
            <p className="section-label mb-3">Continuous Learning</p>

            <h2 className="text-3xl md:text-4xl">
              Combining Experience with Technology
            </h2>

            <div className="mt-6 space-y-4 text-charcoal/85">
              <p>
                In addition to my industry experience, I've maintained a
                longstanding interest in technology and how it can improve
                everyday business operations.
              </p>

              <p>
                My background includes computer programming, website
                development, business systems and technical troubleshooting.
                I've also pursued additional learning in IT support and
                Salesforce.
              </p>

              <p>
                I believe technology should support business relationships
                rather than replace them. The right tools can help sales
                professionals stay organized, communicate effectively and better
                understand their customers.
              </p>
            </div>

            <Link
              href="/technology/"
              className="mt-6 inline-flex items-center gap-2 font-semibold text-sage hover:text-forest"
            >
              Learn About My Technology Background
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Personal Introduction */}
      <section className="bg-white py-9 sm:py-12 md:py-16">
        <div className="site-container grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <figure className="mx-auto w-full max-w-sm">
            <div className="relative aspect-4/5 overflow-hidden rounded-xl border-2 border-gold shadow-md">
              <PortraitImage
                src="/images/personal/scott-and-summer.webp"
                alt="Portrait of Scott Diemer with his Boston Terrier, Summer"
                fill
                sizes="(max-width: 639px) 90vw, 384px"
                className="object-cover"
              />
            </div>

            <figcaption className="mt-3 text-center text-xs text-sage">
              Summer and me. AI-assisted portrait based on personal photographs.
            </figcaption>
          </figure>

          <div>
            <p className="section-label mb-3">Beyond the Business</p>

            <h2 className="text-3xl md:text-4xl">More Than a Profession</h2>

            <div className="mt-6 space-y-4 text-charcoal/85">
              <p>
                Outside of work, I enjoy spending time with my family, exploring
                Florida's outdoors and camping with Summer, my Boston Terrier.
              </p>

              <p>
                Being a pet owner gives me another perspective on the industry
                I've worked in for most of my life. Like the customers I've
                helped over the years, I want to make informed decisions about
                the products I choose for my own dog.
              </p>

              <p>
                That personal connection is one of the reasons I'm excited to
                continue my career in the pet industry. Behind every product is
                a customer who wants what's best for their animal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-forest py-10 text-white sm:py-14 md:py-16">
        <div className="site-container text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Let's Connect
          </p>

          <h2 className="text-3xl text-white md:text-4xl">
            Building the Next Chapter
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-white/85">
            I'm interested in connecting with manufacturers, distributors and
            industry professionals who value independent retail expertise,
            strong business relationships and long-term growth.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
            <Link
              href="/contact/"
              className="rounded-md bg-cream px-6 py-3 text-sm font-semibold text-forest hover:bg-white"
            >
              Contact Me
            </Link>

            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-white/40 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
