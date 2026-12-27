import type { Metadata } from "next";
import { defaultOpenGraph, defaultTwitter } from "../../lib/social-metadata";
import Link from "next/link";
import {
  Mail,
  BriefcaseBusiness,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  Download,
  CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with Scott Diemer, a Florida-based pet industry professional with 33 years of experience in independent retail, purchasing and consultative sales.",
  alternates: {
    canonical: "/contact/",
  },
  openGraph: {
    ...defaultOpenGraph,
    title: "Contact Scott Diemer",
    description:
      "Connect to discuss professional opportunities, industry relationships and business development.",
    url: "/contact/",
    type: "website",
  },
  twitter: {
    ...defaultTwitter,
    title: "Contact Scott Diemer",
    description:
      "Connect to discuss professional opportunities, industry relationships and business development.",
  },
};

const opportunities = [
  "Territory & Regional Sales",
  "Account Management",
  "Business Development",
  "Manufacturer & Distributor Representation",
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-forest py-16 text-white md:py-24">
        <div className="site-container">
          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-gold">
              Get in Touch
            </p>

            <h1 className="mb-6 text-4xl text-white sm:text-5xl lg:text-6xl">
              Let&apos;s Start a Conversation.
            </h1>

            <p className="max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl">
              I&apos;m interested in connecting with pet industry professionals,
              manufacturers and distributors to explore opportunities and build
              meaningful professional relationships.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="section-padding bg-white">
        <div className="site-container">
          <div className="mb-10 max-w-3xl">
            <p className="section-label mb-3">Contact Information</p>

            <h2 className="mb-4 text-3xl md:text-4xl">Connect With Me</h2>

            <p className="text-lg text-charcoal/80">
              Whether you&apos;d like to discuss a professional opportunity,
              industry trends or potential collaboration, I&apos;d welcome the
              conversation.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {/* Email */}
            <div className="flex h-full flex-col rounded-xl border border-forest/10 bg-cream p-6 md:p-4 lg:p-8">
              <div className="mb-5 flex size-12 items-center justify-center rounded-lg bg-sage/10">
                <Mail className="size-6 text-sage" aria-hidden="true" />
              </div>

              <h3 className="mb-3 text-2xl">Email</h3>

              <p className="mb-4 text-charcoal/80">
                The best way to reach me directly.
              </p>

              <a
                href="mailto:scott@scottdiemer.com"
                className="mb-6 break-all font-medium text-sage hover:underline"
              >
                scott@scottdiemer.com
              </a>

              <a
                href="mailto:scott@scottdiemer.com"
                className="mt-auto inline-flex items-center gap-2 font-semibold text-sage hover:text-forest"
              >
                Send an Email
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>

            {/* LinkedIn */}
            <div className="flex h-full flex-col rounded-xl border border-forest/10 bg-cream p-6 md:p-4 lg:p-8">
              <div className="mb-5 flex size-12 items-center justify-center rounded-lg bg-sage/10">
                <BriefcaseBusiness
                  className="size-6 text-sage"
                  aria-hidden="true"
                />
              </div>

              <h3 className="mb-3 text-2xl">LinkedIn</h3>

              <p className="mb-6 text-charcoal/80">
                Connect with me professionally and follow my industry insights.
              </p>

              <a
                href="https://www.linkedin.com/in/scott-diemer-6b76241b8/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-2 font-semibold text-sage hover:text-forest"
              >
                View My Profile
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>

            {/* Location */}
            <div className="flex h-full flex-col rounded-xl border border-forest/10 bg-cream p-6 md:p-4 lg:p-8">
              <div className="mb-5 flex size-12 items-center justify-center rounded-lg bg-sage/10">
                <MapPin className="size-6 text-sage" aria-hidden="true" />
              </div>

              <h3 className="mb-3 text-2xl">Location</h3>

              <p className="font-medium text-charcoal">St. Cloud, Florida</p>

              <p className="mb-6 text-charcoal/80">Greater Orlando Area</p>

              <p className="mt-auto font-semibold text-sage">Florida Based</p>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Opportunities */}
      <section className="section-padding bg-cream">
        <div className="site-container">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="section-label mb-3">Looking Ahead</p>

              <h2 className="mb-5 text-3xl md:text-4xl">
                Professional Opportunities
              </h2>

              <p className="text-lg leading-relaxed text-charcoal/80">
                I&apos;m interested in bringing my 33 years of independent
                retail experience to a manufacturer or distributor that values
                strong relationships, product education and sustainable business
                growth.
              </p>
            </div>

            <div className="rounded-xl border border-forest/10 bg-white p-6 md:p-8">
              <h3 className="mb-5 text-xl">Areas of Interest</h3>

              <ul className="space-y-4">
                {opportunities.map((opportunity) => (
                  <li key={opportunity} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 size-5 shrink-0 text-sage"
                      aria-hidden="true"
                    />
                    <span className="font-medium text-charcoal">
                      {opportunity}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Résumé and Experience */}
      <section className="section-padding bg-forest text-white">
        <div className="site-container text-center">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-5 text-3xl text-white md:text-4xl">
              Learn More About My Experience
            </h2>

            <p className="mb-8 text-lg leading-relaxed text-white/85">
              Explore my professional background, industry experience and
              approach to building lasting business relationships.
            </p>

            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href="/Scott_Diemer_Resume.pdf"
                download
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-forest hover:bg-cream"
              >
                <Download className="size-5" aria-hidden="true" />
                Download Résumé
              </a>

              <Link
                href="/experience/"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/60 px-6 py-3 font-semibold text-white hover:bg-white/10"
              >
                View My Experience
                <ArrowRight className="size-5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
