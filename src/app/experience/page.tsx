import { createPageMetadata } from "@/lib/social-metadata";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Building2,
  Handshake,
  Package,
  Store,
  TrendingUp,
  Users,
} from "lucide-react";

export const metadata = createPageMetadata({
  title: "Experience & Case Studies",
  description:
    "Explore Scott Diemer's practical pet industry experience through real-world examples of brand development, customer retention, purchasing, distribution relationships and retail strategy.",
  path: "/experience/",
  socialDescription:
    "Real-world examples of brand development, purchasing strategy, customer retention and distributor relationships.",
});

const responsibilities = [
  {
    icon: Package,
    title: "Purchasing & Inventory",
    description:
      "Pet food purchasing, product selection, inventory availability and competitive product evaluation.",
  },
  {
    icon: Handshake,
    title: "Industry Relationships",
    description:
      "Working directly with manufacturers, distributors and sales representatives.",
  },
  {
    icon: Store,
    title: "Retail Operations",
    description:
      "Merchandising, pricing, category development and day-to-day business operations.",
  },
  {
    icon: BookOpen,
    title: "Product Education",
    description:
      "Helping customers and employees understand product differences and make informed decisions.",
  },
  {
    icon: Users,
    title: "Account Management",
    description:
      "Maintaining customer relationships with individuals, schools and other businesses.",
  },
  {
    icon: TrendingUp,
    title: "Brand Development",
    description:
      "Introducing products, identifying opportunities and building demand through customer education.",
  },
];

const caseNavigation = [
  {
    title: "Brand Development",
    href: "#brand-development",
  },
  {
    title: "Customer Retention",
    href: "#customer-retention",
  },
  {
    title: "Distribution Strategy",
    href: "#distribution",
  },
  {
    title: "Category Development",
    href: "#category-development",
  },
];

