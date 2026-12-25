import type { Status } from "@/lib/status";

/** A single verifiable figure. `source` is a repository path or URL. */
export interface Fact {
  label: string;
  value: string;
  source?: string;
}

export interface Flagship {
  slug: "kannada-slm" | "webmind" | "hiring-intelligence-engine";
  index: string;
  title: string;
  dimension: "Research" | "Engineering";
  /** One sentence; no adjectives that need proving. */
  summary: string;
  status: Status[];
  facts: Fact[];
  /** Honest limit stated next to the work, not buried. */
  caveat: string;
  repo: string;
  /** Internal case-study route, once it exists. */
  page?: string;
}

export const FLAGSHIP: Flagship[] = [
  {
    slug: "kannada-slm",
    index: "01",
    title: "Kannada_SLM",
    dimension: "Research",
    summary:
      "Kannada voice input and speech representations: voice activity detection, SraVaani encoder embeddings, prosody and backchannel work, and Svara-TTS adaptation on IndicVoices-R.",
    status: ["implemented", "evaluated", "in-progress"],
    facts: [
      {
        label: "IndicVoices Kannada rows used for encoder fine-tuning",
        value: "313,221 train · 4,126 validation",
        source: "first_module/README.md",
      },
      {
        label: "SraVaani mean encoder latency, baseline → fine-tuned (27-clip pilot)",
        value: "313.97 → 275.86 ms",
        source: "first_module/README.md",
      },
      {
        label: "Curated TTS corpus (IndicVoices-R Kannada)",
        value: "3,105 utterances · 6.60 h · 120 speakers",
        source: "third_module/phase2_dataset_audit.md",
      },
    ],
    caveat:
      "Research prototype. Components exist and several are evaluated; the speech-to-reasoner-to-speech path is proposed, not built.",
    repo: "https://github.com/Imkumar80/KannadaSLM",
    page: "/work/kannada-slm",
  },
  {
    slug: "webmind",
    index: "02",
    title: "WebMind",
    dimension: "Engineering",
    summary:
      "Self-hostable assistant infrastructure for websites and applications. It answers, cites and charts using only what the signed-in user is permitted to see.",
    status: ["implemented", "tested"],
    facts: [
      {
        label: "Python tests passed, of 804 collected (0 failed)",
        value: "758 · security gate 259",
        source: "pytest, 25 Dec 2026",
      },
      {
        label: "Retrieval",
        value: "Vector + BM25 with reciprocal-rank fusion, cited",
        source: "README.md",
      },
      {
        label: "Release",
        value: "Alpha 0.1.0, not published to PyPI or npm",
        source: "README.md",
      },
    ],
    caveat:
      "Alpha. No load testing, and no telemetry or Prometheus metrics yet; the audit log is the observability surface.",
    repo: "https://github.com/kowshikramtg/WebMind",
    page: "/work/webmind",
  },
  {
    slug: "hiring-intelligence-engine",
    index: "03",
    title: "Hiring Intelligence Engine",
    dimension: "Engineering",
    summary:
      "Candidate ranking that replaces keyword matching with Role DNA, MiniLM semantic alignment and explainable scores, computed offline and served from SQLite without network access.",
    status: ["implemented", "published"],
    facts: [
      {
        label: "Candidate profiles processed by the pipeline",
        value: "100,000",
        source: "README.md",
      },
      {
        label: "Published model: fine-tuned MiniLM, embedding size",
        value: "384-d · 8,500 training pairs",
        source: "huggingface.co/kowshiktg/recruiter-engine-minilm",
      },
      {
        label: "Model downloads, all-time (Hugging Face, 25 Dec 2026)",
        value: "325",
        source: "huggingface.co/api/models",
      },
    ],
    caveat:
      "No ranking-quality or latency benchmark has been recorded, so none is claimed.",
    repo: "https://github.com/kowshikramtg/Recruiter-Engine",
    page: "/work/hiring-intelligence-engine",
  },
];

export interface OtherProject {
  title: string;
  description: string;
  stack: string[];
  status: Status;
  links: { label: string; href: string }[];
}

export const OTHER_PROJECTS: OtherProject[] = [
  {
    title: "Resonance AI",
    description:
      "Research assistant built on a LangGraph workflow: extracts a research direction, searches OpenAlex, flags possible gaps, and drafts manuscript sections in Markdown and LaTeX with Gemini.",
    stack: ["FastAPI", "React", "LangGraph", "OpenAlex"],
    status: "implemented",
    links: [
      { label: "GitHub", href: "https://github.com/kowshikramtg/resonance_ai" },
    ],
  },
  {
    title: "PageRover",
    description:
      "Manifest V3 browser extension: in-page highlighting and formatting with undo and redo, AI grammar and rewrite, translation, read-aloud, document export and colour-vision assistance.",
    stack: ["Chrome extension", "React", "JavaScript", "Python"],
    status: "implemented",
    links: [
      { label: "GitHub", href: "https://github.com/kowshikramtg/PageRover" },
    ],
  },
  {
    title: "Namma Metro Journey Companion",
    description:
      "Route finding over a 64-station graph with schedule-derived train simulation and WebSocket journey updates. Train movement is simulated, payment is mocked and crowd estimation is a placeholder.",
    stack: ["FastAPI", "React Native", "Dijkstra", "WebSockets"],
    status: "implemented",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/kowshikramtg/Namma_Metro-adv-feature",
      },
    ],
  },
  {
    title: "PowerPredict",
    description:
      "Team-built electricity forecasting system. My part: model training and hyperparameter tuning, and backend APIs for live and future usage predictions.",
    stack: ["Machine learning", "Backend APIs", "Forecasting"],
    status: "implemented",
    links: [{ label: "Live", href: "https://powerpredict.vercel.app/" }],
  },
  {
    title: "TypeIt",
    description:
      "Real-time typing platform with live statistics, multiplayer rounds, daily challenges and themes, built from reusable hooks.",
    stack: ["TypeScript", "React"],
    status: "implemented",
    links: [
      { label: "Live", href: "https://typit-seven.vercel.app" },
      { label: "GitHub", href: "https://github.com/kowshikramtg/TypeIt" },
    ],
  },
  {
    title: "Tasks",
    description:
      "Mobile-first progressive web app for tasks, reminders and deadlines. Data stays on the device in IndexedDB.",
    stack: ["React", "TypeScript", "Tailwind CSS", "IndexedDB"],
    status: "implemented",
    links: [
      { label: "Live", href: "https://tasks-beryl-five.vercel.app/" },
      { label: "GitHub", href: "https://github.com/kowshikramtg/Tasks" },
    ],
  },
];
