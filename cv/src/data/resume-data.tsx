import { BarChart3, BookOpen, BrainCircuit } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";

export const RESUME_DATA = {
  name: "Kowshik T G",
  initials: "KTG",
  location: "Bengaluru, India",
  about: "AI Researcher, ML & Software Engineering Student",
  summary:
    "I’m an Information Science and Engineering student at JSSATE in Bengaluru. I build software around language models, semantic search and backend workflows, and I’m exploring speech AI, agentic systems and scalable software.",
  avatarUrl: "/kowshik-avatar.jpg",
  personalWebsiteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "",
  resumeUrl: "/Kowshik_T_G_Resume.pdf",
  extendedBio: `
## About me

I’m studying Information Science and Engineering at JSS Academy of Technical Education. My projects include a candidate-ranking system, a research assistant built around a multi-step LLM workflow, and a metro journey companion with graph-based routing and simulated journey updates.

I’m interested in AI/ML, LLMs and agentic systems, speech AI, backend engineering, and distributed and scalable systems. I like understanding how the pieces fit together, from data and model behavior to the APIs and interfaces people use.

## What I’m working on

I’m exploring speech activity detection, Indic speech data and speech-AI research. Some of this work is ongoing and not yet ready to share with public datasets, methods or results. I’m also continuing to study model fine-tuning and the trade-offs involved in building practical AI systems.

## Get in touch

I’m happy to talk about my projects, AI/ML, backend systems or open-source contributions. Reach me at [kowshik1618@gmail.com](mailto:kowshik1618@gmail.com).
`,
  contact: {
    email: "kowshik1618@gmail.com",
    social: [
      {
        name: "GitHub",
        url: "https://github.com/kowshikramtg",
        icon: GitHubIcon,
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/kowshiktg",
        icon: LinkedInIcon,
      },
      {
        name: "Hugging Face",
        url: "https://huggingface.co/kowshiktg",
        icon: BrainCircuit,
      },
      {
        name: "Medium",
        url: "https://kowshiktg3014.medium.com/",
        icon: BookOpen,
      },
      {
        name: "Kaggle",
        url: "https://www.kaggle.com/kowshiktg",
        icon: BarChart3,
      },
    ],
  },
  education: [
    {
      school: "JSS Academy of Technical Education",
      degree: "BE in Information Science and Engineering · GPA: 8.74",
      start: "July 2023",
      end: "May 2027",
    },
  ],
  work: [
    {
      company: "TourEase & MindCare",
      link: "https://github.com/Suhani1234-5/TourEase/graphs/contributors?all=1",
      badges: ["GSSoC '26", "Hacktoberfest '25"],
      title: "Open-source contributor",
      start: "October 2025",
      end: "July 2026",
      description:
        "Contributed carousel components, Bento-grid layouts and landing-page refinements to TourEase. I also worked on MindCare’s centralized state management and FAQ interface, and coordinated with maintainers and contributors.",
    },
  ],
  skills: [
    "AI/ML/DL: PyTorch, Transformers, Sentence Transformers, LangGraph, Neural Networks, CNNs, Optimizers, Quantization, PEFT",
    "Speech AI: ASR, VAD, TTS, Voice Transformers",
    "Python Libraries: scikit-learn, NumPy, pandas, matplotlib, Pydantic",
    "Backend: Python, FastAPI, Flask, Express, REST APIs, WebSockets",
    "Databases: SQLite, MongoDB, MySQL, ChromaDB",
    "Data Science: EDA",
    "Frontend & Mobile: TypeScript, React, Next.js, React Native, Expo",
    "Research APIs: OpenAlex, Gemini",
  ],
  researchProjects: [
    {
      title: "Hiring Intelligence Engine",
      techStack: [
        "Python",
        "FastAPI",
        "Next.js",
        "SQLite",
        "Sentence Transformers",
      ],
      description:
        "I built a candidate-ranking system that combines precomputed candidate data with semantic similarity. Its FastAPI service and Next.js interface use a local SQLite-backed ranking path designed for CPU-only, offline use; I have not published benchmark results.",
      link: {
        label: "GitHub",
        href: "https://github.com/kowshikramtg/Recruiter-Engine",
      },
    },
    {
      title: "Resonance AI",
      techStack: [
        "Python",
        "FastAPI",
        "React",
        "LangGraph",
        "OpenAlex",
        "Gemini",
      ],
      description:
        "I built a research assistant with a LangGraph workflow for extracting a research direction, searching OpenAlex, identifying possible gaps and drafting manuscript sections with Gemini.",
      link: {
        label: "GitHub",
        href: "https://github.com/kowshikramtg/resonance_ai",
      },
    },
    {
      title: "Namma Metro Journey Companion",
      techStack: [
        "Python",
        "FastAPI",
        "React Native",
        "Expo",
        "Dijkstra",
        "WebSockets",
      ],
      description:
        "I built a metro journey app that finds routes over a 64-station graph and provides schedule-derived train simulation and WebSocket journey updates. Train movement is simulated; ticket payment is mocked and crowd estimation is a placeholder.",
      link: {
        label: "GitHub & screenshots",
        href: "https://github.com/kowshikramtg/Namma_Metro-adv-feature/blob/main/README.md",
      },
    },
    {
      title: "Recruiter Engine MiniLM",
      techStack: [
        "Sentence Transformers",
        "MiniLM",
        "384-dimensional embeddings",
      ],
      description:
        "I published a sentence-similarity model for candidate and job-description matching. I’m not listing download counts because the available counts have differed across sources.",
      link: {
        label: "Hugging Face",
        href: "https://huggingface.co/kowshiktg/recruiter-engine-minilm",
      },
    },
    {
      title: "PageRover",
      techStack: ["Chrome Extension", "Manifest V3", "React", "JavaScript"],
      description:
        "A private Chrome extension I built and use. Its React popup and page scripts support text highlighting and editing, reading assistance, AI-based text tools, document export and color-vision filters. The repository and supporting paper are not public.",
    },
    {
      title: "PowerPredict",
      techStack: [
        "Team project",
        "Machine learning",
        "Backend APIs",
        "Forecasting",
      ],
      description:
        "A team-built electricity forecasting system. I worked on model training and hyperparameter tuning, backend APIs and features for live and future usage predictions with information to support consumption planning.",
      link: {
        label: "Live demo",
        href: "https://powerpredict.vercel.app/",
      },
    },
  ],
  open_source: [
    "https://github.com/kowshikramtg/Recruiter-Engine",
    "https://github.com/kowshikramtg/resonance_ai",
    "https://github.com/kowshikramtg/Namma_Metro-adv-feature",
    "https://github.com/kowshikramtg/DeepLearningAndNN",
  ],
  extraCurricular: [
    {
      title: "Open-source contributions",
      description:
        "Contributed to TourEase during GSSoC '26 and Hacktoberfest '25, with frontend work, some backend contributions and coordination with maintainers.",
    },
  ],
  publications: [],
  achievements: [],
  blogs: [
    {
      slug: "optimizers",
      title: "Optimizers in Machine Learning and DL",
      date: "2026-11-09",
      excerpt:
        "A small neural-network walkthrough of backpropagation and how SGD, momentum, RMSProp and Adam update model parameters.",
      externalUrl: "https://kowshiktg3014.medium.com/optimizers-b313185dd432",
      tags: ["Neural Networks", "Backpropagation", "Optimization"],
      readingTime: "Article",
      clapCount: 100,
      responseCount: 1,
      published: true,
    },
    {
      slug: "bunking-classes-keeping-minimal-required-attendance",
      title: "Bunking Classes: Keeping Minimal Required Attendance",
      date: "2025-12-15",
      excerpt:
        "I built an attendance calculator that works out how many classes can be missed while keeping the required attendance percentage.",
      externalUrl:
        "https://kowshiktg3014.medium.com/bunking-classes-keeping-minimal-required-attendance-82098105ec2e",
      tags: ["Software Engineering", "React", "Web Development"],
      readingTime: "Article",
      clapCount: 0,
      responseCount: 0,
      published: true,
    },
  ],
} as const;
