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
    date: "Jul–Sep 2025",
    detail: "8-week course; final score 62 recorded on the certificate.",
    href: "https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL25CS149S53210055309182849",
    linkLabel: "Certificate",
  },
  {
    title: "Complete Data Science, Machine Learning, DL, NLP Bootcamp",
    org: "Udemy",
    date: "Course completion",
    detail: "Udemy course completion certificate.",
    href: "https://www.udemy.com/certificate/UC-5e58597b-9f28-4eb8-a9c3-d059b129a515/",
    linkLabel: "Certificate",
  },
];

export const ACHIEVEMENTS: Row[] = [
  {
    title: "Fine-tuned embedding model published",
    org: "Hugging Face",
    date: "Sep 2026",
    detail:
      "recruiter-engine-minilm: 325 all-time downloads when checked on 25 Dec 2026.",
    href: "https://huggingface.co/kowshiktg/recruiter-engine-minilm",
    linkLabel: "Model",
  },
  {
    title: "Pull requests merged into OneBusAway wayfinder",
    org: "OneBusAway",
    date: "Nov–Dec 2026",
    detail: "Two merged after maintainer review.",
    href: "/open-source",
    linkLabel: "Contributions",
  },
  {
    title: "GSSoC'26 pull requests approved as advanced",
    org: "GirlScript Summer of Code",
    date: "May–Jul 2026",
    detail:
      "Maintainer labels gssoc:approved and level:advanced on two merged TourEase pull requests.",
    href: "https://github.com/Suhani1234-5/TourEase/pull/610",
    linkLabel: "Pull request",
  },
];

export const COMMUNITY: Row[] = [
  {
    title: "Designer and developer, JSSATEB Alumni website",
    org: "JSS Academy of Technical Education",
    date: "Site updated Jul 2026",
    detail: "Credited by name in the live site's footer.",
    href: "https://jssatebalumni.com/",
    linkLabel: "Website",
  },
  {
    title: "Open-source contributor",
    org: "GSSoC'26 and Hacktoberfest 2025",
    date: "Oct 2025 – Jul 2026",
    detail: "Merged work recorded under both programmes.",
    href: "/open-source",
    linkLabel: "Programmes",
  },
  {
    title: "Technical core member",
    org: "GDG JSSATE-B",
    date: "—",
    detail: "Workshops and mentoring.",
    note: "Stated on my résumé; no public record found.",
  },
  {
    title: "Vice head, VERVE 2024",
    org: "JSSATE",
    date: "2024",
    detail: "Led a college event.",
    note: "Stated on my résumé; no public record found.",
  },
];
