import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Code2,
  Database,
  Globe,
  GraduationCap,
  Mail,
  Monitor,
  Server,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { getJournalPosts } from "@/lib/markdown";

export const metadata: Metadata = {
  title: "Technology & Continuous Learning",
  description:
    "Explore Scott Diemer's technical capabilities, including Linux, website development, server administration, business technology and ongoing professional education.",
};

const technicalSkills = [
  {
    icon: Globe,
    title: "Website Development",
    description:
      "Building, maintaining and deploying modern websites with an emphasis on performance, accessibility and responsive design.",
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    icon: Server,
    title: "Server Administration",
    description:
      "Managing a virtual private server, configuring web services and maintaining self-hosted applications.",
    tools: ["Ubuntu", "Nginx", "Docker", "SSH"],
  },
  {
    icon: Terminal,
    title: "Linux & System Management",
    description:
      "Daily Linux usage, command-line administration, software management and system troubleshooting.",
    tools: ["Manjaro", "Ubuntu", "Linux CLI", "Shell"],
  },
  {
    icon: Mail,
    title: "Self-Hosted Services",
    description:
      "Deploying and maintaining email services, support systems and other independently hosted applications.",
    tools: ["Mailcow", "Docker", "DNS", "Email"],
  },
  {
    icon: Code2,
    title: "Version Control & Deployment",
    description:
      "Managing software changes through version control, isolated development branches, build testing and structured deployment processes.",
    tools: ["Git", "GitHub", "npm", "Static Builds"],
  },
  {
    icon: ShieldCheck,
    title: "Troubleshooting & Security",
    description:
      "Identifying technical problems, evaluating solutions, maintaining software dependencies and applying security-conscious practices.",
    tools: [
      "Diagnostics",
      "Dependency Audits",
      "Networking",
      "System Maintenance",
    ],
  },
];

const businessApplications = [
  {
    icon: Database,
    title: "CRM & Account Management",
    description:
      "Understanding how customer relationship management systems support account organization, sales activities and business relationships.",
  },
  {
    icon: Monitor,
    title: "Business Efficiency",
    description:
      "Identifying opportunities to simplify repetitive tasks, improve workflows and make business information more accessible.",
  },
  {
    icon: ShieldCheck,
    title: "Independent Problem-Solving",
    description:
      "Researching unfamiliar problems, evaluating available solutions and developing practical technical skills as business needs change.",
  },
];

function formatDate(date: string | Date): string {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsedDate);
}

