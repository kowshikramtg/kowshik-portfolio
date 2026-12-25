/**
 * Certificates, achievements and community work. Every row carries an
 * evidence link, or says plainly that none was found. See
 * docs/evidence-register.md.
 */
export interface Row {
  title: string;
  org: string;
  date: string;
  /** What the evidence shows. */
  detail: string;
  href?: string;
  linkLabel?: string;
  /** Shown when the claim comes from the résumé only. */
  note?: string;
}

export const CERTIFICATES: Row[] = [
  {
    title: "Introduction to Machine Learning",
    org: "NPTEL",
    date: "2025",
    detail: "",
    href: "https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL25CS149S53210055309182849",
    linkLabel: "Certificate",
  },
  {
    title: "Data Science, ML, DL, NLP Bootcamp",
    org: "Udemy",
    date: "",
    detail: "",
    href: "https://www.udemy.com/certificate/UC-5e58597b-9f28-4eb8-a9c3-d059b129a515/",
    linkLabel: "Certificate",
  },
];

export const ACHIEVEMENTS: Row[] = [
  {
    title: "Published fine-tuned embedding model",
    org: "Hugging Face",
    date: "2026",
    detail: "",
    href: "https://huggingface.co/kowshiktg/recruiter-engine-minilm",
    linkLabel: "Model",
  },
  {
    title: "Two PRs merged into OneBusAway wayfinder",
    org: "OneBusAway",
    date: "2026",
    detail: "",
    href: "/open-source",
    linkLabel: "PRs",
  },
  {
    title: "GSSoC'26 PRs labelled advanced",
    org: "GirlScript Summer of Code",
    date: "2026",
    detail: "",
    href: "https://github.com/Suhani1234-5/TourEase/pull/610",
    linkLabel: "PR",
  },
];

export const COMMUNITY: Row[] = [
  {
    title: "Designer and developer, alumni website",
    org: "JSSATE",
    date: "2026",
    detail: "",
    href: "https://jssatebalumni.com/",
    linkLabel: "Site",
  },
  {
    title: "Open-source contributor",
    org: "GSSoC'26, Hacktoberfest 2025",
    date: "2025–26",
    detail: "",
    href: "/open-source",
    linkLabel: "PRs",
  },
  {
    title: "Technical core member",
    org: "GDG JSSATE-B",
    date: "",
    detail: "",
    note: "résumé-stated",
  },
  {
    title: "Vice head, VERVE 2024",
    org: "JSSATE",
    date: "2024",
    detail: "",
    note: "résumé-stated",
  },
];
