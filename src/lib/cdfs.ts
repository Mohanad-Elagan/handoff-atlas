// CDFS scoring + shared types/constants.
export type StageKey =
  | "pre_clinical"
  | "counseling"
  | "active_clinical"
  | "referral_transition"
  | "post_clinical";

export const STAGES: { key: StageKey; label: string; short: string }[] = [
  { key: "pre_clinical", label: "Pre-clinical / considering support", short: "Pre-clinical" },
  { key: "counseling", label: "Counseling / campus or community support", short: "Counseling" },
  { key: "active_clinical", label: "Active clinical care", short: "Active clinical" },
  { key: "referral_transition", label: "Referral transition", short: "Referral" },
  { key: "post_clinical", label: "Post-clinical follow-up", short: "Post-clinical" },
];

export const stageLabel = (k: string) => STAGES.find((s) => s.key === k)?.short ?? k;

export const CDFS_ITEMS: string[] = [
  "I understand the next step in my care or support.",
  "I feel this support fits what I need.",
  "I feel emotionally able to continue.",
  "I feel like avoiding the next step.",
  "I may forget, delay, or procrastinate the next step.",
  "A practical barrier may stop me (cost, time, transport, insurance, scheduling).",
  "I felt understood by the person or service supporting me.",
  "I believe continuing will help me.",
  "The next step feels mentally overwhelming or hard to organize.",
  "Since the last contact, I noticed warning signs (sleep, isolation, rumination, attention, motivation).",
];

export const LIKERT = [
  { v: 0, label: "Not at all" },
  { v: 1, label: "Slightly" },
  { v: 2, label: "Moderately" },
  { v: 3, label: "Very much" },
  { v: 4, label: "Extremely" },
];

export type MechanismKey =
  | "clarity"
  | "fit_alliance"
  | "emotional_avoidance"
  | "executive_function"
  | "practical_barrier"
  | "hope_expectancy"
  | "relapse_warning";

export const MECHANISM_LABEL: Record<MechanismKey, string> = {
  clarity: "Clarity friction",
  fit_alliance: "Fit / alliance friction",
  emotional_avoidance: "Emotional avoidance",
  executive_function: "Executive-function friction",
  practical_barrier: "Practical barrier",
  hope_expectancy: "Hope / expectancy",
  relapse_warning: "Relapse warning",
};

export const MECHANISM_ACTION: Record<MechanismKey, string> = {
  clarity: "Send simplified next-step plan.",
  executive_function: "Offer reminder, one-click scheduling, or planning support.",
  emotional_avoidance:
    "Clinician may send normalizing follow-up and address avoidance next session.",
  practical_barrier: "Route to care navigator or resource coordinator.",
  fit_alliance: "Check therapeutic fit and repair alliance.",
  hope_expectancy: "Review goals, expected timeline, and reasons for continuing.",
  relapse_warning: "Offer booster session or follow-up check-in.",
};

export interface ScoreResult {
  risk: number;
  category: "low" | "moderate" | "high";
  primary: MechanismKey;
  secondary: MechanismKey;
  mechanisms: Record<MechanismKey, number>;
  action: string;
}

// Shape of a stored check-in row's CDFS item columns (item1..item10).
export interface CDFSItemColumns {
  item1: number;
  item2: number;
  item3: number;
  item4: number;
  item5: number;
  item6: number;
  item7: number;
  item8: number;
  item9: number;
  item10: number;
}

// Compute the 7 mechanism scores (0..4) from a 10-item CDFS response.
// Single source of truth — used by scoreCDFS and by any view that renders a
// fingerprint from stored items.
export function mechanismsFromItems(items: number[]): Record<MechanismKey, number> {
  return {
    clarity: 4 - items[0],
    fit_alliance: (4 - items[1] + (4 - items[6])) / 2,
    emotional_avoidance: (4 - items[2] + items[3]) / 2,
    executive_function: (items[4] + items[8]) / 2,
    practical_barrier: items[5],
    hope_expectancy: 4 - items[7],
    relapse_warning: items[9],
  };
}

// Convenience wrapper for a stored check-in row keyed by item1..item10.
export function mechanismsFromCheckin(c: CDFSItemColumns): Record<MechanismKey, number> {
  return mechanismsFromItems([
    c.item1,
    c.item2,
    c.item3,
    c.item4,
    c.item5,
    c.item6,
    c.item7,
    c.item8,
    c.item9,
    c.item10,
  ]);
}

// items: array of 10 numbers 0-4 (item1..item10)
export function scoreCDFS(items: number[]): ScoreResult {
  const lowIdx = [0, 1, 2, 6, 7]; // higher risk if these are LOW
  const highIdx = [3, 4, 5, 8, 9]; // higher risk if these are HIGH
  const sum =
    lowIdx.reduce((s, i) => s + (4 - items[i]), 0) + highIdx.reduce((s, i) => s + items[i], 0);
  const risk = Math.round((sum / 40) * 100);
  const category: "low" | "moderate" | "high" = risk < 35 ? "low" : risk < 65 ? "moderate" : "high";

  const m = mechanismsFromItems(items);
  const sorted = (Object.entries(m) as [MechanismKey, number][]).sort((a, b) => b[1] - a[1]);
  const primary = sorted[0][0];
  const secondary = sorted[1][0];

  return {
    risk,
    category,
    primary,
    secondary,
    mechanisms: m,
    action: MECHANISM_ACTION[primary],
  };
}

export function riskColor(cat: string) {
  if (cat === "low") return "bg-emerald-100 text-emerald-800 border-emerald-200";
  if (cat === "moderate") return "bg-amber-100 text-amber-900 border-amber-200";
  return "bg-rose-100 text-rose-900 border-rose-200";
}

export function trendColor(t?: string | null) {
  if (t === "improving") return "text-emerald-700";
  if (t === "worsening") return "text-rose-700";
  return "text-slate-600";
}
