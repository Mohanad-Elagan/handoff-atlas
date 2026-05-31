// Prototype, rule-based handoff-failure simulation on SYNTHETIC inputs only.
// NOT a validated clinical prediction. Shared by the homepage "Test a handoff"
// panel and the full /simulator page so both stay consistent.
import { StageKey, MechanismKey, MECHANISM_ACTION } from "./cdfs";

export const STAGE_BASE: Record<StageKey, number> = {
  pre_clinical: 30,
  counseling: 28,
  active_clinical: 26,
  referral_transition: 42, // the handoff itself is the danger zone
  post_clinical: 34,
};

export const MECH_WEIGHT: Record<MechanismKey, number> = {
  clarity: 12,
  fit_alliance: 10,
  emotional_avoidance: 14,
  executive_function: 16,
  practical_barrier: 16,
  hope_expectancy: 12,
  relapse_warning: 18,
};

export const STAGE_FAILURE_POINT: Record<StageKey, string> = {
  pre_clinical: "Booking and showing up to the first intake appointment",
  counseling: "Returning for the next counseling session",
  active_clinical: "The between-session step or scheduled return visit",
  referral_transition: "The referral handoff to the receiving provider",
  post_clinical: "Post-discharge follow-up or booster contact",
};

export const MECH_EXPLAIN: Record<MechanismKey, string> = {
  clarity:
    "The next step is unclear. When a person cannot picture exactly what to do next, the handoff stalls even when motivation is high.",
  fit_alliance:
    "Weak fit or alliance reduces the pull to return — the person does not feel the support matches what they need.",
  emotional_avoidance:
    "Emotional avoidance makes the next step feel aversive, so it is quietly postponed rather than openly refused.",
  executive_function:
    "Executive-function friction (planning, organizing, remembering) collides with the logistics of the next step.",
  practical_barrier:
    "Practical barriers — cost, transport, scheduling, insurance — block the next step regardless of intent.",
  hope_expectancy:
    "Low hope or expectancy lowers the perceived payoff of continuing, so effort drops right at the handoff.",
  relapse_warning:
    "Emerging warning signs (sleep, isolation, rumination) tend to co-occur with withdrawal from re-contact.",
};

export const LEVELS = [
  { v: 0, label: "None" },
  { v: 1, label: "Slight" },
  { v: 2, label: "Moderate" },
  { v: 3, label: "High" },
  { v: 4, label: "Very high" },
];

export interface HandoffInput {
  stage: StageKey;
  primary: MechanismKey;
  secondary?: MechanismKey;
  barrier: number; // 0-4
  clarity?: number; // 0-4, higher = clearer support (reduces risk); defaults to neutral
  hope?: number; // 0-4, higher = more hope (reduces risk); defaults to neutral
  missedStep: boolean;
}

export interface HandoffResult {
  risk: number;
  category: "low" | "moderate" | "high";
  failurePoint: string;
  explanation: string;
  nextMove: string;
  confidence: "low" | "moderate";
  mechanisms: Record<MechanismKey, number>;
}

export function simulateHandoff(input: HandoffInput): HandoffResult {
  const { stage, primary, secondary, barrier, missedStep } = input;
  const clarity = input.clarity ?? 2;
  const hope = input.hope ?? 2;

  const secondaryContribution = secondary ? MECH_WEIGHT[secondary] * 0.5 : 0;
  const raw =
    STAGE_BASE[stage] +
    MECH_WEIGHT[primary] +
    secondaryContribution +
    barrier * 4 +
    (missedStep ? 12 : 0) +
    (4 - clarity) * 2.5 +
    (4 - hope) * 2.5;

  const risk = Math.max(0, Math.min(100, Math.round(raw)));
  const category: "low" | "moderate" | "high" = risk < 35 ? "low" : risk < 65 ? "moderate" : "high";

  // Simulated confidence: higher when the two leading signals disagree, or when
  // the estimate sits near the extremes (clearer signal). Demo-only heuristic.
  const spread = secondary ? Math.abs(MECH_WEIGHT[primary] - MECH_WEIGHT[secondary]) : 0;
  const extreme = risk <= 30 || risk >= 75;
  const confidence: "low" | "moderate" = spread > 4 || extreme ? "moderate" : "low";

  // Build a fingerprint from the inputs for the signature visual.
  const mechanisms: Record<MechanismKey, number> = {
    clarity: 4 - clarity,
    fit_alliance: 1.2,
    emotional_avoidance: 1.4,
    executive_function: 1.4,
    practical_barrier: barrier,
    hope_expectancy: 4 - hope,
    relapse_warning: 1.0,
  };
  mechanisms[primary] = Math.max(mechanisms[primary], 3.2);
  if (secondary) mechanisms[secondary] = Math.max(mechanisms[secondary], 2.4);

  return {
    risk,
    category,
    failurePoint: STAGE_FAILURE_POINT[stage],
    explanation: MECH_EXPLAIN[primary],
    nextMove: MECHANISM_ACTION[primary],
    confidence,
    mechanisms,
  };
}
