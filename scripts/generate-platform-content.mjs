/**
 * Generates expanded platform content for Open Mechanism Lab.
 * Run: node scripts/generate-platform-content.mjs
 */
import { writeFileSync, mkdirSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import { MECHANISM_DETAILS } from "./mechanism-definitions.mjs";
import { GLOSSARY_DEFINITIONS } from "./glossary-definitions.mjs";
import { ASSESSMENT_DEFINITIONS } from "./assessment-definitions.mjs";
import { CASE_VIGNETTES } from "./case-vignettes.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, "../src/lib/content");
mkdirSync(outDir, { recursive: true });

const SAFETY_MECH = "Educational model only — not clinical prediction.";
const SAFETY_CASE = "Fictional educational case — not a real patient.";

function slug(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const mechanismSpecs = [
  // Clinical / abnormal (13 of 15 — 60 total target)
  ["Avoidance reinforcement", "Clinical", ["Affective", "Cognitive"], "Robust"],
  ["Safety behavior maintenance", "Clinical", ["Affective", "Cognitive"], "Moderate"],
  ["Reassurance-seeking loop", "Clinical", ["Affective", "Social"], "Moderate"],
  ["Compulsive checking loop", "Clinical", ["Cognitive", "Affective"], "Moderate"],
  ["Threat monitoring", "Clinical", ["Cognitive", "Neuropsychological"], "Moderate"],
  ["Intolerance of uncertainty", "Clinical", ["Cognitive", "Affective"], "Robust"],
  ["Shame amplification", "Clinical", ["Affective", "Social"], "Moderate"],
  ["Rejection sensitivity", "Clinical", ["Social", "Affective"], "Moderate"],
  ["Social-evaluative threat", "Clinical", ["Social", "Affective"], "Robust"],
  ["Trauma-memory generalization", "Clinical", ["Cognitive", "Neuropsychological"], "Moderate"],
  ["Hypervigilance", "Clinical", ["Neuropsychological", "Affective"], "Moderate"],
  ["Intrusive thought salience", "Clinical", ["Cognitive", "Affective"], "Moderate"],
  ["Rumination loop", "Clinical", ["Cognitive", "Affective"], "Robust"],
  // Cognitive (13 of 15)
  ["Working-memory overload", "Cognitive", ["Cognitive", "Neuropsychological"], "Robust"],
  ["Cognitive control failure", "Cognitive", ["Cognitive", "Neuropsychological"], "Robust"],
  ["Attentional threat bias", "Cognitive", ["Cognitive", "Neuropsychological"], "Moderate"],
  ["Cognitive rigidity", "Cognitive", ["Cognitive"], "Moderate"],
  ["Negative interpretation bias", "Cognitive", ["Cognitive", "Affective"], "Moderate"],
  ["Overgeneral autobiographical memory", "Cognitive", ["Cognitive"], "Moderate"],
  ["Impaired cognitive-state switching", "Cognitive", ["Cognitive", "Computational"], "Moderate"],
  ["Metacognitive miscalibration", "Cognitive", ["Cognitive"], "Emerging"],
  ["Source-monitoring error", "Cognitive", ["Cognitive"], "Moderate"],
  ["Confirmation bias in self-appraisal", "Cognitive", ["Cognitive", "Social"], "Moderate"],
  [
    "Attentional narrowing under stress",
    "Cognitive",
    ["Cognitive", "Neuropsychological"],
    "Moderate",
  ],
  ["Task-initiation failure", "Cognitive", ["Cognitive", "Neuropsychological"], "Moderate"],
  ["Decision paralysis", "Cognitive", ["Cognitive"], "Moderate"],
  // Affective / motivation (10 of 12)
  ["Emotion regulation difficulty", "Affective", ["Affective", "Cognitive"], "Robust"],
  ["Distress intolerance", "Affective", ["Affective"], "Moderate"],
  ["Reward blunting", "Affective", ["Affective", "Neuropsychological"], "Moderate"],
  ["Anhedonic disengagement", "Affective", ["Affective"], "Moderate"],
  ["Low positive affect maintenance", "Affective", ["Affective"], "Moderate"],
  ["Irritability escalation", "Affective", ["Affective", "Social"], "Moderate"],
  [
    "Physiological arousal misinterpretation",
    "Affective",
    ["Affective", "Neuropsychological"],
    "Moderate",
  ],
  ["Stress reactivity", "Affective", ["Affective", "Neuropsychological"], "Robust"],
  ["Frustration intolerance", "Affective", ["Affective"], "Moderate"],
  ["Achievement-pressure loop", "Affective", ["Affective", "Social"], "Moderate"],
  // Social / interpersonal (8 of 10)
  ["Perceived burden loop", "Social", ["Social", "Affective"], "Moderate"],
  ["Interpersonal avoidance", "Social", ["Social", "Affective"], "Moderate"],
  ["Hostile attribution bias", "Social", ["Social", "Cognitive"], "Moderate"],
  ["Attachment threat activation", "Social", ["Social", "Developmental"], "Moderate"],
  ["Social comparison loop", "Social", ["Social", "Cognitive"], "Moderate"],
  ["Fear of negative evaluation", "Social", ["Social", "Affective"], "Robust"],
  ["Conflict escalation loop", "Social", ["Social", "Affective"], "Moderate"],
  ["Isolation-maintenance loop", "Social", ["Social", "Affective"], "Moderate"],
  // Learning / behavioral (8 of 10)
  [
    "Short-term relief / long-term impairment loop",
    "Learning",
    ["Affective", "Computational"],
    "Robust",
  ],
  ["Procrastination reinforcement", "Learning", ["Cognitive", "Affective"], "Moderate"],
  ["Habit persistence", "Learning", ["Cognitive"], "Moderate"],
  ["Escape conditioning", "Learning", ["Affective", "Computational"], "Moderate"],
  ["Context-dependent relapse pattern", "Learning", ["Cognitive"], "Moderate"],
  ["Stimulus generalization", "Learning", ["Cognitive"], "Moderate"],
  ["Avoidance extinction difficulty", "Learning", ["Affective", "Computational"], "Moderate"],
  ["Behavioral activation failure", "Learning", ["Affective", "Cognitive"], "Moderate"],
  // Neuropsychological / body (8 of 10)
  ["Sleep-circadian disruption", "Neuropsych", ["Neuropsychological"], "Robust"],
  ["Cognitive fatigue", "Neuropsych", ["Neuropsychological", "Cognitive"], "Moderate"],
  ["Sensory overload", "Neuropsych", ["Neuropsychological"], "Moderate"],
  [
    "Interoceptive prediction error",
    "Neuropsych",
    ["Neuropsychological", "Computational"],
    "Emerging",
  ],
  ["Psychomotor slowing", "Neuropsych", ["Neuropsychological"], "Moderate"],
  ["Executive fatigue", "Neuropsych", ["Neuropsychological", "Cognitive"], "Moderate"],
  ["Divided-attention overload", "Neuropsych", ["Neuropsychological", "Cognitive"], "Moderate"],
  [
    "Stress-related memory disruption",
    "Neuropsych",
    ["Neuropsychological", "Cognitive"],
    "Moderate",
  ],
];

if (mechanismSpecs.length !== 60) {
  throw new Error(`Expected 60 mechanisms, got ${mechanismSpecs.length}`);
}

function buildMechanism([name, , categories], i) {
  const id = slug(name);
  const code = `M-${String(i + 1).padStart(3, "0")}`;
  const d = MECHANISM_DETAILS[id];
  if (!d) throw new Error(`Missing MECHANISM_DETAILS for ${id}`);
  return {
    id,
    code,
    name,
    categories,
    definition: d.definition,
    studentExplanation: d.studentExplanation,
    symptoms: d.symptoms,
    assessments: d.assessments,
    computational: d.computational,
    evidence: d.evidence,
    openQuestions: 3 + (i % 3),
    clinicalRelevance: d.clinicalRelevance,
    neuropsychRelevance: d.neuropsychRelevance,
    exampleCase: "",
    linkedCaseId: undefined,
    commonConfusion: d.commonConfusion,
    evidenceNotes: d.evidenceNotes,
    sourceGuide: `Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.`,
    safetyNote: SAFETY_MECH,
    notes: [
      {
        author: "Editorial note",
        text: `Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.`,
      },
    ],
  };
}

const mechanisms = mechanismSpecs.map(buildMechanism);

const caseThemes = [
  [
    "Avoidance and academic decline",
    "Beginner",
    "25 min",
    ["avoidance-reinforcement", "social-evaluative-threat", "sleep-circadian-disruption"],
  ],
  [
    "Persistent worry before exams",
    "Beginner",
    "20 min",
    ["intolerance-of-uncertainty", "rumination-loop", "threat-monitoring"],
  ],
  [
    "Social-evaluative fear in seminars",
    "Beginner",
    "20 min",
    [
      "social-evaluative-threat",
      "fear-of-negative-evaluation",
      "physiological-arousal-misinterpretation",
    ],
  ],
  [
    "Reluctance to present in meetings",
    "Intermediate",
    "30 min",
    ["social-evaluative-threat", "avoidance-reinforcement", "shame-amplification"],
  ],
  [
    "Executive dysfunction in coursework",
    "Intermediate",
    "30 min",
    ["task-initiation-failure", "working-memory-overload", "procrastination-reinforcement"],
  ],
  [
    "Sleep-driven cognitive fog",
    "Intermediate",
    "25 min",
    ["sleep-circadian-disruption", "cognitive-fatigue", "working-memory-overload"],
  ],
  [
    "Low motivation in research work",
    "Intermediate",
    "30 min",
    ["reward-blunting", "anhedonic-disengagement", "behavioral-activation-failure"],
  ],
  [
    "Reward blunting and disengagement",
    "Intermediate",
    "25 min",
    ["reward-blunting", "low-positive-affect-maintenance", "behavioral-activation-failure"],
  ],
  [
    "Trauma-related hypervigilance",
    "Advanced",
    "35 min",
    ["hypervigilance", "trauma-memory-generalization", "threat-monitoring"],
  ],
  [
    "Compulsive checking before leaving",
    "Intermediate",
    "25 min",
    ["compulsive-checking-loop", "intolerance-of-uncertainty", "safety-behavior-maintenance"],
  ],
  [
    "Reassurance-seeking with roommates",
    "Beginner",
    "20 min",
    ["reassurance-seeking-loop", "intolerance-of-uncertainty", "attachment-threat-activation"],
  ],
  [
    "Emotion regulation after conflict",
    "Intermediate",
    "25 min",
    ["emotion-regulation-difficulty", "irritability-escalation", "conflict-escalation-loop"],
  ],
  [
    "Cognitive rigidity under deadline stress",
    "Intermediate",
    "25 min",
    ["cognitive-rigidity", "decision-paralysis", "stress-reactivity"],
  ],
  [
    "Rejection sensitivity in group chat",
    "Beginner",
    "20 min",
    ["rejection-sensitivity", "social-comparison-loop", "rumination-loop"],
  ],
  [
    "Social withdrawal after midterms",
    "Beginner",
    "20 min",
    ["isolation-maintenance-loop", "interpersonal-avoidance", "perceived-burden-loop"],
  ],
  [
    "Procrastination on lab reports",
    "Beginner",
    "20 min",
    [
      "procrastination-reinforcement",
      "short-term-relief-long-term-impairment-loop",
      "task-initiation-failure",
    ],
  ],
  [
    "Panic-like arousal on the bus",
    "Intermediate",
    "25 min",
    [
      "physiological-arousal-misinterpretation",
      "interoceptive-prediction-error",
      "threat-monitoring",
    ],
  ],
  [
    "Intrusive thoughts during study",
    "Intermediate",
    "25 min",
    ["intrusive-thought-salience", "reassurance-seeking-loop", "cognitive-control-failure"],
  ],
  [
    "Shame and avoidance after feedback",
    "Intermediate",
    "25 min",
    ["shame-amplification", "avoidance-reinforcement", "social-evaluative-threat"],
  ],
  [
    "Irritability escalation with partner",
    "Intermediate",
    "25 min",
    ["irritability-escalation", "emotion-regulation-difficulty", "conflict-escalation-loop"],
  ],
  [
    "Sensory overload in open office",
    "Intermediate",
    "25 min",
    ["sensory-overload", "divided-attention-overload", "cognitive-fatigue"],
  ],
  [
    "Cognitive fatigue during exams week",
    "Beginner",
    "20 min",
    ["cognitive-fatigue", "sleep-circadian-disruption", "stress-reactivity"],
  ],
  [
    "Overgeneral memory after breakup",
    "Intermediate",
    "25 min",
    ["overgeneral-autobiographical-memory", "rumination-loop", "negative-interpretation-bias"],
  ],
  [
    "Interpersonal conflict in project team",
    "Intermediate",
    "30 min",
    ["hostile-attribution-bias", "conflict-escalation-loop", "social-comparison-loop"],
  ],
  [
    "Perfectionism and task paralysis",
    "Advanced",
    "35 min",
    ["decision-paralysis", "achievement-pressure-loop", "cognitive-rigidity"],
  ],
  [
    "Health-anxiety style reasoning",
    "Intermediate",
    "25 min",
    ["reassurance-seeking-loop", "interoceptive-prediction-error", "threat-monitoring"],
  ],
  [
    "Grief-related withdrawal",
    "Advanced",
    "30 min",
    ["isolation-maintenance-loop", "low-positive-affect-maintenance", "rumination-loop"],
  ],
  [
    "Adjustment stress after campus transfer",
    "Beginner",
    "20 min",
    ["stress-reactivity", "attachment-threat-activation", "sleep-circadian-disruption"],
  ],
  [
    "Loneliness and social comparison",
    "Beginner",
    "20 min",
    ["social-comparison-loop", "isolation-maintenance-loop", "perceived-burden-loop"],
  ],
  [
    "Achievement pressure and burnout",
    "Advanced",
    "35 min",
    ["achievement-pressure-loop", "cognitive-fatigue", "sleep-circadian-disruption"],
  ],
  [
    "Attentional narrowing during oral exam",
    "Intermediate",
    "25 min",
    ["attentional-narrowing-under-stress", "social-evaluative-threat", "working-memory-overload"],
  ],
  [
    "Sleep inconsistency and mood swings",
    "Intermediate",
    "25 min",
    ["sleep-circadian-disruption", "emotion-regulation-difficulty", "stress-reactivity"],
  ],
  [
    "Hostility attribution in group work",
    "Intermediate",
    "25 min",
    ["hostile-attribution-bias", "conflict-escalation-loop", "rejection-sensitivity"],
  ],
  [
    "Impulsive texting after argument",
    "Beginner",
    "20 min",
    ["emotion-regulation-difficulty", "irritability-escalation", "conflict-escalation-loop"],
  ],
  [
    "Stress and physical symptoms before presentations",
    "Intermediate",
    "25 min",
    [
      "stress-reactivity",
      "physiological-arousal-misinterpretation",
      "interoceptive-prediction-error",
    ],
  ],
  [
    "Avoidance after perceived failure",
    "Beginner",
    "20 min",
    ["avoidance-reinforcement", "shame-amplification", "behavioral-activation-failure"],
  ],
];

// Fix case mechanism refs to valid ids
const validIds = new Set(mechanisms.map((m) => m.id));
function fixMechRefs(arr) {
  return arr.map((id) => (validIds.has(id) ? id : mechanisms[0].id));
}

if (CASE_VIGNETTES.length !== caseThemes.length) {
  throw new Error(`Expected ${caseThemes.length} case vignettes, got ${CASE_VIGNETTES.length}`);
}

const cases = caseThemes.map(([title, difficulty, time, mechs], i) => {
  const id = `case-${String(i + 1).padStart(3, "0")}`;
  const code = `C-${String(i + 1).padStart(3, "0")}`;
  const pm = fixMechRefs(mechs);
  const vignette = `${SAFETY_CASE} ${CASE_VIGNETTES[i]}`;
  return {
    id,
    code,
    title,
    difficulty,
    estimatedTime: time,
    safetyNote: SAFETY_CASE,
    vignette,
    pattern: `Recurring presentation pattern linked to ${title.toLowerCase()} in educational case material.`,
    impairment:
      "Reduced academic functioning, strained routines, or narrowed participation in fictional scenarios.",
    possibleMechanisms: pm,
    assessmentQuestions: [
      "What is the time course and triggering context?",
      "Where does impairment appear across settings?",
      "What short-term relief behaviors maintain the pattern?",
      "What observation would weaken the leading mechanism hypothesis?",
    ],
    formulations: [
      {
        id: "f1",
        name: "Primary mechanism formulation",
        mechanisms: [pm[0], pm[1]],
        support: [
          "Pattern aligns with primary mechanism cues in the vignette",
          "Short-term relief behavior is present",
        ],
        weaken: [
          "Alternative mechanism fits weekend recovery data",
          "Pattern is setting-specific only",
        ],
        assessment: "Context log, time-course interview, functional impairment map",
        confidence: 0.55,
      },
      {
        id: "f2",
        name: "Alternative mechanism formulation",
        mechanisms: [pm[1], pm[2]],
        support: [
          "Secondary mechanism explains overlapping symptoms",
          "Stress/sleep context plausible",
        ],
        weaken: ["Leading mechanism better explains trigger map", "No supporting cognitive marker"],
        assessment: "Sleep diary, stressor checklist, competing-mechanism interview",
        confidence: 0.38,
      },
    ],
    fingerprint: pm.slice(0, 4).map((m, j) => ({ mechanism: m, weight: 0.45 - j * 0.08 })),
    practicePrompt: `Draft a formulation for "${title}" naming mechanisms, assessments, and one falsifier.`,
    falsification: `What observation would most clearly weaken the primary mechanism explanation in this fictional case?`,
    symptomLoopExample: `Sketch a loop connecting trigger → mechanism process → short-term relief → long-term impairment for ${title.toLowerCase()}.`,
    learningGoals: [
      "Name at least two competing mechanisms",
      "Choose one distinguishing assessment question",
      "Write one falsification test",
      "State residual uncertainty in educational language",
    ],
    contributionPrompt: `Draft a one-paragraph teaching note comparing two mechanisms for "${title}".`,
  };
});

if (cases.length !== 36) throw new Error(`Expected 36 cases, got ${cases.length}`);

const primaryCaseByMech = new Map();
cases.forEach((c) => {
  c.possibleMechanisms.forEach((mid, idx) => {
    if (idx === 0) {
      if (!primaryCaseByMech.has(mid)) primaryCaseByMech.set(mid, c);
    } else if (!primaryCaseByMech.has(mid)) {
      primaryCaseByMech.set(mid, c);
    }
  });
});
function buildFalsificationQuestion(m, d) {
  const alt = d.commonConfusion.match(/Differs from (.+?) because/i)?.[1]?.trim();
  if (alt) {
    return `What pattern in a fictional case would make ${alt} a stronger explanation than ${m.name.toLowerCase()}?`;
  }
  return `What observation would weaken a ${m.name.toLowerCase()} account without only showing lower distress?`;
}

function buildFictionalCaseExample(m, c, d) {
  if (c) {
    const vignetteBody = c.vignette.replace(`${SAFETY_CASE} `, "").split(".")[0].trim();
    const lead = vignetteBody.charAt(0).toLowerCase() + vignetteBody.slice(1);
    return `In ${c.code} (${c.title}), this mechanism helps explain why the fictional student ${lead}.`;
  }
  const explain = d.studentExplanation.charAt(0).toLowerCase() + d.studentExplanation.slice(1);
  return `In fictional student cases, ${explain}`;
}

mechanisms.forEach((m) => {
  const d = MECHANISM_DETAILS[m.id];
  const c = primaryCaseByMech.get(m.id) ?? cases.find((x) => x.possibleMechanisms.includes(m.id));
  if (c) {
    m.exampleCase = `${c.code} — ${c.title}`;
    m.linkedCaseId = c.id;
  } else {
    m.exampleCase = "Browse the fictional case library in the Formulation Arena.";
  }
  m.fictionalCaseExample = d.fictionalCaseExample ?? buildFictionalCaseExample(m, c, d);
  m.falsificationQuestion = d.falsificationQuestion ?? buildFalsificationQuestion(m, d);
});

const assessmentConceptNames = [
  "Time course",
  "Onset pattern",
  "Impairment across settings",
  "Sleep quality",
  "Trigger mapping",
  "Avoidance pattern",
  "Task-specific attention",
  "Reward responsiveness",
  "Physiological arousal",
  "Intrusive thought frequency",
  "Safety behaviors",
  "Reassurance-seeking frequency",
  "Emotional recovery time",
  "Cognitive fatigue pattern",
  "Memory specificity",
  "Executive function demand",
  "Social-evaluative context",
  "Uncertainty tolerance",
  "Functional impairment",
  "Protective factors",
  "Context dependence",
  "Baseline functioning",
  "Stressor load",
  "Interpersonal feedback loop",
  "Attention switching",
  "Behavioral activation level",
  "Sensory load",
  "Substance/caffeine context",
  "Learning history",
  "Competing explanation check",
];

const assessmentConcepts = assessmentConceptNames.map((name, i) => {
  const id = slug(name);
  const d = ASSESSMENT_DEFINITIONS[id];
  if (!d) throw new Error(`Missing ASSESSMENT_DEFINITIONS for ${id}`);
  return {
    id,
    name,
    definition: d.definition,
    whyItHelps: d.whyItHelps,
    exampleQuestion: d.exampleQuestion,
    relatedMechanisms: mechanisms.slice(i % 55, (i % 55) + 5).map((m) => m.id),
    safetyNote: "Educational reasoning only — not a clinical testing recommendation.",
  };
});

const loopTemplateNames = [
  "Anxiety avoidance loop",
  "Social threat loop",
  "Worry uncertainty loop",
  "Sleep cognitive fog loop",
  "Reward disengagement loop",
  "Procrastination reinforcement loop",
  "Compulsive checking loop",
  "Reassurance-seeking loop",
  "Shame avoidance loop",
  "Trauma hypervigilance loop",
  "Emotion escalation loop",
  "Cognitive rigidity loop",
  "Irritability conflict loop",
  "Sensory overload shutdown loop",
  "Achievement pressure burnout loop",
  "Rejection sensitivity withdrawal loop",
  "Panic-like arousal loop",
  "Stress physical symptom loop",
];

const loopTemplates = loopTemplateNames.map((name, i) => {
  const nodes = [
    { id: "n1", label: "Trigger", tag: null },
    { id: "n2", label: "Mechanism process", tag: null },
    { id: "n3", label: "Short-term relief", tag: "relief" },
    { id: "n4", label: "Long-term impairment", tag: "impair" },
  ];
  const edges = [
    { from: "n1", to: "n2", strength: 0.7, label: "activates" },
    { from: "n2", to: "n3", strength: 0.6, label: "relief" },
    { from: "n3", to: "n4", strength: 0.5, label: "cost" },
    { from: "n4", to: "n1", strength: 0.4, label: "feedback" },
  ];
  return {
    id: slug(name),
    name,
    nodes,
    edges,
    explanation: `Educational loop sketch for ${name.toLowerCase()}: trigger activates a mechanism process, short-term relief follows, and long-term impairment feeds back. Educational model only — not clinical prediction.`,
    relatedCases: cases.slice(i % 30, (i % 30) + 3).map((c) => c.id),
    relatedMechanisms: mechanisms.slice(i % 55, (i % 55) + 3).map((m) => m.id),
    safetyNote: SAFETY_MECH,
    exportJson: { name, nodes, edges, safetyNote: SAFETY_MECH },
  };
});

const glossarySeed = [
  "Case formulation",
  "Mechanism",
  "Competing hypothesis",
  "Falsification",
  "Assessment reasoning",
  "Functional impairment",
  "Symptom loop",
  "Reinforcement",
  "Avoidance",
  "Safety behavior",
  "Cognitive control",
  "Working memory",
  "Executive function",
  "Attentional bias",
  "Uncertainty",
  "Interoception",
  "Hypervigilance",
  "Reward blunting",
  "Rumination",
  "Emotion regulation",
  "Stress appraisal",
  "Operant conditioning",
  "Classical conditioning",
  "Source monitoring",
  "Cognitive rigidity",
  "Social comparison",
  "Rejection sensitivity",
  "Sleep-circadian disruption",
  "Protective factors",
  "Alternative explanation",
  "Negative reinforcement",
  "Positive reinforcement",
  "Behavioral activation",
  "Distress intolerance",
  "Experiential avoidance",
  "Safety signal",
  "Threat monitoring",
  "Interpretation bias",
  "Attention narrowing",
  "Set shifting",
  "Prospective memory",
  "Autobiographical memory",
  "Metacognition",
  "Affective forecasting",
  "Physiological arousal",
  "Habit loop",
  "Context cue",
  "Generalization",
  "Discrimination learning",
  "Extinction",
  "Approach-avoidance conflict",
  "Cognitive load",
  "Divided attention",
  "Sensory gating",
  "Feedback loop",
  "Educational formulation weight",
  "Mechanism fingerprint",
  "Competing formulation",
  "Differential hypothesis",
  "Trigger map",
  "Time course",
  "Baseline functioning",
  "Impairment gradient",
  "Mechanism graph",
  "Edge weight",
  "Short-term relief",
  "Long-term impairment",
  "Assessment concept",
  "Evidence badge",
  "Literature-supported",
  "Measurement-linked",
  "Open question",
  "Local draft",
  "Symptom trajectory",
  "Loop template",
  "Formulation arena",
  "Practice mode",
  "Learning path",
  "Coverage map",
  "Glossary term",
  "Neuropsychological mechanism",
  "Social-evaluative threat",
  "Attachment activation",
  "Conflict escalation",
  "Isolation maintenance",
  "Achievement pressure",
  "Cognitive fatigue",
  "Decision paralysis",
  "Task initiation",
  "Reassurance seeking",
  "Compulsive checking",
  "Intrusive salience",
  "Shame amplification",
  "Hostile attribution",
  "Approval seeking",
  "Behavioral shutdown",
  "Stress reactivity",
  "Health psychology mechanism",
  "Developmental context",
  "Protective routine",
  "Coping strategy",
  "Educational only",
  "Fictional case",
  "Not clinical prediction",
  "Mechanism atlas",
];

const glossaryTerms = glossarySeed.slice(0, 100);
const glossary = glossaryTerms.map((term, i) => {
  const id = slug(term);
  const definition = GLOSSARY_DEFINITIONS[id];
  if (!definition) throw new Error(`Missing GLOSSARY_DEFINITIONS for ${id}`);
  return {
    id,
    term,
    definition,
    relatedTerms: glossaryTerms.slice((i + 3) % 100, (i + 6) % 100).filter(Boolean),
  };
});

const coverageAreas = [
  [
    "Research methods and critical thinking",
    "Practice falsification, competing hypotheses, and evidence tagging across atlas entries.",
  ],
  [
    "Biological bases of behavior",
    "Neuropsychological mechanisms, sleep, arousal, and interoceptive reasoning in educational cases.",
  ],
  [
    "Sensation and perception",
    "Sensory overload and attentional narrowing templates in formulation practice.",
  ],
  ["Consciousness and sleep", "Sleep-circadian disruption cases and cognitive fog loops."],
  ["Learning", "Operant-style reinforcement, avoidance, and habit mechanisms in the atlas."],
  [
    "Memory",
    "Overgeneral memory, source monitoring, and stress-related memory disruption entries.",
  ],
  ["Cognition and intelligence", "Working memory, cognitive control, and rigidity mechanisms."],
  ["Motivation and emotion", "Reward blunting, emotion regulation, and stress reactivity content."],
  ["Development", "Attachment and developmental context in social mechanism entries."],
  ["Personality", "Trait-like patterns discussed as mechanisms, not personality disorder labels."],
  ["Social behavior", "Social comparison, rejection sensitivity, and evaluative threat cases."],
  [
    "Stress, coping, and health",
    "Health psychology style reasoning with educational-only framing.",
  ],
  [
    "Psychological disorders",
    "Abnormal psychology mechanisms taught as processes, not diagnostic advice.",
  ],
  [
    "Treatment concepts (educational context only)",
    "Exposure, behavioral activation, and regulation concepts appear as background models only — no treatment recommendations.",
  ],
];

function emit(name, content) {
  writeFileSync(join(outDir, name), content, "utf8");
  console.log("wrote", name);
}

emit(
  "mechanisms.generated.ts",
  `// Auto-generated — run: node scripts/generate-platform-content.mjs\nimport type { Mechanism } from "../atlas-data";\nexport const generatedMechanisms: Mechanism[] = ${JSON.stringify(mechanisms, null, 2)};\n`,
);

emit(
  "cases.generated.ts",
  `// Auto-generated\nimport type { CaseEntry } from "../atlas-data";\nexport const generatedCases: CaseEntry[] = ${JSON.stringify(cases, null, 2)};\n`,
);

emit(
  "assessment-concepts.ts",
  `export interface AssessmentConcept {\n  id: string;\n  name: string;\n  definition: string;\n  whyItHelps: string;\n  exampleQuestion: string;\n  relatedMechanisms: string[];\n  safetyNote: string;\n}\nexport const assessmentConcepts: AssessmentConcept[] = ${JSON.stringify(assessmentConcepts, null, 2)};\n`,
);

emit(
  "loop-templates.ts",
  `export interface LoopNode { id: string; label: string; tag: "relief" | "impair" | null }\nexport interface LoopEdge { from: string; to: string; strength: number; label?: string }\nexport interface LoopTemplate {\n  id: string;\n  name: string;\n  nodes: LoopNode[];\n  edges: LoopEdge[];\n  explanation: string;\n  relatedCases: string[];\n  relatedMechanisms: string[];\n  safetyNote: string;\n  exportJson: unknown;\n}\nexport const loopTemplates: LoopTemplate[] = ${JSON.stringify(loopTemplates, null, 2)};\n`,
);

emit(
  "glossary.ts",
  `export interface GlossaryEntry { id: string; term: string; definition: string; relatedTerms: string[] }\nexport const glossaryEntries: GlossaryEntry[] = ${JSON.stringify(glossary, null, 2)};\n`,
);

emit(
  "coverage-map.ts",
  `export interface CoverageArea { topic: string; howCovered: string }\nexport const coverageAreas: CoverageArea[] = ${JSON.stringify(
    coverageAreas.map(([topic, howCovered]) => ({ topic, howCovered })),
    null,
    2,
  )};\n`,
);

emit(
  "platform-meta.ts",
  `export const MECHANISM_COUNT = ${mechanisms.length};\nexport const CASE_COUNT = ${cases.length};\nexport const PRACTICE_MODE_COUNT = 6;\nexport const LEARNING_PATH_COUNT = 6;\nexport const LEARNING_LEVEL_COUNT = 4;\n\nexport function platformStatLine(mechanismCount: number, caseCount: number) {\n  return \`\${mechanismCount} mechanisms · \${caseCount} fictional cases · \${PRACTICE_MODE_COUNT} practice modes · \${LEARNING_PATH_COUNT} learning paths\`;\n}\n\nexport const PLATFORM_STAT_LINE = platformStatLine(MECHANISM_COUNT, CASE_COUNT);\n`,
);

console.log("Done:", mechanisms.length, "mechanisms,", cases.length, "cases");
