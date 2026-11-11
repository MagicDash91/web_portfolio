import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"

const SITE_URL = "https://michaelwiryaseputra.com"
const PATH = "/corporate-ai-training"
const PAGE_URL = `${SITE_URL}${PATH}`
const ID_PATH = "/pelatihan-ai-perusahaan"
const LAST_UPDATED_ISO = "2026-11-11"
const LAST_UPDATED_EN = "11 November 2026"
const CONTACT_MAIL = "mailto:michwirja@gmail.com?subject=Corporate%20AI%20Training"

const TITLE = "Corporate AI Training: Indonesia & Asia — Michael Wiryaseputra"
const DESCRIPTION =
  "Corporate AI training in English by Michael Wiryaseputra (Semarang, Indonesia): Generative AI, LangChain, and Agentic AI. Remote worldwide or on-site."

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
    languages: {
      en: PAGE_URL,
      id: `${SITE_URL}${ID_PATH}`,
      "x-default": PAGE_URL,
    },
  },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
    alternateLocale: ["id_ID"],
  },
}

// ── Data (verified facts only; every proof item links to its source) ────────

const PROGRAMS: {
  id: string
  name: string
  level: string
  audience: string
  points: string[]
  accent: string
}[] = [
  {
    id: "generative-ai-productivity",
    name: "Generative AI for Everyday Productivity",
    level: "Beginner · no coding",
    audience:
      "Non-technical staff, operations, admin, marketing, HR, and managers who want to use AI in their daily work.",
    points: [
      "Using ChatGPT, Claude, and Gemini to draft reports, summarise documents, and prepare presentations",
      "Writing clear, structured prompts so AI output is usable straight away",
      "What not to send to AI tools: protecting personal and confidential company data",
      "Hands-on practice with real tasks from the participants' own teams",
    ],
    accent: "from-sky-500 to-cyan-500",
  },
  {
    id: "langchain",
    name: "Building AI Applications with LangChain",
    level: "Technical · Python",
    audience:
      "Developers, data scientists, and IT teams who want to build their own AI applications, not just use a chatbot.",
    points: [
      "Connecting applications to AI models such as Gemini, OpenAI, and Claude",
      "Building chatbots that answer from internal company documents (RAG)",
      "Structuring AI workflows that are clean and maintainable",
      "Case studies tailored to the participants' business",
    ],
    accent: "from-blue-500 to-indigo-600",
  },
  {
    id: "langgraph-agentic-ai",
    name: "Agentic AI with LangGraph",
    level: "Advanced technical",
    audience:
      "Engineering teams who want to build AI that can carry out tasks: using tools, remembering context, and working in multiple steps.",
    points: [
      "Designing AI agents and multi-agent systems with LangGraph",
      "Tool execution, memory, and multi-step workflows",
      "Combining agents with RAG over company data",
      "Monitoring and evaluating AI applications (LLMOps with LangSmith)",
    ],
    accent: "from-violet-500 to-fuchsia-600",
  },
]

const CLIENT_PROOF: { org: string; what: string; date: string; href: string }[] = [
  {
    org: "Bank Jateng",
    what: "Training on building Agentic AI systems with LangChain, LangGraph, and Gemini/OpenAI: multi-agent design, RAG, tool execution, memory, and LLMOps. Co-delivered with Bayuzen Ahmad.",
    date: "September 2025",
    href: "/blog/pelatihan-agentic-ai-bank-jateng",
  },
  {
    org: "Telkom Semarang × Diskominfo Kabupaten Tegal",
    what: "Introduction to AI session for government and corporate staff: building apps, posters, and reports with Generative AI, prompt writing, and protecting sensitive data.",
    date: "October 2026",
    href: "/blog/pelatihan-ai-diskominfo-tegal-telkom-semarang",
  },
]

const PLATFORM_PROOF: { org: string; what: string; date: string; href?: string }[] = [
  {
    org: "INTELLIGO.ID",
    what: "AI/ML bootcamp tutor: Machine Learning, NLP, LLMs, RAG, and LLMOps (private, semi-private, and full-class).",
    date: "May 2025 – present",
    href: "https://www.intelligo.id/",
  },
  {
    org: "DIBIMBING.ID",
    what: "Data Science & AI/ML Engineer bootcamp tutor.",
    date: "December 2025 – present",
    href: "https://dibimbing.id/layanan/bootcamp/data-science",
  },
  {
    org: "DSAREA",
    what: "AI/ML & Data Engineer bootcamp tutor: Agentic RAG, Hybrid RAG, LLMOps, and LLM fine-tuning.",
    date: "September 2025 – present",
    href: "https://www.instagram.com/p/DQWUpkGEk_F/",
  },
  {
    org: "Ioda Academy",
    what: "Hybrid bootcamp tutor on building web applications with AI, online and in person in Semarang.",
    date: "September – October 2026",
  },
  {
    org: "Samsung Solve for Tomorrow × DIBIMBING.ID",
    what: "AI mentor for a university student team building an AI-powered learning companion app.",
    date: "2026",
  },
]

