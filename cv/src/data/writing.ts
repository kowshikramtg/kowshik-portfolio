/**
 * Curated technical articles from the Medium publication.
 *
 * Metrics are the public ones Medium shows on the profile page, read on
 * 25 Dec 2026. Views and readers are private to the author's Medium dashboard,
 * so they are not shown and nothing is estimated from claps.
 * Ranking: claps, then responses, then newest first. Not an official score.
 */
export const MEDIUM_URL = "https://kowshiktg3014.medium.com/";
export const WRITING_CHECKED = "2026-12-25";

export interface Article {
  title: string;
  url: string;
  /** Publication date, ISO. */
  published: string;
  /** Medium's reading-time estimate, rounded to whole minutes. */
  readMinutes: number;
  topic: string;
  claps: number;
  responses: number;
}

const ARTICLES: Article[] = [
  {
    title: "Optimizers",
    url: "https://kowshiktg3014.medium.com/optimizers-b313185dd432",
    published: "2026-11-09",
    readMinutes: 2,
    topic: "Deep learning · Backpropagation and optimizers",
    claps: 100,
    responses: 1,
  },
  {
    title:
      "One Model, Two Worlds: Inside NVIDIA’s Nemotron-Labs-Unified-ASR-0.6B",
    url: "https://kowshiktg3014.medium.com/one-model-two-worlds-inside-nvidias-nemotron-labs-unified-asr-0-6b-1207a92c4a82",
    published: "2026-10-28",
    readMinutes: 7,
    topic: "Speech AI · ASR model architecture",
    claps: 92,
    responses: 2,
  },
  {
    title: "Optimizers in Machine Learning and DL",
    url: "https://kowshiktg3014.medium.com/optimizers-in-machine-learning-and-dl-02ae63c20f67",
    published: "2026-10-28",
    readMinutes: 4,
    topic: "Machine learning · Optimization",
    claps: 0,
    responses: 0,
  },
  {
    title:
      "What a Kaggle Competition Taught Me About Building ML Systems on Real-World Data",
    url: "https://kowshiktg3014.medium.com/what-a-kaggle-competition-taught-me-about-building-ml-systems-on-real-world-data-65ded5e705d3",
    published: "2026-08-29",
    readMinutes: 2,
    topic: "Deep learning · Engineering lessons",
    claps: 0,
    responses: 0,
  },
  {
    title: "All-Mini sentence transformers..",
    url: "https://kowshiktg3014.medium.com/all-mini-sentence-transformers-cac54bc78262",
    published: "2026-09-05",
    readMinutes: 1,
    topic: "NLP · Sentence embeddings",
    claps: 6,
    responses: 0,
  },
  {
    title: "PowerPredict solution..",
    url: "https://kowshiktg3014.medium.com/powerpredict-solution-ed14d22f9f6d",
    published: "2026-06-07",
    readMinutes: 1,
    topic: "Applied ML · Electricity forecasting",
    claps: 0,
    responses: 0,
  },
  {
    title: "Bunking Classes: Keeping Minimal Required Attendance",
    url: "https://kowshiktg3014.medium.com/bunking-classes-keeping-minimal-required-attendance-82098105ec2e",
    published: "2025-12-15",
    readMinutes: 1,
    topic: "Software engineering · React",
    claps: 0,
    responses: 0,
  },
  {
    title: "Application of Hasse diagram in Space missions",
    url: "https://kowshiktg3014.medium.com/application-of-hasse-diagram-in-space-missions-0a10807acca7",
    published: "2025-06-30",
    readMinutes: 2,
    topic: "Discrete mathematics · Applications",
    claps: 0,
    responses: 0,
  },
];

export const RANKED_ARTICLES: Article[] = [...ARTICLES].sort(
  (a, b) =>
    b.claps - a.claps ||
    b.responses - a.responses ||
    b.published.localeCompare(a.published),
);
