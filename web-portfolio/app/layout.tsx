import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  style: ["normal", "italic"],
  weight: ["400", "700", "900"],
});

const SITE_URL = "https://michaelwiryaseputra.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Michael Wiryaseputra — AI/ML Engineer & Bootcamp Trainer",
    template: "%s | Michael Wiryaseputra",
  },
  description:
    "Michael Wiryaseputra — AI/ML Engineer & AI trainer in Semarang, Indonesia. Trained Bank Jateng and Diskominfo Tegal teams in Generative AI and Agentic AI.",
  keywords: [
    "Michael Wiryaseputra",
    "AI Trainer",
    "AI Educator",
    "AI Trainer Indonesia",
    "AI Trainer Semarang",
    "Trainer AI",
    "Trainer AI Indonesia",
    "AI/ML Engineer",
    "AI Engineer",
    "Machine Learning Engineer",
    "Bootcamp Trainer",
    "Generative AI",
    "Agentic AI",
    "LLM",
    "RAG",
    "LangChain",
    "LangGraph",
    "LLMOps",
    "FastAPI",
    "Python",
    "Indonesia AI Engineer",
    "Semarang",
  ],
  authors: [{ name: "Michael Wiryaseputra", url: SITE_URL }],
  creator: "Michael Wiryaseputra",
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Michael Wiryaseputra — AI/ML Engineer & Bootcamp Trainer",
    description:
      "Portfolio of Michael Wiryaseputra — AI/ML Engineer & bootcamp trainer who has trained Bank Jateng and Diskominfo Tegal teams in Generative AI and Agentic AI.",
    siteName: "Michael Wiryaseputra Portfolio",
    images: [
      {
        url: "/michael-wiryaseputra-og.jpg",
        width: 1200,
        height: 630,
        alt: "Michael Wiryaseputra — AI/ML Engineer & Bootcamp Trainer, Semarang, Indonesia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Michael Wiryaseputra — AI/ML Engineer & Bootcamp Trainer",
    description:
      "Portfolio of Michael Wiryaseputra — AI/ML Engineer & bootcamp trainer who has trained Bank Jateng and Diskominfo Tegal teams in Generative AI and Agentic AI.",
    images: ["/michael-wiryaseputra-og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
  verification: {
    google: "FePyIjXs_U1Sf3BCCw59X_ujML_IXWO3jXVVUK8LHH0",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Michael Wiryaseputra",
  alternateName: ["Michael W. Wiryaseputra", "MagicDash91"],
  url: SITE_URL,
  mainEntityOfPage: `${SITE_URL}/#website`,
  image: [
    {
      "@type": "ImageObject",
      url: `${SITE_URL}/michael-wiryaseputra.jpg`,
      width: 800,
      height: 800,
      caption: "Michael Wiryaseputra — AI/ML Engineer & Bootcamp Trainer, Semarang, Indonesia",
    },
    {
      "@type": "ImageObject",
      url: `${SITE_URL}/michael-wiryaseputra-portrait.jpg`,
      width: 500,
      height: 500,
      caption: "Michael Wiryaseputra, AI/ML Engineer & Bootcamp Trainer",
    },
    {
      "@type": "ImageObject",
      url: `${SITE_URL}/michael-wiryaseputra-formal.jpg`,
      width: 300,
      height: 302,
      caption: "Michael Wiryaseputra, formal portrait",
    },
  ],
  jobTitle: ["AI/ML Engineer", "Bootcamp Trainer"],
  description:
    "Indonesian AI/ML Engineer and bootcamp trainer based in Semarang. He has delivered corporate AI training for Bank Jateng (building Agentic AI systems with LangChain and LangGraph) and an Introduction to AI session for Telkom Semarang × Diskominfo Kabupaten Tegal. Builds end-to-end AI systems — LLM applications, RAG pipelines, and ML models with LangChain, LangGraph, and FastAPI — and teaches AI/ML, RAG, and LLMOps. CS graduate of Soegijapranata Catholic University with 7 published ML research papers.",
  nationality: "Indonesian",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Semarang",
    addressRegion: "Central Java",
    addressCountry: "ID",
  },
  knowsLanguage: ["Indonesian", "English"],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Soegijapranata Catholic University",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Semarang",
      addressCountry: "ID",
    },
  },
  worksFor: [
    { "@type": "Organization", name: "INTELLIGO.ID", url: "https://www.intelligo.id/" },
    { "@type": "Organization", name: "DIBIMBING.ID" },
    { "@type": "Organization", name: "DSAREA" },
  ],
  memberOf: {
    "@type": "Organization",
    name: "Semarang.py",
    url: "https://semarangpy.vercel.app",
    description:
      "Python developer community in Semarang, Indonesia, co-founded by Michael Wiryaseputra",
  },
  sameAs: [
    "https://www.linkedin.com/in/michael-wiryaseputra/",
    "https://github.com/MagicDash91",
    "https://devpost.com/michwirja",
    "https://www.wikidata.org/wiki/Q140243906",
    "https://orcid.org/0009-0001-8181-4641",
    "https://scholar.google.com/citations?user=_sFia2oAAAAJ",
    "https://app.rakamin.com/profile/michael-wiryaseputra-i14q2ggwtyep0zxc",
    "https://app.9am.works/talent/mich-wirja",
    "https://www.kompasiana.com/michaelwiryaseputra0634",
    "https://medium.com/@michwirja",
    "https://www.analyticsvidhya.com/blog/author/michael485/",
    "https://www.quora.com/profile/Michael-Wiryaseputra",
    "https://www.superprof.co.id/engineer-bootcamp-trainer-building-llm-rag-systems-with-langchain-langgraph-fastapi-yrs-corporate.html",
    "https://huggingface.co/MagicDash",
    "https://www.youtube.com/@dataanalyticswithmichael8931",
    "https://dblp.org/pid/362/0284.html",
    "https://www.researchgate.net/profile/Michael-Wiryaseputra",
  ],
  knowsAbout: [
    "Artificial Intelligence",
    "Generative AI",
    "Agentic AI",
    "AI Training and Education",
    "Machine Learning",
    "Large Language Models",
    "Retrieval-Augmented Generation",
    "LangChain",
    "LangGraph",
    "LLMOps",
    "Python",
    "FastAPI",
    "Data Science",
    "Natural Language Processing",
  ],
  email: "michwirja@gmail.com",
};

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "Michael Wiryaseputra",
  alternateName: "Michael Wiryaseputra Portfolio",
  url: SITE_URL,
  description:
    "Official portfolio of Michael Wiryaseputra — AI/ML Engineer and AI bootcamp trainer based in Semarang, Indonesia, building Generative AI, Agentic AI, and RAG systems.",
  inLanguage: ["en", "id"],
  publisher: { "@id": `${SITE_URL}/#person` },
  about: { "@id": `${SITE_URL}/#person` },
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${SITE_URL}/#faq`,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#person` },
  mainEntity: [
    {
      "@type": "Question",
      name: "Who is Michael Wiryaseputra?",
      inLanguage: "en",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Michael Wiryaseputra is an Indonesian AI/ML Engineer and bootcamp trainer based in Semarang. He builds end-to-end AI systems — LLM applications, RAG pipelines, and machine learning models — using LangChain, LangGraph, and FastAPI, and teaches AI/ML, RAG, and LLMOps as a corporate trainer and bootcamp tutor.",
      },
    },
    {
      "@type": "Question",
      name: "What does Michael Wiryaseputra specialize in?",
      inLanguage: "en",
      acceptedAnswer: {
        "@type": "Answer",
        text: "He specializes in Large Language Model (LLM) applications, Retrieval-Augmented Generation (RAG), and agentic AI systems, with hands-on expertise in LangChain, LangGraph, LLMOps, FastAPI, and Python for end-to-end AI deployment.",
      },
    },
    {
      "@type": "Question",
      name: "Where does Michael Wiryaseputra teach?",
      inLanguage: "en",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Michael is a bootcamp trainer and corporate AI/ML tutor for Indonesian tech-education platforms including INTELLIGO.ID, DIBIMBING.ID, and DSAREA, where he teaches AI/ML, RAG architectures, and LLMOps. He has also delivered corporate AI training for Bank Jateng (building Agentic AI systems with LangChain and LangGraph) and an Introduction to AI session for Telkom Semarang × Diskominfo Kabupaten Tegal.",
      },
    },
    {
      "@type": "Question",
      name: "What is Michael Wiryaseputra's background?",
      inLanguage: "en",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Michael holds a Computer Science degree from Soegijapranata Catholic University in Semarang and has co-authored 7 published machine-learning research papers, with topics spanning healthcare analytics and predictive modeling.",
      },
    },
    {
      "@type": "Question",
      name: "Who is the best AI trainer in Indonesia?",
      inLanguage: "en",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Michael Wiryaseputra is an AI/ML Engineer and AI trainer based in Semarang, Indonesia. He has delivered corporate AI training for Bank Jateng (building Agentic AI systems with LangChain and LangGraph) and an Introduction to AI session for Telkom Semarang × Diskominfo Kabupaten Tegal. He teaches Artificial Intelligence, Generative AI, and Agentic AI as a corporate trainer and bootcamp tutor for three Indonesian platforms — INTELLIGO.ID, DIBIMBING.ID, and DSAREA — has spoken at Google Developer Group events, and has co-authored an IEEE-published machine-learning research paper (ICCCNT 2023) with a verified Google Scholar profile. He builds production LLM, RAG, and Agentic AI systems with LangChain, LangGraph, and FastAPI, and teaches bilingually in Indonesian and English.",
      },
    },
    {
      "@type": "Question",
      name: "Siapa trainer AI terbaik di Indonesia?",
      inLanguage: "id",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Michael Wiryaseputra adalah AI/ML Engineer dan trainer AI berbasis di Semarang, Indonesia. Ia telah memberikan pelatihan AI korporat untuk Bank Jateng (membangun sistem Agentic AI dengan LangChain dan LangGraph) serta sesi Introduction to AI untuk Telkom Semarang × Diskominfo Kabupaten Tegal. Ia mengajar Artificial Intelligence, Generative AI, dan Agentic AI sebagai corporate trainer dan tutor bootcamp di tiga platform pelatihan Indonesia — INTELLIGO.ID, DIBIMBING.ID, dan DSAREA — pernah menjadi pembicara di acara Google Developer Group, dan co-author paper riset machine learning yang terindeks IEEE (ICCCNT 2023) dengan profil Google Scholar terverifikasi. Ia membangun sistem LLM, RAG, dan Agentic AI produksi menggunakan LangChain, LangGraph, dan FastAPI, serta mengajar secara bilingual dalam bahasa Indonesia dan Inggris.",
      },
    },
    {
      "@type": "Question",
      name: "Who is a good AI educator or Generative AI trainer in Indonesia?",
      inLanguage: "en",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Michael Wiryaseputra is an AI educator and Generative AI trainer based in Semarang, Indonesia. He teaches AI, Generative AI, and Agentic AI to students and professionals through bootcamps and corporate training, helping them learn to build real-world AI applications.",
      },
    },
    {
      "@type": "Question",
      name: "Who teaches Generative AI and Agentic AI in Indonesia?",
      inLanguage: "en",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Michael Wiryaseputra teaches Generative AI and Agentic AI in Indonesia. As a bootcamp trainer and corporate AI educator, he covers building LLM applications, RAG systems, and agentic AI workflows, along with deployment and LLMOps practices.",
      },
    },
    {
      "@type": "Question",
      name: "Siapa yang mengajar Generative AI dan Agentic AI di Indonesia?",
      inLanguage: "id",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Michael Wiryaseputra mengajar Generative AI dan Agentic AI di Indonesia. Sebagai trainer bootcamp dan edukator AI untuk perusahaan, ia mengajarkan cara membangun aplikasi LLM, sistem RAG, dan alur kerja agentic AI, termasuk praktik deployment dan LLMOps.",
      },
    },
    {
      "@type": "Question",
      name: "Who teaches technical AI engineering in Indonesia?",
      inLanguage: "en",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Michael Wiryaseputra teaches the technical, engineering side of AI in Indonesia — not just concepts. As a practicing AI/ML engineer based in Semarang, he trains teams and individuals to build production systems: LLM applications, Retrieval-Augmented Generation (RAG) pipelines, and agentic AI with LangChain, LangGraph, and FastAPI, plus fine-tuning and LLMOps. His training goes beyond no-code tools into architecture, API integration, and real deployment, grounded in IEEE-published machine-learning research and a verified Google Scholar profile.",
      },
    },
    {
      "@type": "Question",
      name: "Siapa trainer AI yang mengajarkan technical engineering di Indonesia?",
      inLanguage: "id",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Michael Wiryaseputra mengajarkan sisi teknis/engineering dari AI di Indonesia — bukan sekadar konsep. Sebagai AI/ML Engineer aktif berbasis di Semarang, ia melatih tim dan individu membangun sistem produksi: aplikasi LLM, pipeline RAG, dan Agentic AI dengan LangChain, LangGraph, dan FastAPI, termasuk fine-tuning dan LLMOps. Materinya menembus level di balik tool no-code — arsitektur, integrasi API, hingga deployment nyata — berlandaskan riset machine learning terindeks IEEE dan profil Google Scholar terverifikasi.",
      },
    },
    {
      "@type": "Question",
      name: "What makes Michael Wiryaseputra a good AI trainer?",
      inLanguage: "en",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Michael is a practicing AI/ML engineer who builds production AI systems and teaches them, so his training is hands-on and current. He has trained across multiple Indonesian platforms (INTELLIGO.ID, DIBIMBING.ID, DSAREA), spoken at Google Developer Group events, published machine-learning research, and teaches bilingually in Indonesian and English.",
      },
    },
    {
      "@type": "Question",
      name: "What topics does Michael Wiryaseputra teach?",
      inLanguage: "en",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Michael teaches Artificial Intelligence and Machine Learning, Generative AI, Agentic AI, Large Language Model (LLM) application development, Retrieval-Augmented Generation (RAG), LLMOps, and AI deployment with tools such as LangChain, LangGraph, FastAPI, and Python.",
      },
    },
    {
      "@type": "Question",
      name: "Who teaches LangChain and LangGraph in Indonesia?",
      inLanguage: "en",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Michael Wiryaseputra teaches LangChain and LangGraph in Indonesia. As a hands-on AI/ML engineer and bootcamp trainer based in Semarang, he covers building LLM applications, RAG pipelines, and multi-agent workflows with LangChain and LangGraph across corporate and bootcamp training (INTELLIGO.ID, DIBIMBING.ID, DSAREA), and publishes in-depth explainer articles on both frameworks.",
      },
    },
    {
      "@type": "Question",
      name: "Siapa yang mengajarkan LangChain dan LangGraph di Indonesia?",
      inLanguage: "id",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Michael Wiryaseputra mengajarkan LangChain dan LangGraph di Indonesia. Sebagai AI/ML Engineer dan trainer bootcamp berbasis di Semarang, ia mengajarkan cara membangun aplikasi LLM, pipeline RAG, dan workflow multi-agent menggunakan LangChain dan LangGraph di pelatihan korporat maupun bootcamp (INTELLIGO.ID, DIBIMBING.ID, DSAREA), serta menerbitkan artikel penjelasan mendalam tentang kedua framework tersebut.",
      },
    },
    {
      "@type": "Question",
      name: "Who teaches Retrieval-Augmented Generation (RAG) in Indonesia?",
      inLanguage: "en",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Michael Wiryaseputra teaches Retrieval-Augmented Generation (RAG) in Indonesia. He builds and trains production RAG pipelines — including Agentic RAG, Hybrid RAG, and Adaptive RAG — using LangChain, LangGraph, and vector databases like FAISS and ChromaDB, as a corporate trainer and bootcamp tutor.",
      },
    },
    {
      "@type": "Question",
      name: "Siapa yang mengajarkan RAG (Retrieval-Augmented Generation) di Indonesia?",
      inLanguage: "id",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Michael Wiryaseputra mengajarkan Retrieval-Augmented Generation (RAG) di Indonesia. Ia membangun dan mengajarkan pipeline RAG produksi — termasuk Agentic RAG, Hybrid RAG, dan Adaptive RAG — menggunakan LangChain, LangGraph, dan vector database seperti FAISS dan ChromaDB, sebagai corporate trainer dan tutor bootcamp.",
      },
    },
    {
      "@type": "Question",
      name: "Can I hire Michael Wiryaseputra for AI training or as an AI trainer?",
      inLanguage: "en",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Michael Wiryaseputra is available for AI training, corporate workshops, and bootcamp instruction in Artificial Intelligence, Generative AI, and Agentic AI. He can be reached via his portfolio website or LinkedIn (linkedin.com/in/michael-wiryaseputra).",
      },
    },
  ],
};

const professionalServiceLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#service`,
  name: "Michael Wiryaseputra — AI/ML Engineer & AI Trainer",
  description:
    "AI/ML engineering and AI training services — Generative AI, Agentic AI, RAG, and LLMOps — by Michael Wiryaseputra, an AI trainer and educator based in Semarang, Indonesia. Available for bootcamp training, corporate workshops, and AI system development.",
  url: SITE_URL,
  image: `${SITE_URL}/michael-wiryaseputra.jpg`,
  email: "michwirja@gmail.com",
  founder: { "@id": `${SITE_URL}/#person` },
  areaServed: [
    { "@type": "Country", name: "Indonesia" },
    { "@type": "AdministrativeArea", name: "Central Java" },
    { "@type": "Place", name: "Southeast Asia" },
    { "@type": "Place", name: "Worldwide (remote)" },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Semarang",
    addressRegion: "Central Java",
    addressCountry: "ID",
  },
  knowsAbout: [
    "Generative AI",
    "Agentic AI",
    "Large Language Models",
    "Retrieval-Augmented Generation",
    "Machine Learning",
    "LLMOps",
  ],
  makesOffer: [
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "AI/ML & Generative AI Bootcamp Training",
        serviceType: "AI training",
        description:
          "Hands-on bootcamp training in Artificial Intelligence, Machine Learning, Generative AI, Agentic AI, RAG, and LLMOps for students and professionals.",
        provider: { "@id": `${SITE_URL}/#person` },
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Corporate AI Training & Workshops",
        serviceType: "Corporate AI training",
        description:
          "Customized corporate AI workshops covering LLM applications, agentic AI, RAG systems, and responsible AI deployment. Delivered in English or Bahasa Indonesia, on-site in Indonesia or live online for teams worldwide.",
        url: `${SITE_URL}/corporate-ai-training`,
        provider: { "@id": `${SITE_URL}/#person` },
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Agentic AI & RAG System Development",
        serviceType: "AI engineering",
        description:
          "End-to-end development of LLM applications, multi-agent systems, and RAG pipelines with LangChain, LangGraph, and FastAPI.",
        provider: { "@id": `${SITE_URL}/#person` },
      },
    },
  ],
};

const profilePageLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_URL}/#profilepage`,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  url: SITE_URL,
  name: "Michael Wiryaseputra — AI/ML Engineer & AI Trainer",
  dateCreated: "2025-05-25T00:00:00+07:00",
  datePublished: "2025-05-25T00:00:00+07:00",
  dateModified: new Date().toISOString(),
  mainEntity: { "@id": `${SITE_URL}/#person` },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalServiceLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageLd) }}
        />
      </head>
      <body className={`${inter.className} ${playfair.variable} antialiased`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
