import type { Status } from "@/lib/status";

/**
 * Authored pull requests, retrieved from the GitHub API on 25 Dec 2026.
 * Status is the PR's real state: "merged" only when GitHub reports a merge.
 * Source and caveats: docs/evidence-register.md §1.
 */
export type PrState = Extract<Status, "merged" | "closed" | "open">;

export type ContributionArea =
  | "State & navigation"
  | "Trip planning"
  | "Internationalization"
  | "Authentication UI"
  | "AI-agent middleware"
  | "Frontend"
  | "Documentation";

export interface PullRequest {
  repo: string; // owner/name
  number: number;
  title: string;
  state: PrState;
  /** ISO date the PR was opened. */
  opened: string;
  /** ISO date it was merged or closed; absent while open. */
  ended?: string;
  area: ContributionArea;
  /** What the change does, in one or two technical sentences. */
  summary: string;
  /** Verifiable detail: size, tests, review outcome. */
  evidence: string;
  program?: "GSSoC'26" | "Hacktoberfest 2025";
  /** Linked issue the PR closes or references. */
  issue?: { number: number; relation: "Closes" | "Refs" };
}

export const prUrl = (pr: Pick<PullRequest, "repo" | "number">) =>
  `https://github.com/${pr.repo}/pull/${pr.number}`;

export const PULL_REQUESTS: PullRequest[] = [
  {
    repo: "OneBusAway/wayfinder",
    number: 786,
    title: "Preserve selected stop when returning to map",
    state: "merged",
    opened: "2026-11-29",
    ended: "2026-12-01",
    area: "State & navigation",
    summary:
      "The stop page's Back to Map link always went to /, so riders lost the stop they had open. It now routes to /map/stops/{id}, reusing the existing mapStopPath helper, so the map reopens with that stop selected.",
    evidence:
      "+17 −3 across 2 files, test updated. Approved by a maintainer.",
    issue: { number: 771, relation: "Closes" },
  },
  {
    repo: "OneBusAway/wayfinder",
    number: 652,
    title: "Preserve selected trip instance in trip details",
    state: "merged",
    opened: "2026-10-07",
    ended: "2026-11-27",
    area: "State & navigation",
    summary:
      "Trip details now identify a trip by tripId and serviceDate, show “live” only when the vehicle is on the selected trip, drop stale responses when the selection changes, and format scheduled stop times in the region timezone, correctly across DST changes.",
    evidence:
      "+1,344 −147 across 13 files, 11 commits, with unit and API tests. Two maintainers requested changes over six weeks (including a rejected first approach); both approved. Refs #330, which this change is not shown to fix.",
    issue: { number: 330, relation: "Refs" },
  },
  {
    repo: "Suhani1234-5/TourEase",
    number: 610,
    title: "Google Translate language persistence and navbar theme consistency",
    state: "merged",
    opened: "2026-07-11",
    ended: "2026-07-22",
    area: "Internationalization",
    summary:
      "Replaced duplicated translation triggers with one language context, so the chosen language survives refresh and route changes without race conditions, and fixed navbar responsiveness and dark-mode styling.",
    evidence:
      "+636 −1,016 across 10 files. Labelled gssoc:approved, level:advanced by the maintainer.",
    program: "GSSoC'26",
  },
  {
    repo: "Suhani1234-5/TourEase",
    number: 381,
    title: "Trip planner, features page and home features list",
    state: "merged",
    opened: "2026-05-22",
    ended: "2026-05-23",
    area: "Trip planning",
    summary:
      "Trip planner heading no longer repeats per itinerary block, end dates are limited to after the start date, and the features page gained search, filtering and a grid layout.",
    evidence:
      "11 files across frontend and backend. Labelled gssoc:approved, level:advanced by the maintainer. Diff size is inflated by lockfile and build-cache files.",
    program: "GSSoC'26",
  },
  {
    repo: "AbhishekChamp879/Mind_Care",
    number: 66,
    title: "FAQ accordion for issue #55",
    state: "merged",
    opened: "2025-10-05",
    ended: "2025-10-05",
    area: "Frontend",
    summary:
      "Rebuilt the FAQ section so questions and answers live in a data array rendered with map(), with a smooth accordion open and close animation.",
    evidence:
      "+57 −32 in 1 file. Labelled hacktoberfest-accepted by the maintainer.",
    program: "Hacktoberfest 2025",
    issue: { number: 55, relation: "Refs" },
  },
  {
    repo: "Nasiko-Labs/nasiko",
    number: 95,
    title: "Middleware layer for AI agents: scalability and cost efficiency",
    state: "closed",
    opened: "2026-05-09",
    ended: "2026-08-25",
    area: "AI-agent middleware",
    summary:
      "A FastAPI/asyncio layer between users and LLM orchestration: SHA-256 keyed Redis response cache, request deduplication, token-bucket rate limiting, a FIFO queue, and a live metrics dashboard.",
    evidence:
      "+2,858 −254 across 22 files. Closed by maintainers, with the rest of the open PRs, when the platform moved from Python to Rust; not reviewed or merged.",
  },
  {
    repo: "Charushi06/StudyPlan",
    number: 705,
    title: "Sign-in and sign-up section and system architecture",
    state: "closed",
    opened: "2026-05-24",
    ended: "2026-07-26",
    area: "Authentication UI",
    summary:
      "Split-panel sign-in and sign-up screen with a sliding transition between the two forms and Google and Notion sign-in shortcuts.",
    evidence:
      "+348 −67 across 4 files. Closed without review; not merged.",
    issue: { number: 704, relation: "Closes" },
  },
  {
    repo: "Suhani1234-5/TourEase",
    number: 323,
    title: "Trip planner headings and date selection",
    state: "closed",
    opened: "2026-05-19",
    ended: "2026-05-22",
    area: "Trip planning",
    summary:
      "First submission of the trip planner changes, with merge conflicts. The same work was resubmitted as #381, which was merged.",
    evidence: "Superseded by #381.",
  },
  {
    repo: "zcorpan/resume",
    number: 3,
    title: "Initial open-source contribution",
    state: "closed",
    opened: "2025-09-24",
    ended: "2025-12-17",
    area: "Documentation",
    summary:
      "Added a missing heading for the e-mail section and renamed Twitter to X on a public résumé page.",
    evidence: "+3 −2 in 1 file. Closed without review; not merged.",
  },
  {
    repo: "firstcontributions/first-contributions",
    number: 101038,
    title: "Added Kowshik T G to contributors list",
    state: "closed",
    opened: "2025-07-26",
    ended: "2025-07-28",
    area: "Documentation",
    summary:
      "Completed the first-contributions pull-request tutorial by adding a name to the contributors list.",
    evidence:
      "Practice repository: the maintainer closes tutorial PRs rather than merging them.",
  },
  {
    repo: "codewithsadee/vcard-personal-portfolio",
    number: 204,
    title: "Social-icon colour and responsive menu toggle",
    state: "open",
    opened: "2025-07-26",
    area: "Frontend",
    summary:
      "Colour fix for social-link icons and a mobile toggle-icon behaviour change.",
    evidence:
      "Still open, no review yet. The diff is mostly re-indentation of index.html.",
  },
];

