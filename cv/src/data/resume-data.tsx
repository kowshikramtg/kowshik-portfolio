import { BookOpen, BrainCircuit, Code2, Trophy } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";

export const RESUME_DATA = {
  name: "Kowshik T G",
  initials: "KTG",
  location: "Bengaluru, India",
  about: "Speech AI, AI infrastructure and applied machine learning",
  summary:
    "I build speech systems for Kannada and other Indic languages, backend infrastructure for AI products, and applied machine-learning systems. Information Science and Engineering at JSS Academy of Technical Education, Bengaluru (graduating 2027, GPA 8.74).",
  avatarUrl: "/kowshik-avatar.jpg",
  personalWebsiteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "",
  resumeUrl: "/Kowshik_T_G_Resume.pdf",
  extendedBio: `
## Focus

Three areas: speech AI for Indic languages, backend and infrastructure for AI products, and applied machine learning. I am interested in how data, model behaviour, APIs and interfaces fit together, and I try to publish what I build with its limits stated.

## Now

- Kannada speech research: voice activity detection, SraVaani encoder embeddings and Kannada TTS adaptation, in the Kannada_SLM repository.
- WebMind, a permission-aware assistant infrastructure, currently at alpha.
- A diabetic-retinopathy grading paper accepted at IEEE ACOIT 2027.

## Get in touch

Reach me at [kowshik1618@gmail.com](mailto:kowshik1618@gmail.com).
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
        url: "https://www.linkedin.com/in/kowshiktg/",
        icon: LinkedInIcon,
      },
      {
        name: "Hugging Face",
        url: "https://huggingface.co/kowshiktg",
        icon: BrainCircuit,
      },
      {
        name: "LeetCode",
        url: "https://leetcode.com/u/kowshik_t_g/",
        icon: Code2,
      },
      {
        name: "Codeforces",
        url: "https://codeforces.com/profile/kowshik1618",
        icon: Trophy,
      },
      {
        name: "Medium",
        url: "https://kowshiktg3014.medium.com/",
        icon: BookOpen,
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
  skills: [
    "Speech AI: ASR, VAD (TEN VAD, Silero), TTS, speech embeddings, prosody features",
    "ML: PyTorch, Transformers, Sentence Transformers, PEFT/LoRA, scikit-learn, LangGraph",
    "Backend: Python, FastAPI, SQLAlchemy, REST, WebSockets, pytest, GitHub Actions",
    "Data: SQLite, PostgreSQL, MongoDB, MySQL, Redis",
    "Frontend: TypeScript, React, Next.js, Svelte, React Native",
    "Tools: Docker, Git, Hugging Face, Vercel",
  ],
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