export default function TechnologyPage() {
  const journalPosts = getJournalPosts();

  const recentPosts = [...journalPosts]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  return (
    <>
      {/* Page Introduction */}
      <section className="bg-forest text-white">
        <div className="site-container py-12 text-center md:py-16">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Technology &amp; Continuous Learning
          </p>

          <h1 className="text-4xl leading-tight text-white sm:text-5xl">
            Practical Technology.
            <span className="mt-2 block text-gold">A Business Advantage.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
            Combining decades of business experience with technical knowledge,
            independent problem-solving and a commitment to continuous learning.
          </p>
        </div>
      </section>

      {/* Technology Philosophy */}
      <section className="bg-white py-9 sm:py-12 md:py-16">
        <div className="site-container">
          <div className="grid items-start gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
            <div>
              <p className="section-label mb-3">Beyond Traditional Retail</p>

              <h2 className="text-3xl md:text-4xl">
                Technology as a Complement to Business Experience
              </h2>

              <div className="mt-5 space-y-4 text-charcoal/85">
                <p>
                  My professional background is rooted in the pet industry, but
                  technology has been an important personal and professional
                  interest throughout my career.
                </p>

                <p>
                  From studying computer programming to managing websites,
                  maintaining Linux systems and operating self-hosted services,
                  I have continued developing technical capabilities alongside
                  my business responsibilities.
                </p>

                <p>
                  I believe technology is most valuable when it solves practical
                  problems, improves communication and helps people work more
                  effectively.
                </p>
              </div>
            </div>

            <aside className="rounded-xl border border-forest/10 bg-cream p-6 sm:p-8">
              <div className="mb-5 inline-flex rounded-lg bg-white p-3 text-sage">
                <Monitor size={30} strokeWidth={1.6} aria-hidden="true" />
              </div>

              <h3 className="text-2xl">A Complementary Skill Set</h3>

              <p className="mt-4 text-charcoal/80">
                My technical background complements my experience in purchasing,
                account relationships, product education and independent retail
                operations.
              </p>

              <p className="mt-4 text-sm text-charcoal/75">
                It provides an additional perspective when evaluating business
                systems, learning new software and identifying opportunities to
                improve everyday processes.
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* Technical Skills */}
      <section className="bg-cream py-9 sm:py-12 md:py-16">
        <div className="site-container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-label mb-3">Technical Capabilities</p>

            <h2 className="text-3xl md:text-4xl">
              Hands-On Technology Experience
            </h2>

            <p className="mt-5 text-charcoal/80">
              Practical skills developed through personal projects, independent
              study and the ongoing management of technology systems.
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {technicalSkills.map((skill) => {
              const Icon = skill.icon;

              return (
                <article
                  key={skill.title}
                  className="flex flex-col rounded-xl border border-forest/10 bg-white p-6"
                >
                  <div className="mb-5 inline-flex self-start rounded-lg bg-cream p-3 text-sage">
                    <Icon size={28} strokeWidth={1.6} aria-hidden="true" />
                  </div>

                  <h3 className="text-xl">{skill.title}</h3>

                  <p className="mt-3 grow text-sm leading-relaxed text-charcoal/80">
                    {skill.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {skill.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md bg-cream px-2.5 py-1 text-xs font-medium text-forest"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Project */}
      <section className="bg-white py-9 sm:py-12 md:py-16">
        <div className="site-container">
          <p className="section-label mb-3">Featured Technical Project</p>

          <h2 className="text-3xl md:text-4xl">This Website</h2>

          <div className="mt-7 grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="space-y-4 text-charcoal/85">
              <p>
                This professional portfolio is itself an example of my hands-on
                technology experience. It combines modern web development,
                responsive design, structured content management and self-hosted
                infrastructure.
              </p>

              <p>
                The website uses a static generation architecture, allowing its
                content to be served efficiently without requiring a
                continuously running application server.
              </p>

              <p>
                Industry Insights articles are managed through Markdown files,
                supported by custom metadata normalization, validation and
                correction utilities.
              </p>

              <p>
                Development changes are maintained through Git version control,
                with isolated branches used to evaluate major dependency
                upgrades before incorporating them into the project.
              </p>

              <a
                href="https://github.com/scottdiemer/my-it-portfolio"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary mt-3 gap-2"
              >
                View GitHub Repository
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>

            <div className="rounded-xl bg-forest p-6 text-white sm:p-8">
              <p className="mb-6 text-xs font-semibold uppercase tracking-widest text-gold">
                Project Architecture
              </p>

              <div className="space-y-5">
                <div>
                  <p className="text-sm font-semibold text-gold">Frontend</p>
                  <p className="mt-1 text-sm text-white/90">
                    Next.js, React, TypeScript, Tailwind CSS
                  </p>
                </div>

                <div className="border-t border-white/15 pt-5">
                  <p className="text-sm font-semibold text-gold">
                    Content Management
                  </p>
                  <p className="mt-1 text-sm text-white/90">
                    Markdown, Gray Matter, Remark, custom metadata utilities
                  </p>
                </div>

                <div className="border-t border-white/15 pt-5">
                  <p className="text-sm font-semibold text-gold">
                    Development Workflow
                  </p>
                  <p className="mt-1 text-sm text-white/90">
                    Git, GitHub, dependency management, production build testing
                  </p>
                </div>

                <div className="border-t border-white/15 pt-5">
                  <p className="text-sm font-semibold text-gold">
                    Hosting Infrastructure
                  </p>
                  <p className="mt-1 text-sm text-white/90">
                    Linux VPS, Nginx, static site deployment
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Applications */}
      <section className="bg-cream py-9 sm:py-12 md:py-16">
        <div className="site-container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-label mb-3">
              Connecting Technology and Business
            </p>

            <h2 className="text-3xl md:text-4xl">
              Practical Business Applications
            </h2>

            <p className="mt-5 text-charcoal/80">
              Technical knowledge can bring additional value to account
              management, sales operations and business development.
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {businessApplications.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="rounded-xl border border-forest/10 bg-white p-6 sm:last:col-span-2 lg:last:col-span-1"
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

      {/* Professional Learning */}
      <section className="bg-white py-9 sm:py-12 md:py-16">
        <div className="site-container">
          <p className="section-label mb-3">Professional Development</p>

          <h2 className="text-3xl md:text-4xl">
            A Commitment to Continuous Learning
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <article className="rounded-xl border border-forest/10 bg-cream p-6 sm:p-8">
              <div className="mb-5 inline-flex rounded-lg bg-white p-3 text-sage">
                <GraduationCap size={28} strokeWidth={1.6} aria-hidden="true" />
              </div>

              <h3 className="text-2xl">Information Technology</h3>

              <p className="mt-4 text-charcoal/80">
                My technical education includes formal training in computer
                programming and coursework through the Google IT Support
                Professional Certificate program.
              </p>

              <p className="mt-4 text-sm text-charcoal/75">
                Areas of study include computer networking, operating systems,
                troubleshooting, system administration and security.
              </p>
            </article>

            <article className="rounded-xl border border-forest/10 bg-cream p-6 sm:p-8">
              <div className="mb-5 inline-flex rounded-lg bg-white p-3 text-sage">
                <BookOpen size={28} strokeWidth={1.6} aria-hidden="true" />
              </div>

              <h3 className="text-2xl">Salesforce &amp; CRM</h3>

              <p className="mt-4 text-charcoal/80">
                Through Salesforce Trailhead, I have pursued training to develop
                familiarity with customer relationship management concepts and
                the Salesforce platform.
              </p>

              <p className="mt-4 text-sm text-charcoal/75">
                This learning complements my existing experience with customer
                relationships, purchasing and commercial accounts.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Technical Journal */}
      <section className="bg-cream py-9 sm:py-12 md:py-16">
        <div className="site-container">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-label mb-3">Technical Journal</p>

              <h2 className="text-3xl md:text-4xl">
                Documenting the Learning Process
              </h2>

              <p className="mt-4 max-w-2xl text-charcoal/80">
                A collection of technical articles, learning notes and project
                documentation covering my exploration of information technology
                and web development.
              </p>
            </div>

            <div className="shrink-0">
              <p className="font-display text-4xl font-semibold text-forest">
                {journalPosts.length}
              </p>

              <p className="mt-1 text-sm text-sage">Journal Articles</p>
            </div>
          </div>

          {recentPosts.length > 0 && (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {recentPosts.map((post) => (
                <article
                  key={post.slug}
                  className="flex flex-col rounded-xl border border-forest/10 bg-white p-6"
                >
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-sage">
                    {post.category[0] ?? "Technology"}
                  </p>

                  <h3 className="text-xl leading-snug">
                    <Link
                      href={`/journal/${post.slug}/`}
                      className="hover:text-sage"
                    >
                      {post.title}
                    </Link>
                  </h3>

                  <p className="mt-3 text-xs text-charcoal/70">
                    {formatDate(post.date)}
                  </p>

                  <p className="mt-4 mb-6 grow text-sm leading-relaxed text-charcoal/80">
                    {post.summary}
                  </p>

                  <Link
                    href={`/journal/${post.slug}/`}
                    className="inline-flex items-center gap-2 self-start text-sm font-semibold text-forest hover:text-sage"
                  >
                    Read Article
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          )}

          <div className="mt-8">
            <Link href="/journal/" className="btn-primary gap-2">
              Explore the Technical Journal
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-forest py-10 text-white sm:py-14 md:py-16">
        <div className="site-container text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Experience Meets Adaptability
          </p>

          <h2 className="text-3xl text-white md:text-4xl">
            Always Learning. Always Improving.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-white/85">
            My primary professional focus remains the pet industry, supported by
            technical knowledge, curiosity and a willingness to learn new tools
            and approaches.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
            <Link
              href="/experience/"
              className="rounded-md bg-cream px-6 py-3 text-sm font-semibold text-forest hover:bg-white"
            >
              Explore My Industry Experience
            </Link>

            <Link
              href="/contact/"
              className="rounded-md border border-white/40 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