export default function ExperiencePage() {
  return (
    <>
      {/* Page Introduction */}
      <section className="bg-forest text-white">
        <div className="site-container py-12 text-center md:py-16">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Experience &amp; Case Studies
          </p>

          <h1 className="text-4xl leading-tight text-white sm:text-5xl">
            Practical Experience.
            <span className="mt-2 block text-gold">
              Real-World Perspective.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
            Over three decades of making purchasing decisions, developing
            product categories, educating customers and working with industry
            partners.
          </p>
        </div>
      </section>

      {/* Professional Experience */}
      <section className="bg-white py-9 sm:py-12 md:py-16">
        <div className="site-container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-label mb-3">Professional Background</p>

            <h2 className="text-3xl md:text-4xl">
              Experience Across the Retail Business
            </h2>

            <p className="mt-5 text-charcoal/80">
              My career at Farm City has provided firsthand experience with the
              decisions that influence product placement, brand performance,
              purchasing relationships and customer loyalty in independent
              retail.
            </p>
          </div>

          <div className="mt-8 rounded-xl border border-forest/10 bg-cream p-6 sm:p-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-2xl">Farm City Inc.</h3>

                <p className="mt-1 font-medium text-sage">
                  Retail Operations &amp; Purchasing Manager
                </p>

                <p className="mt-1 text-sm text-charcoal/70">
                  Progressive retail and management experience
                </p>
              </div>

              <div className="text-sm text-charcoal/75">
                <p className="font-semibold text-forest">
                  1993 &ndash; Present
                </p>
                <p>Central Florida</p>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {responsibilities.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="rounded-lg border border-forest/10 bg-white p-4 sm:p-6"
                >
                  <div className="mb-4 inline-flex rounded-lg bg-cream p-3 text-sage">
                    <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
                  </div>

                  <h3 className="text-xl">{item.title}</h3>

                  <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Case Study Navigation */}
      <section className="border-y border-forest/10 bg-cream py-7">
        <div className="site-container">
          <p className="mb-4 text-center text-xs font-semibold uppercase tracking-wider text-sage">
            Explore My Case Studies
          </p>

          <nav
            aria-label="Case study navigation"
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
          >
            {caseNavigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex items-center justify-between gap-2 rounded-md border border-forest/10 bg-white px-4 py-3 text-sm font-semibold text-forest hover:border-sage hover:bg-white/70"
              >
                {item.title}
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Case Study 1 */}
      <section
        id="brand-development"
        className="scroll-mt-28 bg-white py-9 sm:py-12 md:py-16"
      >
        <div className="site-container">
          <p className="section-label mb-3">
            Case Study 01 &middot; Brand Development
          </p>

          <h2 className="max-w-3xl text-3xl md:text-4xl">
            Building Demand for an Emerging Pet Food Brand
          </h2>

          <div className="mt-8 grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
            <figure>
              <div className="relative aspect-3/2 overflow-hidden rounded-xl shadow-md">
                <Image
                  src="/images/case-studies/brand-development.webp"
                  alt="Illustrative premium dog food merchandising in an independent pet store"
                  fill
                  sizes="(max-width: 1023px) 90vw, 550px"
                  className="object-cover"
                />
              </div>

              <figcaption className="mt-3 text-xs text-sage">
                Illustrative independent pet food merchandising.
              </figcaption>
            </figure>

            <div className="space-y-6 text-charcoal/85">
              <div>
                <h3 className="text-xl">The Situation</h3>

                <p className="mt-2">
                  Following the VICTOR pet food recall, many customers were
                  looking for alternatives to products they had fed their dogs
                  for years. This created an opportunity to introduce Next Level
                  Pet Food to our customers.
                </p>
              </div>

              <div>
                <h3 className="text-xl">My Approach</h3>

                <p className="mt-2">
                  Rather than simply placing another brand on the shelf, I
                  focused on helping customers understand its background,
                  nutritional offerings and how its products compared with their
                  existing feeding choices.
                </p>

                <p className="mt-3">
                  Although Next Level initially carried a higher price, I
                  emphasized product knowledge and informed recommendations
                  rather than relying on price alone.
                </p>
              </div>

              <div>
                <h3 className="text-xl">The Outcome</h3>

                <p className="mt-2">
                  Next Level became an established part of our pet food
                  assortment. Its Hi-Pro 30 LS formula became a particularly
                  strong seller for our store, and we stocked it in every
                  available bag size.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-r-lg border-l-4 border-gold bg-cream p-6">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-sage">
              Industry Takeaway
            </p>

            <p className="font-display text-xl leading-relaxed text-forest">
              Product placement creates availability. Retailer education and
              customer confidence create lasting demand.
            </p>
          </div>
        </div>
      </section>

      {/* Case Study 2 */}
      <section
        id="customer-retention"
        className="scroll-mt-28 bg-cream py-9 sm:py-12 md:py-16"
      >
        <div className="site-container">
          <p className="section-label mb-3">
            Case Study 02 &middot; Customer Retention
          </p>

          <h2 className="max-w-3xl text-3xl md:text-4xl">
            Maintaining Customer Loyalty Through Brand Changes
          </h2>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
            <div className="space-y-6 text-charcoal/85">
              <div>
                <h3 className="text-xl">The Situation</h3>

                <p className="mt-2">
                  For many years, Farm City was a significant independent
                  retailer of Nutro pet food. Changes in distribution, market
                  positioning and purchasing costs eventually made it
                  increasingly difficult for us to remain competitive with the
                  brand.
                </p>
              </div>

              <div>
                <h3 className="text-xl">My Approach</h3>

                <p className="mt-2">
                  We made the decision to transition our customers toward Pro
                  Pac, manufactured by Midwestern Pet Foods. The challenge was
                  not simply replacing inventory, but maintaining the confidence
                  of customers who had relied on our recommendations for years.
                </p>

                <p className="mt-3">
                  I focused on explaining product differences, comparing
                  available formulations and helping customers identify
                  alternatives that suited their dogs and their budgets.
                </p>
              </div>

              <div>
                <h3 className="text-xl">The Outcome</h3>

                <p className="mt-2">
                  We successfully transitioned customers to Pro Pac, and the
                  brand established a lasting place in our product assortment.
                  Its successor, Ultimates, remained part of our pet food
                  selection.
                </p>
              </div>
            </div>

            <aside className="self-start rounded-xl border border-forest/10 bg-white p-6 sm:p-8">
              <p className="section-label mb-4">Business Considerations</p>

              <div className="space-y-5">
                <div>
                  <h3 className="text-lg">Competitive Pricing</h3>
                  <p className="mt-1 text-sm text-charcoal/75">
                    Retailers must be able to compete while maintaining
                    sustainable margins.
                  </p>
                </div>

                <div className="border-t border-forest/10 pt-5">
                  <h3 className="text-lg">Customer Confidence</h3>
                  <p className="mt-1 text-sm text-charcoal/75">
                    Established trust makes product transitions easier to
                    navigate.
                  </p>
                </div>

                <div className="border-t border-forest/10 pt-5">
                  <h3 className="text-lg">Long-Term Partnerships</h3>
                  <p className="mt-1 text-sm text-charcoal/75">
                    Brand strategies should consider the retailers responsible
                    for building customer demand.
                  </p>
                </div>
              </div>
            </aside>
          </div>

          <div className="mt-8 rounded-r-lg border-l-4 border-gold bg-white p-6">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-sage">
              Industry Takeaway
            </p>

            <p className="font-display text-xl leading-relaxed text-forest">
              Independent retailers are more than a distribution channel. Their
              customer relationships can influence which brands earn long-term
              loyalty.
            </p>
          </div>
        </div>
      </section>

      {/* Case Study 3 */}
      <section
        id="distribution"
        className="scroll-mt-28 bg-white py-9 sm:py-12 md:py-16"
      >
        <div className="site-container">
          <p className="section-label mb-3">
            Case Study 03 &middot; Distribution Strategy
          </p>

          <h2 className="max-w-3xl text-3xl md:text-4xl">
            The Business Value of Reliable Sales Representation
          </h2>

          <div className="mt-8 grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="space-y-6 text-charcoal/85">
              <div>
                <h3 className="text-xl">The Situation</h3>

                <p className="mt-2">
                  When an additional distributor began carrying a pet food
                  manufacturer&apos;s products, we had an opportunity to
                  evaluate our purchasing relationship and the level of service
                  provided by each distribution partner.
                </p>
              </div>

              <div>
                <h3 className="text-xl">My Approach</h3>

                <p className="mt-2">
                  With pricing relatively comparable, I looked beyond the cost
                  of individual products. Consistent store visits,
                  communication, product knowledge and access to complementary
                  product lines all influenced the purchasing decision.
                </p>

                <p className="mt-3">
                  A representative who regularly visited our store had a better
                  understanding of our business and was in a stronger position
                  to identify opportunities and support our needs.
                </p>
              </div>

              <div>
                <h3 className="text-xl">The Outcome</h3>

                <p className="mt-2">
                  We transitioned our purchasing for that manufacturer&apos;s
                  products to the distributor providing more consistent account
                  support. The decision demonstrated that service and
                  relationships can carry as much weight as competitive pricing.
                </p>
              </div>
            </div>

            <figure className="order-first lg:order-0">
              <div className="relative aspect-3/2 overflow-hidden rounded-xl shadow-md">
                <Image
                  src="/images/case-studies/distribution-relationships.webp"
                  alt="Illustrative discussion between a pet industry sales representative and an independent retailer"
                  fill
                  sizes="(max-width: 1023px) 90vw, 550px"
                  className="object-cover"
                />
              </div>

              <figcaption className="mt-3 text-xs text-sage">
                Illustrative sales representative and retailer discussion.
              </figcaption>
            </figure>
          </div>

          <div className="mt-8 rounded-r-lg border-l-4 border-gold bg-cream p-6">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-sage">
              Industry Takeaway
            </p>

            <p className="font-display text-xl leading-relaxed text-forest">
              Competitive pricing may earn an order. Consistent service and
              meaningful relationships can earn the account.
            </p>
          </div>
        </div>
      </section>

      {/* Case Study 4 */}
      <section
        id="category-development"
        className="scroll-mt-28 bg-cream py-9 sm:py-12 md:py-16"
      >
        <div className="site-container">
          <p className="section-label mb-3">
            Case Study 04 &middot; Category Development
          </p>

          <h2 className="max-w-3xl text-3xl md:text-4xl">
            Turning Retail Space into Product Opportunities
          </h2>

          <figure className="mt-8">
            <div className="relative aspect-video overflow-hidden rounded-xl shadow-md">
              <Image
                src="/images/case-studies/category-development.webp"
                alt="Illustrative independent pet store wall with extensive dog toy and accessory merchandising"
                fill
                sizes="(max-width: 1152px) 95vw, 1100px"
                className="object-cover"
              />
            </div>

            <figcaption className="mt-3 text-xs text-sage">
              Illustrative dog toy and accessory merchandising wall inspired by
              independent retail experience.
            </figcaption>
          </figure>

          {/* Merchandising Space */}
          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-forest/10 bg-white p-5 text-center">
              <div className="font-display text-3xl font-semibold text-forest">
                31 ft
              </div>
              <p className="mt-1 text-sm text-sage">Total Usable Wall Space</p>
            </div>

            <div className="rounded-lg border border-forest/10 bg-white p-5 text-center">
              <div className="font-display text-3xl font-semibold text-forest">
                21 ft
              </div>
              <p className="mt-1 text-sm text-sage">Dog Toy Merchandising</p>
            </div>

            <div className="rounded-lg border border-forest/10 bg-white p-5 text-center">
              <div className="font-display text-3xl font-semibold text-forest">
                10 ft
              </div>
              <p className="mt-1 text-sm text-sage">
                Accessories &amp; Grooming
              </p>
            </div>
          </div>

          <div className="mt-8 grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="space-y-6 text-charcoal/85">
              <div>
                <h3 className="text-xl">The Situation</h3>

                <p className="mt-2">
                  With approximately 31 linear feet of usable wall space, I
                  wanted to develop a broader assortment of dog toys and
                  accessories. Approximately 21 feet were dedicated to toys,
                  with the remaining space allocated to collars, leashes,
                  harnesses and grooming products.
                </p>

                <p className="mt-3">
                  I approached a distributor representative for product
                  recommendations and assistance developing the toy assortment.
                </p>
              </div>

              <div>
                <h3 className="text-xl">My Approach</h3>

                <p className="mt-2">
                  I was looking for a varied selection of products that would
                  appeal to different customers, play styles and price points.
                  The recommendations I received consisted of only three similar
                  toys.
                </p>

                <p className="mt-3">
                  I purchased those products but developed the remainder of the
                  assortment through other sources to meet the needs of the
                  category.
                </p>
              </div>

              <div>
                <h3 className="text-xl">The Outcome</h3>

                <p className="mt-2">
                  Shortly after we purchased the three recommended products, the
                  distributor placed them on clearance. Rather than helping us
                  develop a sustainable product assortment, the recommendations
                  provided little value toward our broader merchandising
                  objectives.
                </p>

                <p className="mt-3">
                  The distributor also missed a significant opportunity to
                  capture additional business, as I sourced the remainder of our
                  toy assortment elsewhere.
                </p>
              </div>
            </div>

            <aside className="rounded-xl border border-forest/10 bg-white p-6 sm:p-8">
              <div className="mb-5 inline-flex rounded-lg bg-cream p-3 text-sage">
                <Package size={28} strokeWidth={1.6} aria-hidden="true" />
              </div>

              <p className="section-label mb-3">Product Demonstrations</p>

              <h3 className="text-2xl">Beyond the Product Catalog</h3>

              <div className="mt-4 space-y-4 text-sm leading-relaxed text-charcoal/85">
                <p>
                  One of the challenges of purchasing products from a catalog is
                  that a picture cannot communicate everything a retailer needs
                  to know.
                </p>

                <p>
                  With dog toys in particular, being able to hold a product,
                  examine its construction and evaluate its materials helps
                  determine its suitability and perceived value.
                </p>

                <p>
                  Sales representatives who bring physical samples give
                  retailers an opportunity to evaluate products firsthand, ask
                  better questions and make more confident purchasing decisions.
                </p>

                <p>
                  Those experiences also provide product knowledge that
                  retailers can pass along to their customers.
                </p>
              </div>
            </aside>
          </div>

          <div className="mt-8 rounded-r-lg border-l-4 border-gold bg-white p-6">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-sage">
              Industry Takeaway
            </p>

            <p className="font-display text-xl leading-relaxed text-forest">
              Effective sales representation means understanding the
              retailer&apos;s long-term business objectives, recommending
              suitable products and recognizing opportunities to develop entire
              categories rather than simply securing individual orders.
            </p>
          </div>
        </div>
      </section>

      {/* Additional Experience */}
      <section className="bg-white py-9 sm:py-12 md:py-16">
        <div className="site-container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-label mb-3">Additional Capabilities</p>

            <h2 className="text-3xl md:text-4xl">
              Experience Beyond Purchasing
            </h2>

            <p className="mt-4 text-charcoal/80">
              Building relationships and communicating product value have been
              central to my work throughout my career.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <article
              id="commercial-accounts"
              className="rounded-xl border border-forest/10 bg-cream p-6 sm:p-8"
            >
              <div className="mb-5 inline-flex rounded-lg bg-white p-3 text-sage">
                <Building2 size={28} strokeWidth={1.6} aria-hidden="true" />
              </div>

              <h3 className="text-2xl">Commercial Account Relationships</h3>

              <div className="mt-4 space-y-4 text-charcoal/85">
                <p>
                  My responsibilities have included maintaining business
                  relationships with schools and other commercial customers,
                  coordinating their product requirements and supporting their
                  ongoing purchasing needs.
                </p>

                <p>
                  These relationships require dependable communication,
                  attention to detail and an understanding of each
                  customer&apos;s individual requirements.
                </p>
              </div>
            </article>

            <article
              id="product-education"
              className="rounded-xl border border-forest/10 bg-cream p-6 sm:p-8"
            >
              <div className="mb-5 inline-flex rounded-lg bg-white p-3 text-sage">
                <BookOpen size={28} strokeWidth={1.6} aria-hidden="true" />
              </div>

              <h3 className="text-2xl">Product Knowledge &amp; Education</h3>

              <div className="mt-4 space-y-4 text-charcoal/85">
                <p>
                  Throughout my career, I have helped customers evaluate pet
                  food formulations, understand product differences and identify
                  options that fit their individual needs and budgets.
                </p>

                <p>
                  I also recognize the importance of employee product education.
                  A knowledgeable retail team can continue communicating a
                  brand&apos;s value long after a sales representative leaves
                  the store.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-forest py-10 text-white sm:py-14 md:py-16">
        <div className="site-container text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            A Retailer&apos;s Perspective
          </p>

          <h2 className="text-3xl text-white md:text-4xl">
            Bringing Practical Experience to Your Team
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-white/85">
            I&apos;m looking to bring my understanding of independent retail,
            product education, purchasing decisions and business relationships
            to the manufacturer or distribution side of the pet industry.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
            <Link
              href="/contact/"
              className="rounded-md bg-cream px-6 py-3 text-sm font-semibold text-forest hover:bg-white"
            >
              Let&apos;s Connect
            </Link>

            <Link
              href="/about/"
              className="rounded-md border border-white/40 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              More About My Background
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
