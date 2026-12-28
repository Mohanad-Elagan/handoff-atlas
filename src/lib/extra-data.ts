import { cases, mechanisms } from "./atlas-data";
import {
  buildCompetingExplanations,
  buildFalsificationTests,
  buildGraphLayout,
  buildMechEdges,
  buildMechanismBadges,
  buildVersionHistory,
  type EdgeKind,
  type MechEdge,
} from "./content/derived-graph-data";

export type { EdgeKind, MechEdge };

export const edgeKinds: EdgeKind[] = [
  "maintains",
  "amplifies",
  "compensates for",
  "mimics",
  "may be confused with",
  "measured by",
  "weakened by",
];

export const edgeColor: Record<EdgeKind, string> = {
  maintains: "stroke-indigo",
  amplifies: "stroke-rust",
  "compensates for": "stroke-teal",
  mimics: "stroke-amber",
  "may be confused with": "stroke-amber",
  "measured by": "stroke-muted-foreground",
  "weakened by": "stroke-teal",
};

export const edgeTextColor: Record<EdgeKind, string> = {
  maintains: "text-indigo",
  amplifies: "text-rust",
  "compensates for": "text-teal",
  mimics: "text-amber",
  "may be confused with": "text-amber",
  "measured by": "text-muted-foreground",
  "weakened by": "text-teal",
};

export const mechEdges: MechEdge[] = buildMechEdges(mechanisms, cases);
export const graphLayout = buildGraphLayout(mechanisms);
export const falsificationTests = buildFalsificationTests(mechanisms);
export const competingExplanations = buildCompetingExplanations(mechanisms);
export const versionHistory = buildVersionHistory(mechanisms);
export const mechanismBadges = buildMechanismBadges(mechanisms);

export interface VersionEntry {
  v: string;
  date: string;
  author: string;
  change: string;
}

export const evidenceBadges = [
  {
    id: "conceptual",
    label: "Conceptual",
    color: "text-muted-foreground border-muted-foreground/40 bg-muted/40",
    desc: "Defined construct; no measurement link yet.",
  },
  {
    id: "literature",
    label: "Literature-supported",
    color: "text-indigo border-indigo/40 bg-indigo/10",
    desc: "Grounded in peer-reviewed psychology literature as a teaching reference.",
  },
  {
    id: "measurement",
    label: "Measurement-linked",
    color: "text-teal border-teal/40 bg-teal/10",
    desc: "Connected to at least one educational assessment concept.",
  },
  {
    id: "computational",
    label: "Computationally modeled",
    color: "text-indigo border-indigo/40 bg-indigo/10",
    desc: "Includes an explicit loop or systems sketch for study.",
  },
  {
    id: "researcher",
    label: "Instructor discussion ready",
    color: "text-ink border-ink/40 bg-ink/5",
    desc: "Structured for instructor-led formulation exercises.",
  },
  {
    id: "weak",
    label: "Needs stronger evidence",
    color: "text-rust border-rust/40 bg-rust/10",
    desc: "Would benefit from additional citations or measurement links.",
  },
  {
    id: "open",
    label: "Open question",
    color: "text-muted-foreground border-muted-foreground/40 bg-muted/30",
    desc: "Useful framing with remaining empirical uncertainty.",
  },
] as const;

export const loopTimeSeries = [
  { t: 0, threat: 0.3, anxiety: 0.2, avoidance: 0.1, relief: 0.0, impair: 0.0 },
  { t: 1, threat: 0.45, anxiety: 0.4, avoidance: 0.3, relief: 0.4, impair: 0.05 },
  { t: 2, threat: 0.55, anxiety: 0.55, avoidance: 0.5, relief: 0.55, impair: 0.18 },
  { t: 3, threat: 0.62, anxiety: 0.6, avoidance: 0.62, relief: 0.5, impair: 0.34 },
  { t: 4, threat: 0.7, anxiety: 0.68, avoidance: 0.72, relief: 0.45, impair: 0.5 },
  { t: 5, threat: 0.78, anxiety: 0.76, avoidance: 0.8, relief: 0.4, impair: 0.66 },
  { t: 6, threat: 0.83, anxiety: 0.82, avoidance: 0.85, relief: 0.35, impair: 0.78 },
];
