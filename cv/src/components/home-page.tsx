"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { RESUME_DATA } from "@/data/resume-data";
import { HoverNavbar } from "@/components/hover-navbar";
import { ArticleList } from "@/components/article-list";
import { ProblemSolving } from "@/components/problem-solving";
import { RecognitionGroup } from "@/components/recognition-list";
import { CERTIFICATES, ACHIEVEMENTS, COMMUNITY } from "@/data/recognition";
import { MEDIUM_URL } from "@/data/writing";
import { InteractiveSkills } from "@/components/interactive-skills";
import { HyperText } from "@/components/magicui/hyper-text";
import { AboutMeMorph } from "@/components/about-me-morph";
import { SectionHeading } from "@/components/ui/section-heading";
import { IdentityStrip } from "@/components/identity-strip";
import { FlagshipList } from "@/components/flagship-list";
import { FLAGSHIP } from "@/data/projects";
import { PROFILES } from "@/data/footprint";
import { MILESTONES } from "@/data/research";
import { StatusBadge } from "@/components/ui/status-badge";
import { PR_COUNTS, PULL_REQUESTS, prUrl } from "@/data/open-source";

const INTRO_SEEN_KEY = "intro-seen";

// Runs before paint: skip the intro for repeat visits in this session and for
// visitors who prefer reduced motion, without a flash of the overlay.
const introGuardScript = `try{if(sessionStorage.getItem("${INTRO_SEEN_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.dataset.introSeen="1"}}catch(e){}`;

