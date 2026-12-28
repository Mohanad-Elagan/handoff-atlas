export interface LearningPath {
  id: string;
  code: string;
  name: string;
  audience: string;
  learn: string[];
  mechanisms: string[];
  cases: string[];
  practiceModes: string[];
  contributionIdeas: string[];
  safety: string;
}

export const learningPaths: LearningPath[] = [
  {
    id: "beginner-formulation",
    code: "LP-01",
    name: "Beginner Psychology Formulation",
    audience:
      "First-year and second-year psychology students new to mechanism-based case formulation.",
    learn: [
      "What a mechanism is versus a diagnostic label",
      "How to read a fictional case and name processes",
      "How to write a simple competing formulation",
      "How to ask one assessment question that distinguishes two ideas",
    ],
    mechanisms: [
      "avoidance-reinforcement",
      "rumination-loop",
      "social-evaluative-threat",
      "procrastination-reinforcement",
      "fear-of-negative-evaluation",
    ],
    cases: ["case-001", "case-002", "case-003", "case-016"],
    practiceModes: ["Mechanism Selection", "Assessment Reasoning"],
    contributionIdeas: [
      "Summarise one atlas entry in your own words and export as JSON",
      "List two mechanisms for a fictional case and one falsifier",
    ],
    safety:
      "Educational only · Fictional and synthetic cases only · Not clinical decision support.",
  },
  {
    id: "abnormal-clinical",
    code: "LP-02",
    name: "Abnormal & Clinical Psychology",
    audience:
      "Students in abnormal or clinical psychology courses practicing process-based formulation.",
    learn: [
      "How symptoms organise around mechanisms",
      "How to compare competing formulations side by side",
      "How to design falsification tests",
      "How assessment concepts discriminate hypotheses",
    ],
    mechanisms: [
      "intolerance-of-uncertainty",
      "hypervigilance",
      "compulsive-checking-loop",
      "reassurance-seeking-loop",
      "shame-amplification",
      "trauma-memory-generalization",
    ],
    cases: ["case-009", "case-010", "case-011", "case-018", "case-026", "case-036"],
    practiceModes: ["Competing Formulation Comparison", "Falsification Test Writing"],
    contributionIdeas: [
      "Draft a competing formulation for an arena case",
      "Add an open-question note to a mechanism entry locally",
    ],
    safety: "Educational only · Not diagnosis · Not treatment · Not clinical decision support.",
  },
  {
    id: "cognitive-neuropsych",
    code: "LP-03",
    name: "Cognitive & Neuropsychological Mechanisms",
    audience:
      "Students studying attention, executive function, memory, and cognitive load in formulation practice.",
    learn: [
      "How cognitive mechanisms map to everyday impairment",
      "How to distinguish fatigue, sleep, and control failures",
      "How assessment concepts index mechanisms in educational cases",
      "How stress narrows attention in fictional scenarios",
    ],
    mechanisms: [
      "working-memory-overload",
      "cognitive-control-failure",
      "task-initiation-failure",
      "cognitive-fatigue",
      "sleep-circadian-disruption",
      "divided-attention-overload",
    ],
    cases: ["case-005", "case-006", "case-021", "case-022", "case-031"],
    practiceModes: ["Mechanism Selection", "Assessment Reasoning", "Evidence Strength Sorting"],
    contributionIdeas: [
      "Map one assessment concept to three mechanisms",
      "Draft a case vignette that requires sleep vs. executive comparison",
    ],
    safety: "Educational only · Assessment names are for teaching, not clinical evaluation.",
  },
  {
    id: "social-interpersonal",
    code: "LP-04",
    name: "Social and Interpersonal Mechanisms",
    audience:
      "Students learning social, attachment, and interpersonal loops in formulation practice.",
    learn: [
      "How social-evaluative and rejection mechanisms maintain patterns",
      "How conflict and avoidance loops interact",
      "How to read interpersonal triggers in fictional cases",
      "How to compare social vs. cognitive explanations",
    ],
    mechanisms: [
      "social-evaluative-threat",
      "rejection-sensitivity",
      "social-comparison-loop",
      "conflict-escalation-loop",
      "interpersonal-avoidance",
      "isolation-maintenance-loop",
    ],
    cases: ["case-003", "case-004", "case-014", "case-015", "case-024", "case-033"],
    practiceModes: ["Competing Formulation Comparison", "Symptom Loop Building"],
    contributionIdeas: [
      "Build a social-threat symptom loop from a template",
      "Write a falsification test for a rejection-sensitivity formulation",
    ],
    safety: "Educational only · Fictional cases only · Not clinical decision support.",
  },
  {
    id: "stress-health-sleep",
    code: "LP-05",
    name: "Stress, Health, Sleep, and Emotion",
    audience: "Students in health psychology, stress, sleep, and emotion regulation coursework.",
    learn: [
      "How stress reactivity links to sleep and cognitive fatigue",
      "How interoceptive and arousal mechanisms appear in cases",
      "How emotion regulation difficulty escalates in loops",
      "How to keep health reasoning educational, not prescriptive",
    ],
    mechanisms: [
      "stress-reactivity",
      "emotion-regulation-difficulty",
      "sleep-circadian-disruption",
      "physiological-arousal-misinterpretation",
      "interoceptive-prediction-error",
      "irritability-escalation",
    ],
    cases: ["case-006", "case-012", "case-017", "case-020", "case-032", "case-035"],
    practiceModes: ["Assessment Reasoning", "Symptom Loop Building"],
    contributionIdeas: [
      "Use the sleep cognitive fog loop template in practice",
      "Export a stress-and-sleep formulation draft as JSON",
    ],
    safety: "Educational only · Not treatment · Not clinical prediction · Not a medical device.",
  },
  {
    id: "computational-loops",
    code: "LP-06",
    name: "Computational Formulation and Symptom Loops",
    audience:
      "Students learning graphs, loops, edge weights, and dynamic systems as formulation tools.",
    learn: [
      "How to read and edit mechanism graphs",
      "How to build symptom loops with relief and impairment markers",
      "How edge weights represent educational hypotheses",
      "How to export loop JSON for discussion",
    ],
    mechanisms: [
      "short-term-relief-long-term-impairment-loop",
      "avoidance-reinforcement",
      "rumination-loop",
      "reward-blunting",
      "procrastination-reinforcement",
      "impaired-cognitive-state-switching",
    ],
    cases: ["case-001", "case-016", "case-025", "case-030"],
    practiceModes: [
      "Symptom Loop Building",
      "Evidence Strength Sorting",
      "Falsification Test Writing",
    ],
    contributionIdeas: [
      "Export a loop template JSON and annotate edge weights",
      "Propose one graph edge between two atlas mechanisms with rationale",
    ],
    safety: "Educational model only · All weights and simulations are not clinical prediction.",
  },
];

export const learningPathsScope =
  "Coverage draws on open psychology OER topic outlines; all wording in Open Mechanism Lab is original and for educational formulation practice only.";