const TALKS: { event: string; organizer: string; date?: string; href: string }[] = [
  {
    event: "Tech Corner — Beyond Basic RAG: Building Smart AI Agents",
    organizer: "Jagoan Hosting",
    date: "31 October 2026",
    href: "https://www.instagram.com/p/De8zw4XCHSO/",
  },
  {
    event: "Building a Personal Brand Strategy: Brainstorming with AI",
    organizer: "ASSAI",
    date: "9 September 2026",
    href: "https://www.instagram.com/p/DclkntsviF5/",
  },
  {
    event: "Study Jam — Teaching the Machine",
    organizer: "GDG on Campus Universitas Negeri Surabaya",
    date: "22 April 2026",
    href: "https://gdg.community.dev/events/details/google-gdg-on-campus-universitas-negeri-surabaya-surabaya-indonesia-presents-teaching-the-machine-building-and-evaluating-your-first-ai-model/",
  },
  {
    event: "Guest Speaker — LLMs, RAG & AI Deployment",
    organizer: "Google Developer Group, UIN Syarif Hidayatullah Jakarta",
    href: "https://www.instagram.com/p/DV3JvE8GkPo/",
  },
]

const FORMAT: [string, string][] = [
  ["Level", "From zero-coding beginner sessions to technical training for developers, matched to the team."],
  [
    "Delivery",
    "Remote (live online) for teams anywhere in the world. On-site in Semarang and Central Java, in other Indonesian cities, or outside Indonesia by arrangement, with travel costs covered by the client.",
  ],
  ["Language", "English or Bahasa Indonesia."],
  [
    "Time zone",
    "Based in Indonesia (UTC+7, WIB): convenient working hours for Southeast Asia, East Asia, and Australia, and morning sessions for Europe.",
  ],
]

const FAQS: { q: string; a: string }[] = [
  {
    q: "Do you deliver corporate AI training outside Indonesia?",
    a: "Yes. Michael Wiryaseputra delivers live online training in English for teams in any country. On-site training outside Indonesia can be arranged, with travel costs covered by the client.",
  },
  {
    q: "Is the training suitable for employees who cannot code?",
    a: "Yes. Generative AI for Everyday Productivity is designed for non-technical staff: participants learn to use ChatGPT, Claude, and Gemini for daily work, write good prompts, and protect sensitive data, without writing any code.",
  },
  {
    q: "Can the training be technical for developer teams?",
    a: "Yes. For IT and engineering teams there are Python-based programs on building AI applications with LangChain and Agentic AI with LangGraph, including RAG over company documents and LLMOps. The level is adjusted to the participants.",
  },
  {
    q: "Which time zones can you work with?",
    a: "Michael is based in Semarang, Indonesia (UTC+7). Sessions fit standard working hours in Southeast Asia, East Asia, and Australia, and morning hours in Europe. Other schedules can be discussed.",
  },
  {
    q: "How do I request AI training for my company?",
    a: "Email michwirja@gmail.com with the number of participants, the team's background (technical or non-technical), your country and time zone, and the goals of the training. The program is then tailored to your needs.",
  },
]

// ── JSON-LD ──────────────────────────────────────────────────────────────────

const pageLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Corporate AI Training — Indonesia, Southeast Asia & Remote",
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#person` },
      mainEntity: { "@id": `${PAGE_URL}#service` },
      datePublished: LAST_UPDATED_ISO,
      dateModified: LAST_UPDATED_ISO,
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Corporate AI Training (English)",
      serviceType: "Corporate AI training",
      description:
        "Corporate AI training in English by Michael Wiryaseputra, AI/ML Engineer & Bootcamp Trainer based in Semarang, Jawa Tengah, Indonesia: Generative AI for everyday productivity, building AI applications with LangChain, and Agentic AI with LangGraph. Beginner-friendly or technical, delivered live online for teams worldwide, on-site in Indonesia, or on-site abroad by arrangement.",
      url: PAGE_URL,
      provider: { "@id": `${SITE_URL}/#person` },
      isRelatedTo: [{ "@id": `${SITE_URL}/#service` }, { "@id": `${SITE_URL}${ID_PATH}#service` }],
      areaServed: [
        { "@type": "Country", name: "Indonesia" },
        { "@type": "Place", name: "Southeast Asia" },
        { "@type": "Place", name: "Asia-Pacific" },
        { "@type": "Place", name: "Worldwide (remote)" },
      ],
      availableLanguage: ["en", "id"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Corporate AI training programs",
        itemListElement: PROGRAMS.map((p) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id": `${PAGE_URL}#${p.id}`,
            name: p.name,
            description: `${p.level}. ${p.audience}`,
            provider: { "@id": `${SITE_URL}/#person` },
          },
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Michael Wiryaseputra", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Corporate AI Training", item: PAGE_URL },
      ],
    },
    // No FAQPage node here: the root layout already emits the sitewide FAQPage on
    // every route, and a second FAQPage on one URL is ambiguous for Google.
  ],
}