const NameAnimation = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (document.documentElement.dataset.introSeen) {
      setVisible(false);
      return;
    }
    try {
      sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {}

    document.body.style.overflow = "hidden";
    const timer = setTimeout(() => setVisible(false), 2200);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (!visible) document.body.style.overflow = "";
  }, [visible]);

  const nameWords = RESUME_DATA.name.split(" ");

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: introGuardScript }} />
      <AnimatePresence>
        {visible && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="intro-overlay fixed inset-0 z-[60] flex items-center justify-center bg-white px-4 print:hidden"
          >
            <div className="relative">
              <div
                className="absolute inset-0 -z-10 opacity-5"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, rgba(0,0,0,0.1) 1px, transparent 1px)",
                  backgroundSize: "50px 50px",
                }}
              />
              <div className="relative flex flex-wrap justify-center gap-x-4 text-center">
                {nameWords.map((word, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 * index, duration: 0.5 }}
                    className="overflow-hidden"
                  >
                    <HyperText className="bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 bg-clip-text text-4xl font-bold text-transparent sm:text-6xl lg:text-9xl">
                      {word}
                    </HyperText>
                  </motion.div>
                ))}
              </div>
              <motion.div
                className="mt-2 text-center md:mt-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <HyperText className="text-sm tracking-wide text-gray-600">
                  {RESUME_DATA.about}
                </HyperText>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export function HomePage() {
  const commandLinks = [
    { url: "/", title: "Home" },
    { url: "/work", title: "All work" },
    { url: "/research", title: "AI/ML Research" },
    { url: "/blog", title: "Writing" },
    ...RESUME_DATA.contact.social.map((social) => ({
      url: social.url,
      title: social.name,
    })),
  ];

  return (
    <main id="main" className="container relative mx-auto px-4 pb-32 pt-8 sm:px-6 md:px-12 md:pt-16 print:p-12">
      <HoverNavbar links={commandLinks} />
      <div
        id="top"
        className="mx-auto w-full max-w-4xl space-y-12 bg-white sm:space-y-14 print:space-y-6"
      >
        <header className="flex items-start justify-between gap-4 sm:items-center sm:gap-6">
          <div className="min-w-0 flex-1 space-y-2">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {RESUME_DATA.name}
            </h1>
            <p className="max-w-md text-pretty font-mono text-sm text-muted-foreground">
              {RESUME_DATA.about}
            </p>
            <nav
              aria-label="Profiles and contact"
              className="flex flex-wrap gap-1.5 pt-2 print:hidden"
            >
              {[
                ...RESUME_DATA.contact.social
                  .filter((social) => social.name !== "Medium")
                  .map((social) => ({
                    label: social.name,
                    href: social.url,
                    external: true,
                  })),
                {
                  label: "Email",
                  href: `mailto:${RESUME_DATA.contact.email}`,
                  external: false,
                },
                { label: "CV", href: RESUME_DATA.resumeUrl, external: true },
              ].map((link) => (
                <Button
                  key={link.label}
                  variant="outline"
                  size="sm"
                  className="h-8 px-2.5 text-xs"
                  asChild
                >
                  <a
                    href={link.href}
                    {...(link.external
                      ? { target: "_blank", rel: "noopener noreferrer me" }
                      : {})}
                  >
                    {link.label}
                  </a>
                </Button>
              ))}
            </nav>
            <div className="hidden flex-col gap-x-1 font-mono text-sm text-muted-foreground print:flex">
              {RESUME_DATA.contact.email ? (
                <a href={`mailto:${RESUME_DATA.contact.email}`}>
                  <span className="underline">{RESUME_DATA.contact.email}</span>
                </a>
              ) : null}
            </div>
          </div>

          <div className="relative size-20 shrink-0 overflow-hidden rounded-xl sm:size-28">
            <Image
              src={RESUME_DATA.avatarUrl}
              alt={`Portrait of ${RESUME_DATA.name}`}
              fill
              priority
              sizes="(min-width: 640px) 112px, 80px"
              className="object-cover"
            />
          </div>
        </header>

        <Section id="about" className="scroll-mt-16">
          <SectionHeading title="About" />
          <p className="max-w-[62ch] text-pretty font-mono text-sm leading-relaxed text-muted-foreground">
            {RESUME_DATA.summary}
          </p>
          <IdentityStrip />
          <AboutMeMorph />
        </Section>

        <Section id="work" className="scroll-mt-16">
          <SectionHeading
            title="Selected work"
            subtitle="Three projects, each with its status and its limits"
          />
          <FlagshipList items={FLAGSHIP} />
          <p className="pt-3">
            <Link
              href="/work"
              className="inline-flex items-center gap-1 text-sm font-medium underline-offset-4 hover:underline"
            >
              More works
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </p>
        </Section>

        <Section id="problem-solving" className="scroll-mt-16">
          <SectionHeading
            title="Problem solving"
            subtitle="Algorithmic practice and contest participation"
          />
          <ProblemSolving />
        </Section>

        <Section id="research" className="scroll-mt-16">
          <SectionHeading
            title="Research and IP"
            action={
              <Button variant="ghost" size="sm" asChild className="shrink-0 text-sm font-medium">
                <Link href="/research" className="inline-flex items-center gap-1">
                  Details
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </Button>
            }
          />
          <ul className="divide-y divide-border border-y border-border">
            {MILESTONES.map((m) => (
              <li key={m.id} className="grid gap-x-4 gap-y-1 py-3 sm:grid-cols-[8rem_1fr]">
                <div>
                  <StatusBadge status={m.status} />
                </div>
                <div className="min-w-0 space-y-0.5">
                  <p className="text-sm font-medium">{m.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {m.kind === "Paper" ? "IEEE ACOIT 2027 · not yet published" : "Copyright Office, Government of India · Computer Software"}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="blog" className="scroll-mt-16">
          <SectionHeading
            title="Technical writing"
            subtitle="Articles on machine learning, optimization and speech AI, by public claps"
            action={
              <Button variant="ghost" size="sm" asChild className="shrink-0 text-sm font-medium">
                <Link href="/blog" className="inline-flex items-center gap-1">
                  Details
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </Button>
            }
          />
          <ArticleList />
          <p className="pt-2 text-xs text-muted-foreground">
            Public Medium counts, read {new Date("2026-12-25T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}.{" "}
            <a
              href={MEDIUM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground underline underline-offset-4 hover:no-underline"
            >
              More writing on Medium
            </a>
          </p>
        </Section>

        <Section id="open-source" className="scroll-mt-16">
          <SectionHeading
            title="Open source"
            subtitle={`${PR_COUNTS.merged} merged and ${PR_COUNTS.open} open pull requests to existing projects`}
            action={
              <Button variant="ghost" size="sm" asChild className="shrink-0 text-sm font-medium">
                <Link href="/open-source" className="inline-flex items-center gap-1">
                  All contributions
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </Button>
            }
          />
          <ul className="divide-y divide-border border-y border-border">
            {PULL_REQUESTS.filter((p) => p.state === "merged")
              .sort((a, b) => (b.ended ?? "").localeCompare(a.ended ?? ""))
              .map((pr) => (
                <li key={pr.repo + pr.number} className="grid gap-x-4 gap-y-0.5 py-2.5 sm:grid-cols-[14rem_1fr]">
                  <a
                    href={prUrl(pr)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-w-0 truncate text-sm font-semibold underline-offset-4 hover:underline"
                  >
                    {pr.repo}#{pr.number}
                  </a>
                  <p className="min-w-0 text-sm text-muted-foreground">{pr.title}</p>
                </li>
              ))}
          </ul>
        </Section>

        <Section id="milestones" className="scroll-mt-16">
          <SectionHeading
            title="Certificates, achievements and community"
            subtitle="Each item links to its evidence, or says that none was found"
          />
          <div className="grid gap-x-8 gap-y-6 md:grid-cols-3">
            <RecognitionGroup heading="Certificates" rows={CERTIFICATES} />
            <RecognitionGroup heading="Achievements" rows={ACHIEVEMENTS} />
            <RecognitionGroup heading="Leadership and community" rows={COMMUNITY} />
          </div>
        </Section>

        <Section id="skills" className="scroll-mt-16">
          <SectionHeading title="Technical Skills" />
          <InteractiveSkills skills={[...RESUME_DATA.skills]} />
        </Section>

        <Section id="education" className="scroll-mt-16">
          <SectionHeading title="Education" />
          <div className="space-y-4">
            {RESUME_DATA.education.map((education) => (
              <Card
                key={education.school}
                className="border border-muted p-4 transition-shadow hover:shadow-sm"
              >
                <CardHeader>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-semibold leading-none">
                      {education.school}
                    </h3>
                    <div className="text-sm tabular-nums text-muted-foreground">
                      {education.start} - {education.end}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="mt-2 font-mono text-sm text-muted-foreground">
                  {education.degree}
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>

        <Section id="footprint" className="scroll-mt-16">
          <SectionHeading title="Where to verify" />
          <ul className="flex flex-wrap items-center gap-x-1 gap-y-2 border-y border-border py-3 text-sm">
            {PROFILES.map((p, i) => (
              <li key={p.name} className="flex items-center gap-1">
                {i > 0 ? (
                  <span aria-hidden="true" className="px-1 text-muted-foreground">
                    ·
                  </span>
                ) : null}
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer me"
                  title={p.shows}
                  className="font-semibold underline-offset-4 hover:underline"
                >
                  {p.name}
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <NameAnimation />
    </main>
  );
}
