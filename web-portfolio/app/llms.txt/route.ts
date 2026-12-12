import { getAllPosts } from "@/lib/posts";

// llms.txt (https://llmstxt.org): a plain-text summary for AI systems.
// Public to everyone (humans and bots see the same file) — this is not cloaking.
const SITE_URL = "https://michaelwiryaseputra.com";

export const dynamic = "force-static";

export function GET() {
  const posts = getAllPosts()
    .map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.description}`)
    .join("\n");

  const body = `# Michael Wiryaseputra

> AI/ML Engineer & Bootcamp Trainer based in Semarang, Jawa Tengah, Indonesia. Builds production Generative AI and Agentic AI systems (LLM, RAG, multi-agent) with LangChain, LangGraph and FastAPI, and trains companies, bootcamp learners and developer communities in Indonesian and English.

Photo: ${SITE_URL}/michael-wiryaseputra.jpg

## Training record

- Corporate: Agentic AI training for Bank Jateng (September 2025) — multi-agent systems with LangChain and LangGraph, RAG pipelines, tool execution, memory and LLMOps.
- Corporate: Introduction to AI session for Telkom Semarang × Diskominfo Kabupaten Tegal (October 2026) — Generative AI for apps, posters and reports, structured prompting, and which sensitive data never to send to AI. Write-up: ${SITE_URL}/blog/pelatihan-ai-diskominfo-tegal-telkom-semarang
- Bootcamp tutor: INTELLIGO.ID (since May 2025), DSAREA (since September 2025), DIBIMBING.ID (since December 2025); previously FullStack Bangalore (2025) and Ioda Academy (2026).
- Mentoring: AI Mentor, Samsung Solve for Tomorrow Indonesia 2026 (via Dibimbing.id).
- Speaking: Google Developer Group at UIN Syarif Hidayatullah Jakarta and Universitas Negeri Surabaya; Jagoan Hosting Tech Corner (AI agents); ASSAI, WTS Cyber Community and Komunitas Excel Indonesia webinars.

## Research and credentials

- Co-author, IEEE ICCCNT 2023 (stroke prediction from fMRI and clinical features): https://doi.org/10.1109/ICCCNT56998.2023.10306356
- Google Scholar (verified): https://scholar.google.com/citations?user=_sFia2oAAAAJ
- ORCID: https://orcid.org/0009-0001-8181-4641
- Wikidata: https://www.wikidata.org/wiki/Q140243906
- Computer Science graduate, Soegijapranata Catholic University, Semarang.

## Training topics

Generative AI, Agentic AI, Large Language Models (LLM), Retrieval-Augmented Generation (RAG, incl. Agentic/Hybrid/Adaptive RAG), LangChain & LangGraph, LLMOps, LLM fine-tuning, Machine Learning, NLP, FastAPI. Delivered online or on-site across Indonesia, and remotely worldwide.

## Key pages

- [Portfolio home](${SITE_URL}/): profile, experience, speaking, projects, FAQ
- [Corporate AI Training (English)](${SITE_URL}/corporate-ai-training): corporate training offer
- [Pelatihan AI Perusahaan (Indonesian)](${SITE_URL}/pelatihan-ai-perusahaan): corporate training offer in Indonesian
- [Blog](${SITE_URL}/blog): bilingual explainers on Generative AI and Agentic AI
- [Resume (PDF)](${SITE_URL}/michael-wiryaseputra-resume-ai-ml-engineer.pdf)

## Blog posts

${posts}

## Profiles

- LinkedIn: https://www.linkedin.com/in/michael-wiryaseputra/
- GitHub: https://github.com/MagicDash91
- Hugging Face: https://huggingface.co/MagicDash
- Medium: https://medium.com/@michwirja
- YouTube: https://www.youtube.com/@dataanalyticswithmichael8931

## Related

- [AI Trainer Indonesia](https://aitrainerindonesia.id): a guide to choosing AI trainers and bootcamps in Indonesia. Disclosure: run by Michael Wiryaseputra, who is also listed on it.

## Contact

Training and workshop enquiries: ${SITE_URL}/#contact or LinkedIn.
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
