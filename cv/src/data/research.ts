import type { Status } from "@/lib/status";

export interface Milestone {
  id: string;
  kind: "Paper" | "Copyright";
  title: string;
  status: Status;
  /** Short plain statement of what the status does and does not mean. */
  statusNote: string;
  facts: { label: string; value: string }[];
  evidence: string;
  /** What is not yet true. Shown next to the claim. */
  limit: string;
}

export const MILESTONES: Milestone[] = [
  {
    id: "ieee-acoit-2027",
    kind: "Paper",
    title:
      "An Integrated Deep Learning Framework for Automated Diabetic Retinopathy Grading and Lesion Segmentation",
    status: "accepted",
    statusNote: "Accepted as a full paper for presentation.",
    facts: [
      { label: "Venue", value: "IEEE 3rd Asian Conference on Intelligent Technologies (ACOIT 2027), Kolar (KGF), Karnataka" },
      { label: "Research area", value: "Medical image analysis · deep learning" },
      { label: "Submission ID", value: "324" },
      { label: "Notification", value: "1 Dec 2026, via Microsoft CMT" },
    ],
    evidence:
      "Acceptance notification e-mail from the conference. Reviewers rated relevance “Good” and presentation “Well written”, and asked for more result-oriented content and clearer figures.",
    limit:
      "The author list is not shown in the notification, so none is stated here. Not yet published. The conference states that accepted and presented papers will be submitted to IEEE Xplore once registration, PDF eXpress and e-copyright steps are complete; there is no Xplore link yet. Whether those steps are finished is not shown in the evidence I hold.",
  },
  {
    id: "spacenova-copyright",
    kind: "Copyright",
    title: "SPACENOVA – Ace your creative flow",
    status: "registered",
    statusNote: "Registered with the Copyright Office, Government of India.",
    facts: [
      { label: "Class of work", value: "Computer Software" },
      { label: "Applicant on record", value: "JSS Academy of Technical Education" },
      { label: "Authors", value: "Kowshik T G and Sukrutha C B" },
    ],
    evidence:
      "Status page of the Copyright Office (copyright.gov.in) shows Registered, observed 25 Dec 2026. Author names are taken from my CV; the status page lists only the applicant.",
    limit:
      "The registration certificate and diary number are not shown; the status page lookup was captured without a diary number. Author names are from my CV.",
  },
];
