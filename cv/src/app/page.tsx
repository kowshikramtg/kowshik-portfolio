import type { Metadata } from "next";
import { RESUME_DATA } from "@/data/resume-data";
import { HomePage } from "@/components/home-page";

const siteUrl = RESUME_DATA.personalWebsiteUrl;

export const metadata: Metadata = {
  ...(siteUrl ? { alternates: { canonical: "/" } } : {}),
};

const person = {
  "@type": "Person",
  name: RESUME_DATA.name,
  email: `mailto:${RESUME_DATA.contact.email}`,
  description: RESUME_DATA.summary,
  ...(siteUrl
    ? {
        "@id": `${siteUrl}/#person`,
        url: siteUrl,
        image: `${siteUrl}${RESUME_DATA.avatarUrl}`,
      }
    : {}),
  alumniOf: RESUME_DATA.education.map((education) => ({
    "@type": "CollegeOrUniversity",
    name: education.school,
  })),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bengaluru",
    addressCountry: "IN",
  },
  knowsAbout: [
    "Speech AI",
    "Indic-language AI",
    "Machine Learning",
    "Large Language Models",
    "Backend Engineering",
    "AI Infrastructure",
    "Open Source",
  ],
  sameAs: RESUME_DATA.contact.social.map((social) => social.url),
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": siteUrl
    ? [
        person,
        {
          "@type": "WebSite",
          "@id": `${siteUrl}/#website`,
          url: siteUrl,
          name: RESUME_DATA.name,
          description: RESUME_DATA.about,
          publisher: { "@id": `${siteUrl}/#person` },
          inLanguage: "en",
        },
        {
          "@type": "ProfilePage",
          "@id": `${siteUrl}/#profile`,
          url: siteUrl,
          mainEntity: { "@id": `${siteUrl}/#person` },
          isPartOf: { "@id": `${siteUrl}/#website` },
        },
      ]
    : [person],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HomePage />
    </>
  );
}
