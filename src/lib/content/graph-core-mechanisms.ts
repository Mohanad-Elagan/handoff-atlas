/** Default Graph Explorer subset — high-traffic teaching mechanisms (15). */
export const CORE_MECHANISM_IDS = [
  "avoidance-reinforcement",
  "safety-behavior-maintenance",
  "intolerance-of-uncertainty",
  "threat-monitoring",
  "rumination-loop",
  "social-evaluative-threat",
  "working-memory-overload",
  "cognitive-control-failure",
  "emotion-regulation-difficulty",
  "reward-blunting",
  "hypervigilance",
  "procrastination-reinforcement",
  "sleep-circadian-disruption",
  "stress-reactivity",
  "behavioral-activation-failure",
] as const;

export type GraphViewMode = "core" | "neighbors" | "cluster" | "full";