/** Merged pull requests previewed on the homepage; the full record is /open-source. */
export const HOME_FEATURED: ReadonlyArray<{ repo: string; number: number }> = [
  { repo: "OneBusAway/wayfinder", number: 786 },
  { repo: "OneBusAway/wayfinder", number: 652 },
  { repo: "Suhani1234-5/TourEase", number: 610 },
];

export const PR_COUNTS = {
  total: PULL_REQUESTS.length,
  merged: PULL_REQUESTS.filter((p) => p.state === "merged").length,
  closed: PULL_REQUESTS.filter((p) => p.state === "closed").length,
  open: PULL_REQUESTS.filter((p) => p.state === "open").length,
  /** Merged plus open: the pull requests the public site displays. */
  shown: PULL_REQUESTS.filter((p) => p.state !== "closed").length,
  /** Repositories among the displayed pull requests. */
  repositories: new Set(
    PULL_REQUESTS.filter((p) => p.state !== "closed").map((p) => p.repo),
  ).size,
  mergedRepositories: new Set(
    PULL_REQUESTS.filter((p) => p.state === "merged").map((p) => p.repo),
  ).size,
};

export const OPEN_SOURCE_PROGRAMS = [
  {
    name: "GSSoC'26",
    detail:
      "GirlScript Summer of Code 2026. Maintainer labels gssoc:approved and level:advanced on two merged TourEase PRs.",
    evidence: [610, 381],
    repo: "Suhani1234-5/TourEase",
  },
  {
    name: "Hacktoberfest 2025",
    detail:
      "Maintainer labels hacktoberfest and hacktoberfest-accepted on the merged Mind_Care PR.",
    evidence: [66],
    repo: "AbhishekChamp879/Mind_Care",
  },
] as const;
