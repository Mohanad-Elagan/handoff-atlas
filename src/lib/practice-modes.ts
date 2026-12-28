export const practiceModes = [
  {
    key: "formulate",
    n: "01",
    title: "Mechanism Selection",
    prompt:
      "Read the fictional case shown. Choose mechanisms that could explain it. Name a primary mechanism, link it to specific observations, and note one piece of residual uncertainty.",
    placeholder: "Primary mechanism:\nWhy this fits the case:\nResidual uncertainty:",
  },
  {
    key: "compare",
    n: "02",
    title: "Competing Formulation Comparison",
    prompt:
      "Compare two plausible explanations for the same fictional case. Describe how their predictions overlap and what would distinguish them.",
    placeholder: "Formulation A:\nFormulation B:\nOverlap:\nDistinguishing predictions:",
  },
  {
    key: "assess",
    n: "03",
    title: "Assessment Reasoning",
    prompt:
      "Choose what information would distinguish two competing hypotheses. Name an assessment concept, measure, or interview question and explain why it discriminates.",
    placeholder:
      "Competing hypotheses:\nAssessment that distinguishes them:\nWhy it discriminates:",
  },
  {
    key: "falsify",
    n: "04",
    title: "Falsification Test Writing",
    prompt:
      "Write what observation would weaken your formulation. Make it concrete enough that someone else could check it in an educational exercise.",
    placeholder:
      "Preferred formulation:\nObservation that would weaken it:\nHow it would be measured:",
  },
  {
    key: "loops",
    n: "05",
    title: "Symptom Loop Building",
    prompt:
      "Sketch a symptom loop for the case: list nodes, directed edges, and mark any short-term relief and long-term impairment links. Educational model only.",
    placeholder: "Nodes:\nEdges:\nRelief link:\nImpairment link:\nFalsifier:",
  },
  {
    key: "evidence",
    n: "06",
    title: "Evidence Strength Sorting",
    prompt:
      "Sort mechanism claims by evidence strength for teaching: literature-supported, measurement-linked, open question, or needs stronger evidence. Explain your ranking.",
    placeholder:
      "Strongest claim:\nWeakest claim:\nWhy the ranking differs:\nWhat evidence is still missing:",
  },
] as const;

export type PracticeModeKey = (typeof practiceModes)[number]["key"];
