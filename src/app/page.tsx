import Link from "next/link";

const expertise = [
  {
    number: "01",
    title: "Brand Development",
    description:
      "Understanding how product positioning, retailer education and customer trust contribute to long-term brand success.",
  },
  {
    number: "02",
    title: "Business Relationships",
    description:
      "Building lasting relationships with manufacturers, distributors, commercial accounts and independent retail customers.",
  },
  {
    number: "03",
    title: "Purchasing & Distribution",
    description:
      "Evaluating product assortments, pricing, distribution channels and supplier partnerships from a retailer's perspective.",
  },
  {
    number: "04",
    title: "Product Education",
    description:
      "Helping customers make informed decisions through practical knowledge of pet nutrition, product differences and animal care.",
  },
  {
    number: "05",
    title: "Retail Strategy",
    description:
      "Identifying opportunities through merchandising, category development, customer preferences and competitive positioning.",
  },
  {
    number: "06",
    title: "Business Technology",
    description:
      "Recognizing opportunities to improve business operations through modern technology, better reporting and more informed decisions.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-forest text-white">
        <div className="site-container grid items-center gap-12 py-20 md:py-28 lg:grid-cols-2">
          <div>
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Experience. Knowledge. Relationships.
            </p>

            <h1 className="text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
              A Retailer's Perspective.
              <span className="mt-3 block text-gold">
                A Manufacturer's Advantage.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/80">
              Bringing over three decades of independent pet retail, purchasing,
              product knowledge and business relationships to the manufacturer
              and distribution side of the pet industry.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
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
                Let's Connect
              </Link>
            </div>
          </div>

          {/* Temporary photo placeholder */}
          <div className="flex min-h-[380px] items-center justify-center rounded-xl border border-white/20 bg-white/5 p-8 text-center">
            <div>
              <p className="font-display text-3xl text-white">Scott Diemer</p>
              <p className="mt-3 text-sm text-white/60">
                Professional photograph coming soon
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Highlights */}
      <section className="border-b border-forest/10 bg-cream">
        <div className="site-container grid gap-8 py-10 text-center md:grid-cols-3">
          <div>
            <div className="font-display text-4xl font-semibold text-forest">
              33+
            </div>
            <p className="mt-2 text-sm text-sage">
              Years of Industry Experience
            </p>
          </div>

          <div className="md:border-x md:border-forest/15">
            <div className="font-display text-4xl font-semibold text-forest">
              B2B & B2C
            </div>
            <p className="mt-2 text-sm text-sage">
              Business & Customer Relationships
            </p>
          </div>

          <div>
            <div className="font-display text-4xl font-semibold text-forest">
              Florida
            </div>
            <p className="mt-2 text-sm text-sage">Based in Central Florida</p>
          </div>
        </div>
      </section>

      {/* Professional Introduction */}
      <section className="section-padding bg-white">
        <div className="site-container grid gap-12 lg:grid-cols-2">
          <div>
            <p className="section-label">About Me</p>

            <h2 className="mt-4 text-3xl leading-tight sm:text-4xl">
              Understanding the Business Behind the Brand
            </h2>
          </div>

          <div className="space-y-5 text-base leading-relaxed text-charcoal">
            <p>
              My career in the pet industry began more than three decades ago at
              Farm City, a family-owned independent pet food and animal feed
              retailer in Central Florida.
            </p>

            <p>
              Throughout my career, I've worked directly with manufacturers,
              distributors, sales representatives and customers. My
              responsibilities have included purchasing, product selection,
              customer education, merchandising and day-to-day business
              operations.
            </p>

            <p>
              That experience has given me a firsthand understanding of what
              retailers need from their manufacturer and distributor partners,
              and what it takes to build lasting demand for a brand.
            </p>

            <Link
              href="/about/"
              className="inline-block font-semibold text-sage hover:text-forest"
            >
              More About My Background →
            </Link>
          </div>
        </div>
      </section>

      {/* Core Expertise */}
      <section className="section-padding bg-cream">
        <div className="site-container">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="section-label">Core Expertise</p>

            <h2 className="mt-4 text-3xl sm:text-4xl">
              Experience That Extends Beyond Retail
            </h2>

            <p className="mt-5 text-charcoal/80">
              A practical understanding of the relationships, products and
              business decisions that drive the independent pet industry.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {expertise.map((item) => (
              <article
                key={item.number}
                className="rounded-lg border border-forest/10 bg-white p-7 transition-shadow hover:shadow-md"
              >
                <span className="font-display text-3xl text-sage/60">
                  {item.number}
                </span>

                <h3 className="mt-4 text-xl">{item.title}</h3>

                <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Philosophy */}
      <section className="section-padding bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-label">My Approach</p>

            <div className="mt-6 font-display text-3xl leading-relaxed text-forest sm:text-4xl">
              Getting a product onto the shelf is only the beginning. Building
              lasting demand is what makes a brand successful.
            </div>

            <div className="mx-auto my-7 h-1 w-16 bg-gold" />

            <p className="text-charcoal/80">
              Successful partnerships are built through reliability, product
              knowledge, communication and a genuine understanding of the
              customer's business.
            </p>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-cream py-16">
        <div className="site-container text-center">
          <h2 className="text-3xl">Let's Connect</h2>

          <p className="mx-auto mt-4 max-w-xl text-charcoal/80">
            I'm always interested in connecting with pet industry professionals,
            manufacturers and distributors who value strong relationships and
            independent retail.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/contact/" className="btn-primary">
              Get in Touch
            </Link>

            <a
              href="https://www.linkedin.com/in/scott-diemer-6b76241b8/"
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