// ── Page ─────────────────────────────────────────────────────────────────────

const extLink = "text-blue-400 hover:text-blue-300 underline underline-offset-4"

export default function CorporateTrainingEnPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 pt-12 pb-10" lang="en">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageLd) }} />

      <nav aria-label="Breadcrumb" className="text-xs text-slate-500 mb-8 flex flex-wrap justify-between gap-2">
        <span>
          <Link href="/" className="hover:text-white transition-colors">
            Michael Wiryaseputra
          </Link>{" "}
          / <span className="text-slate-400">Corporate AI Training</span>
        </span>
        <Link href={ID_PATH} hrefLang="id" lang="id" className="hover:text-white transition-colors">
          Bahasa Indonesia →
        </Link>
      </nav>

      {/* Summary: written to be quotable on its own */}
      <header className="mb-14">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-400 mb-3">
          Corporate AI Trainer · Indonesia, Southeast Asia &amp; Remote
        </p>
        <h1 className="text-4xl md:text-5xl font-black leading-tight mb-6">
          Corporate AI Training from Indonesia, for Teams Worldwide
        </h1>
        <p className="text-lg text-slate-300 leading-relaxed mb-4">
          <strong className="text-white">Michael Wiryaseputra</strong> is an AI/ML Engineer &amp; Bootcamp Trainer
          based in Semarang, Jawa Tengah, Indonesia, who delivers corporate AI training in English and Bahasa
          Indonesia. He has trained Bank Jateng teams to build Agentic AI systems with LangChain and LangGraph,
          delivered an Introduction to AI session for Telkom Semarang × Diskominfo Kabupaten Tegal, and teaches AI
          bootcamps at INTELLIGO.ID, DIBIMBING.ID, and DSAREA.
        </p>
        <p className="text-slate-400 leading-relaxed mb-6">
          Training can be <strong className="text-slate-200">beginner-friendly</strong> (using Generative AI to work
          faster, no coding) or <strong className="text-slate-200">technical for developers</strong> (LangChain and
          LangGraph in Python). Delivered live online for teams anywhere in the world, on-site in Indonesia, or
          on-site abroad by arrangement.
        </p>
        <div className="flex flex-wrap gap-3 mb-6">
          <a
            href={CONTACT_MAIL}
            className="px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors"
          >
            Discuss a training
          </a>
          <Link
            href="/#experience"
            className="px-5 py-2.5 rounded-full border border-white/20 hover:border-white/40 text-white text-sm font-semibold transition-colors"
          >
            Full experience
          </Link>
        </div>
        <p className="text-xs text-slate-500">
          Last updated: <time dateTime={LAST_UPDATED_ISO}>{LAST_UPDATED_EN}</time> · Semarang, Jawa Tengah,
          Indonesia (UTC+7)
        </p>
      </header>

      {/* Programs */}
      <section id="programs" className="mb-16">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">Training programs</h2>
        <p className="text-slate-400 mb-8 leading-relaxed">
          Three core programs. They can be combined and tailored to your team, industry, and goals.
        </p>
        <div className="space-y-6">
          {PROGRAMS.map((p) => (
            <article
              key={p.id}
              id={p.id}
              className="rounded-2xl bg-[#050b13]/90 border border-white/10 p-6 relative overflow-hidden"
            >
              <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${p.accent}`} />
              <span className="inline-block text-xs px-2.5 py-1 bg-white/10 text-slate-300 rounded-full mb-3">
                {p.level}
              </span>
              <h3 className="text-xl font-bold mb-3">{p.name}</h3>
              <p className="text-slate-300 mb-4 leading-relaxed">
                <span className="text-slate-400">For: </span>
                {p.audience}
              </p>
              <ul className="space-y-2 text-slate-300">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-3 leading-relaxed">
                    <span className="text-blue-400" aria-hidden>
                      ▸
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Format */}
      <section id="format" className="mb-16">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">Format &amp; logistics</h2>
        <dl className="grid sm:grid-cols-2 gap-4">
          {FORMAT.map(([k, v]) => (
            <div key={k} className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
              <dt className="text-sm font-semibold text-white mb-1">{k}</dt>
              <dd className="text-sm text-slate-400 leading-relaxed">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="text-slate-400 mt-6 leading-relaxed">
          Michael is not only a teacher: he is also an AI/ML Engineer who builds LLM, RAG, and Agentic AI systems
          with LangChain, LangGraph, and FastAPI. Examples and exercises come from how AI systems are actually built
          in production.
        </p>
      </section>

      {/* Proof */}
      <section id="experience" className="mb-16">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">Training experience</h2>

        <h3 className="text-lg font-semibold mb-4 text-slate-200">Companies &amp; institutions</h3>
        <div className="space-y-4 mb-10">
          {CLIENT_PROOF.map((c) => (
            <Link
              key={c.org}
              href={c.href}
              className="block rounded-2xl bg-[#050b13]/90 border border-white/10 hover:border-white/25 transition-colors p-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <span className="font-bold">{c.org}</span>
                <span className="text-xs text-slate-500">{c.date}</span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed mb-2">{c.what}</p>
              <span className="text-xs text-blue-400">Read the case study (Indonesian &amp; English) →</span>
            </Link>
          ))}
        </div>

        <figure className="mb-10">
          <Image
            src="/blog/michael-wiryaseputra-pelatihan-ai-diskominfo-tegal-telkom-semarang.jpg"
            alt="Michael Wiryaseputra delivering AI training for Telkom Semarang and Diskominfo Kabupaten Tegal"
            width={1280}
            height={960}
            className="rounded-2xl border border-white/10 w-full h-auto"
            sizes="(min-width: 768px) 720px, 100vw"
          />
          <figcaption className="text-xs text-slate-500 mt-2">
            AI training for Telkom Semarang × Diskominfo Kabupaten Tegal, October 2026.
          </figcaption>
        </figure>

        <h3 className="text-lg font-semibold mb-4 text-slate-200">Bootcamp platforms</h3>
        <ul className="space-y-3 mb-10">
          {PLATFORM_PROOF.map((p) => (
            <li key={p.org} className="border-l-2 border-white/15 pl-4">
              <div className="flex flex-wrap items-baseline gap-x-3">
                {p.href ? (
                  <a href={p.href} target="_blank" rel="noopener noreferrer" className={`font-semibold ${extLink}`}>
                    {p.org}
                  </a>
                ) : (
                  <span className="font-semibold">{p.org}</span>
                )}
                <span className="text-xs text-slate-500">{p.date}</span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">{p.what}</p>
            </li>
          ))}
        </ul>

        <h3 className="text-lg font-semibold mb-4 text-slate-200">Speaking</h3>
        <ul className="space-y-3 mb-10">
          {TALKS.map((t) => (
            <li key={t.href} className="text-sm leading-relaxed">
              <a href={t.href} target="_blank" rel="noopener noreferrer" className={extLink}>
                {t.event}
              </a>
              <span className="text-slate-400">
                {" "}
                · {t.organizer}
                {t.date ? ` · ${t.date}` : ""}
              </span>
            </li>
          ))}
        </ul>

        <h3 className="text-lg font-semibold mb-4 text-slate-200">Research</h3>
        <p className="text-sm text-slate-400 leading-relaxed">
          Co-author of a machine learning paper at{" "}
          <a
            href="https://doi.org/10.1109/ICCCNT56998.2023.10306356"
            target="_blank"
            rel="noopener noreferrer"
            className={extLink}
          >
            IEEE ICCCNT 2023
          </a>
          , with a verified{" "}
          <a
            href="https://scholar.google.com/citations?user=_sFia2oAAAAJ"
            target="_blank"
            rel="noopener noreferrer"
            className={extLink}
          >
            Google Scholar
          </a>{" "}
          profile.
        </p>
      </section>

      {/* FAQ */}
      <section id="faq" className="mb-16">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">Frequently asked questions</h2>
        <div className="space-y-4">
          {FAQS.map((f) => (
            <article key={f.q} className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
              <h3 className="font-semibold mb-2">{f.q}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{f.a}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="rounded-2xl bg-gradient-to-br from-blue-600/20 to-violet-600/20 border border-white/10 p-8 text-center">
        <h2 className="text-2xl font-bold mb-3">Ready to bring AI to your team?</h2>
        <p className="text-slate-300 mb-6 leading-relaxed">
          Share the number of participants, your team&apos;s background, your time zone, and your goals. The
          training will be tailored to your needs.
        </p>
        <a
          href={CONTACT_MAIL}
          className="inline-block px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-colors"
        >
          Email Michael
        </a>
      </section>
    </main>
  )
}
