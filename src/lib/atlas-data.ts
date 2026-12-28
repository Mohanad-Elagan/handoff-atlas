import { generatedMechanisms } from "./content/mechanisms.generated";
import { generatedCases } from "./content/cases.generated";

export type Category =
  | "Cognitive"
  | "Affective"
  | "Social"
  | "Neuropsychological"
  | "Developmental"
  | "Computational"
  | "Assessment-linked";

export type Evidence =
  | "Conceptual"
  | "Literature-supported"
  | "Measurement-linked"
  | "Computationally modeled"
  | "Needs stronger evidence"
  | "Open question";

export interface Mechanism {
  id: string;
  code: string;
  name: string;
  categories: Category[];
  definition: string;
  studentExplanation: string;
  symptoms: string[];
  assessments: string[];
  computational: string;
  evidence: Evidence;
  openQuestions: number;
  clinicalRelevance: string;
  neuropsychRelevance: string;
  exampleCase: string;
  linkedCaseId?: string;
  commonConfusion: string;
  fictionalCaseExample: string;
  falsificationQuestion: string;
  evidenceNotes: string;
  sourceGuide: string;
  safetyNote: string;
  notes: { author: string; text: string }[];
}

export interface Formulation {
  id: string;
  name: string;
  mechanisms: string[];
  support: string[];
  weaken: string[];
  assessment: string;
  confidence: number;
}

export interface CaseEntry {
  id: string;
  code: string;
  title: string;
  difficulty: string;
  estimatedTime: string;
  safetyNote: string;
  vignette: string;
  pattern: string;
  impairment: string;
  possibleMechanisms: string[];
  assessmentQuestions: string[];
  formulations: Formulation[];
  fingerprint: { mechanism: string; weight: number }[];
  contributionPrompt: string;
  falsification: string;
  symptomLoopExample: string;
  learningGoals: string[];
}

export const mechanisms: Mechanism[] = generatedMechanisms;
export const cases: CaseEntry[] = generatedCases;

export const categories: Category[] = [
  "Cognitive",
  "Affective",
  "Social",
  "Neuropsychological",
  "Developmental",
  "Computational",
  "Assessment-linked",
];

export const evidenceColor: Record<Evidence, string> = {
  Conceptual: "text-muted-foreground border-muted-foreground/40 bg-muted/40",
  "Literature-supported": "text-indigo border-indigo/40 bg-indigo/10",
  "Measurement-linked": "text-teal border-teal/40 bg-teal/10",
  "Computationally modeled": "text-indigo border-indigo/40 bg-indigo/10",
  "Needs stronger evidence": "text-rust border-rust/40 bg-rust/10",
  "Open question": "text-amber border-amber/40 bg-amber/10",
};
