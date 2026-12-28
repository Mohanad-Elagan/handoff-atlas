export interface LoopNode {
  id: string;
  label: string;
  tag: "relief" | "impair" | null;
}
export interface LoopEdge {
  from: string;
  to: string;
  strength: number;
  label?: string;
}
export interface LoopTemplate {
  id: string;
  name: string;
  nodes: LoopNode[];
  edges: LoopEdge[];
  explanation: string;
  relatedCases: string[];
  relatedMechanisms: string[];
  safetyNote: string;
  exportJson: unknown;
}
export const loopTemplates: LoopTemplate[] = [
  {
    id: "anxiety-avoidance-loop",
    name: "Anxiety avoidance loop",
    nodes: [
      {
        id: "n1",
        label: "Trigger",
        tag: null,
      },
      {
        id: "n2",
        label: "Mechanism process",
        tag: null,
      },
      {
        id: "n3",
        label: "Short-term relief",
        tag: "relief",
      },
      {
        id: "n4",
        label: "Long-term impairment",
        tag: "impair",
      },
    ],
    edges: [
      {
        from: "n1",
        to: "n2",
        strength: 0.7,
        label: "activates",
      },
      {
        from: "n2",
        to: "n3",
        strength: 0.6,
        label: "relief",
      },
      {
        from: "n3",
        to: "n4",
        strength: 0.5,
        label: "cost",
      },
      {
        from: "n4",
        to: "n1",
        strength: 0.4,
        label: "feedback",
      },
    ],
    explanation:
      "Educational loop sketch for anxiety avoidance loop: trigger activates a mechanism process, short-term relief follows, and long-term impairment feeds back. Educational model only — not clinical prediction.",
    relatedCases: ["case-001", "case-002", "case-003"],
    relatedMechanisms: [
      "avoidance-reinforcement",
      "safety-behavior-maintenance",
      "reassurance-seeking-loop",
    ],
    safetyNote: "Educational model only — not clinical prediction.",
    exportJson: {
      name: "Anxiety avoidance loop",
      nodes: [
        {
          id: "n1",
          label: "Trigger",
          tag: null,
        },
        {
          id: "n2",
          label: "Mechanism process",
          tag: null,
        },
        {
          id: "n3",
          label: "Short-term relief",
          tag: "relief",
        },
        {
          id: "n4",
          label: "Long-term impairment",
          tag: "impair",
        },
      ],
      edges: [
        {
          from: "n1",
          to: "n2",
          strength: 0.7,
          label: "activates",
        },
        {
          from: "n2",
          to: "n3",
          strength: 0.6,
          label: "relief",
        },
        {
          from: "n3",
          to: "n4",
          strength: 0.5,
          label: "cost",
        },
        {
          from: "n4",
          to: "n1",
          strength: 0.4,
          label: "feedback",
        },
      ],
      safetyNote: "Educational model only — not clinical prediction.",
    },
  },
  {
    id: "social-threat-loop",
    name: "Social threat loop",
    nodes: [
      {
        id: "n1",
        label: "Trigger",
        tag: null,
      },
      {
        id: "n2",
        label: "Mechanism process",
        tag: null,
      },
      {
        id: "n3",
        label: "Short-term relief",
        tag: "relief",
      },
      {
        id: "n4",
        label: "Long-term impairment",
        tag: "impair",
      },
    ],
    edges: [
      {
        from: "n1",
        to: "n2",
        strength: 0.7,
        label: "activates",
      },
      {
        from: "n2",
        to: "n3",
        strength: 0.6,
        label: "relief",
      },
      {
        from: "n3",
        to: "n4",
        strength: 0.5,
        label: "cost",
      },
      {
        from: "n4",
        to: "n1",
        strength: 0.4,
        label: "feedback",
      },
    ],
    explanation:
      "Educational loop sketch for social threat loop: trigger activates a mechanism process, short-term relief follows, and long-term impairment feeds back. Educational model only — not clinical prediction.",
    relatedCases: ["case-002", "case-003", "case-004"],
    relatedMechanisms: [
      "safety-behavior-maintenance",
      "reassurance-seeking-loop",
      "compulsive-checking-loop",
    ],
    safetyNote: "Educational model only — not clinical prediction.",
    exportJson: {
      name: "Social threat loop",
      nodes: [
        {
          id: "n1",
          label: "Trigger",
          tag: null,
        },
        {
          id: "n2",
          label: "Mechanism process",
          tag: null,
        },
        {
          id: "n3",
          label: "Short-term relief",
          tag: "relief",
        },
        {
          id: "n4",
          label: "Long-term impairment",
          tag: "impair",
        },
      ],
      edges: [
        {
          from: "n1",
          to: "n2",
          strength: 0.7,
          label: "activates",
        },
        {
          from: "n2",
          to: "n3",
          strength: 0.6,
          label: "relief",
        },
        {
          from: "n3",
          to: "n4",
          strength: 0.5,
          label: "cost",
        },
        {
          from: "n4",
          to: "n1",
          strength: 0.4,
          label: "feedback",
        },
      ],
      safetyNote: "Educational model only — not clinical prediction.",
    },
  },
  {
    id: "worry-uncertainty-loop",
    name: "Worry uncertainty loop",
    nodes: [
      {
        id: "n1",
        label: "Trigger",
        tag: null,
      },
      {
        id: "n2",
        label: "Mechanism process",
        tag: null,
      },
      {
        id: "n3",
        label: "Short-term relief",
        tag: "relief",
      },
      {
        id: "n4",
        label: "Long-term impairment",
        tag: "impair",
      },
    ],
    edges: [
      {
        from: "n1",
        to: "n2",
        strength: 0.7,
        label: "activates",
      },
      {
        from: "n2",
        to: "n3",
        strength: 0.6,
        label: "relief",
      },
      {
        from: "n3",
        to: "n4",
        strength: 0.5,
        label: "cost",
      },
      {
        from: "n4",
        to: "n1",
        strength: 0.4,
        label: "feedback",
      },
    ],
    explanation:
      "Educational loop sketch for worry uncertainty loop: trigger activates a mechanism process, short-term relief follows, and long-term impairment feeds back. Educational model only — not clinical prediction.",
    relatedCases: ["case-003", "case-004", "case-005"],
    relatedMechanisms: [
      "reassurance-seeking-loop",
      "compulsive-checking-loop",
      "threat-monitoring",
    ],
    safetyNote: "Educational model only — not clinical prediction.",
    exportJson: {
      name: "Worry uncertainty loop",
      nodes: [
        {
          id: "n1",
          label: "Trigger",
          tag: null,
        },
        {
          id: "n2",
          label: "Mechanism process",
          tag: null,
        },
        {
          id: "n3",
          label: "Short-term relief",
          tag: "relief",
        },
        {
          id: "n4",
          label: "Long-term impairment",
          tag: "impair",
        },
      ],
      edges: [
        {
          from: "n1",
          to: "n2",
          strength: 0.7,
          label: "activates",
        },
        {
          from: "n2",
          to: "n3",
          strength: 0.6,
          label: "relief",
        },
        {
          from: "n3",
          to: "n4",
          strength: 0.5,
          label: "cost",
        },
        {
          from: "n4",
          to: "n1",
          strength: 0.4,
          label: "feedback",
        },
      ],
      safetyNote: "Educational model only — not clinical prediction.",
    },
  },
  {
    id: "sleep-cognitive-fog-loop",
    name: "Sleep cognitive fog loop",
    nodes: [
      {
        id: "n1",
        label: "Trigger",
        tag: null,
      },
      {
        id: "n2",
        label: "Mechanism process",
        tag: null,
      },
      {
        id: "n3",
        label: "Short-term relief",
        tag: "relief",
      },
      {
        id: "n4",
        label: "Long-term impairment",
        tag: "impair",
      },
    ],
    edges: [
      {
        from: "n1",
        to: "n2",
        strength: 0.7,
        label: "activates",
      },
      {
        from: "n2",
        to: "n3",
        strength: 0.6,
        label: "relief",
      },
      {
        from: "n3",
        to: "n4",
        strength: 0.5,
        label: "cost",
      },
      {
        from: "n4",
        to: "n1",
        strength: 0.4,
        label: "feedback",
      },
    ],
    explanation:
      "Educational loop sketch for sleep cognitive fog loop: trigger activates a mechanism process, short-term relief follows, and long-term impairment feeds back. Educational model only — not clinical prediction.",
    relatedCases: ["case-004", "case-005", "case-006"],
    relatedMechanisms: [
      "compulsive-checking-loop",
      "threat-monitoring",
      "intolerance-of-uncertainty",
    ],
    safetyNote: "Educational model only — not clinical prediction.",
    exportJson: {
      name: "Sleep cognitive fog loop",
      nodes: [
        {
          id: "n1",
          label: "Trigger",
          tag: null,
        },
        {
          id: "n2",
          label: "Mechanism process",
          tag: null,
        },
        {
          id: "n3",
          label: "Short-term relief",
          tag: "relief",
        },
        {
          id: "n4",
          label: "Long-term impairment",
          tag: "impair",
        },
      ],
      edges: [
        {
          from: "n1",
          to: "n2",
          strength: 0.7,
          label: "activates",
        },
        {
          from: "n2",
          to: "n3",
          strength: 0.6,
          label: "relief",
        },
        {
          from: "n3",
          to: "n4",
          strength: 0.5,
          label: "cost",
        },
        {
          from: "n4",
          to: "n1",
          strength: 0.4,
          label: "feedback",
        },
      ],
      safetyNote: "Educational model only — not clinical prediction.",
    },
  },
  {
    id: "reward-disengagement-loop",
    name: "Reward disengagement loop",
    nodes: [
      {
        id: "n1",
        label: "Trigger",
        tag: null,
      },
      {
        id: "n2",
        label: "Mechanism process",
        tag: null,
      },
      {
        id: "n3",
        label: "Short-term relief",
        tag: "relief",
      },
      {
        id: "n4",
        label: "Long-term impairment",
        tag: "impair",
      },
    ],
    edges: [
      {
        from: "n1",
        to: "n2",
        strength: 0.7,
        label: "activates",
      },
      {
        from: "n2",
        to: "n3",
        strength: 0.6,
        label: "relief",
      },
      {
        from: "n3",
        to: "n4",
        strength: 0.5,
        label: "cost",
      },
      {
        from: "n4",
        to: "n1",
        strength: 0.4,
        label: "feedback",
      },
    ],
    explanation:
      "Educational loop sketch for reward disengagement loop: trigger activates a mechanism process, short-term relief follows, and long-term impairment feeds back. Educational model only — not clinical prediction.",
    relatedCases: ["case-005", "case-006", "case-007"],
    relatedMechanisms: ["threat-monitoring", "intolerance-of-uncertainty", "shame-amplification"],
    safetyNote: "Educational model only — not clinical prediction.",
    exportJson: {
      name: "Reward disengagement loop",
      nodes: [
        {
          id: "n1",
          label: "Trigger",
          tag: null,
        },
        {
          id: "n2",
          label: "Mechanism process",
          tag: null,
        },
        {
          id: "n3",
          label: "Short-term relief",
          tag: "relief",
        },
        {
          id: "n4",
          label: "Long-term impairment",
          tag: "impair",
        },
      ],
      edges: [
        {
          from: "n1",
          to: "n2",
          strength: 0.7,
          label: "activates",
        },
        {
          from: "n2",
          to: "n3",
          strength: 0.6,
          label: "relief",
        },
        {
          from: "n3",
          to: "n4",
          strength: 0.5,
          label: "cost",
        },
        {
          from: "n4",
          to: "n1",
          strength: 0.4,
          label: "feedback",
        },
      ],
      safetyNote: "Educational model only — not clinical prediction.",
    },
  },
  {
    id: "procrastination-reinforcement-loop",
    name: "Procrastination reinforcement loop",
    nodes: [
      {
        id: "n1",
        label: "Trigger",
        tag: null,
      },
      {
        id: "n2",
        label: "Mechanism process",
        tag: null,
      },
      {
        id: "n3",
        label: "Short-term relief",
        tag: "relief",
      },
      {
        id: "n4",
        label: "Long-term impairment",
        tag: "impair",
      },
    ],
    edges: [
      {
        from: "n1",
        to: "n2",
        strength: 0.7,
        label: "activates",
      },
      {
        from: "n2",
        to: "n3",
        strength: 0.6,
        label: "relief",
      },
      {
        from: "n3",
        to: "n4",
        strength: 0.5,
        label: "cost",
      },
      {
        from: "n4",
        to: "n1",
        strength: 0.4,
        label: "feedback",
      },
    ],
    explanation:
      "Educational loop sketch for procrastination reinforcement loop: trigger activates a mechanism process, short-term relief follows, and long-term impairment feeds back. Educational model only — not clinical prediction.",
    relatedCases: ["case-006", "case-007", "case-008"],
    relatedMechanisms: [
      "intolerance-of-uncertainty",
      "shame-amplification",
      "rejection-sensitivity",
    ],
    safetyNote: "Educational model only — not clinical prediction.",
    exportJson: {
      name: "Procrastination reinforcement loop",
      nodes: [
        {
          id: "n1",
          label: "Trigger",
          tag: null,
        },
        {
          id: "n2",
          label: "Mechanism process",
          tag: null,
        },
        {
          id: "n3",
          label: "Short-term relief",
          tag: "relief",
        },
        {
          id: "n4",
          label: "Long-term impairment",
          tag: "impair",
        },
      ],
      edges: [
        {
          from: "n1",
          to: "n2",
          strength: 0.7,
          label: "activates",
        },
        {
          from: "n2",
          to: "n3",
          strength: 0.6,
          label: "relief",
        },
        {
          from: "n3",
          to: "n4",
          strength: 0.5,
          label: "cost",
        },
        {
          from: "n4",
          to: "n1",
          strength: 0.4,
          label: "feedback",
        },
      ],
      safetyNote: "Educational model only — not clinical prediction.",
    },
  },
  {
    id: "compulsive-checking-loop",
    name: "Compulsive checking loop",
    nodes: [
      {
        id: "n1",
        label: "Trigger",
        tag: null,
      },
      {
        id: "n2",
        label: "Mechanism process",
        tag: null,
      },
      {
        id: "n3",
        label: "Short-term relief",
        tag: "relief",
      },
      {
        id: "n4",
        label: "Long-term impairment",
        tag: "impair",
      },
    ],
    edges: [
      {
        from: "n1",
        to: "n2",
        strength: 0.7,
        label: "activates",
      },
      {
        from: "n2",
        to: "n3",
        strength: 0.6,
        label: "relief",
      },
      {
        from: "n3",
        to: "n4",
        strength: 0.5,
        label: "cost",
      },
      {
        from: "n4",
        to: "n1",
        strength: 0.4,
        label: "feedback",
      },
    ],
    explanation:
      "Educational loop sketch for compulsive checking loop: trigger activates a mechanism process, short-term relief follows, and long-term impairment feeds back. Educational model only — not clinical prediction.",
    relatedCases: ["case-007", "case-008", "case-009"],
    relatedMechanisms: ["shame-amplification", "rejection-sensitivity", "social-evaluative-threat"],
    safetyNote: "Educational model only — not clinical prediction.",
    exportJson: {
      name: "Compulsive checking loop",
      nodes: [
        {
          id: "n1",
          label: "Trigger",
          tag: null,
        },
        {
          id: "n2",
          label: "Mechanism process",
          tag: null,
        },
        {
          id: "n3",
          label: "Short-term relief",
          tag: "relief",
        },
        {
          id: "n4",
          label: "Long-term impairment",
          tag: "impair",
        },
      ],
      edges: [
        {
          from: "n1",
          to: "n2",
          strength: 0.7,
          label: "activates",
        },
        {
          from: "n2",
          to: "n3",
          strength: 0.6,
          label: "relief",
        },
        {
          from: "n3",
          to: "n4",
          strength: 0.5,
          label: "cost",
        },
        {
          from: "n4",
          to: "n1",
          strength: 0.4,
          label: "feedback",
        },
      ],
      safetyNote: "Educational model only — not clinical prediction.",
    },
  },
  {
    id: "reassurance-seeking-loop",
    name: "Reassurance-seeking loop",
    nodes: [
      {
        id: "n1",
        label: "Trigger",
        tag: null,
      },
      {
        id: "n2",
        label: "Mechanism process",
        tag: null,
      },
      {
        id: "n3",
        label: "Short-term relief",
        tag: "relief",
      },
      {
        id: "n4",
        label: "Long-term impairment",
        tag: "impair",
      },
    ],
    edges: [
      {
        from: "n1",
        to: "n2",
        strength: 0.7,
        label: "activates",
      },
      {
        from: "n2",
        to: "n3",
        strength: 0.6,
        label: "relief",
      },
      {
        from: "n3",
        to: "n4",
        strength: 0.5,
        label: "cost",
      },
      {
        from: "n4",
        to: "n1",
        strength: 0.4,
        label: "feedback",
      },
    ],
    explanation:
      "Educational loop sketch for reassurance-seeking loop: trigger activates a mechanism process, short-term relief follows, and long-term impairment feeds back. Educational model only — not clinical prediction.",
    relatedCases: ["case-008", "case-009", "case-010"],
    relatedMechanisms: [
      "rejection-sensitivity",
      "social-evaluative-threat",
      "trauma-memory-generalization",
    ],
    safetyNote: "Educational model only — not clinical prediction.",
    exportJson: {
      name: "Reassurance-seeking loop",
      nodes: [
        {
          id: "n1",
          label: "Trigger",
          tag: null,
        },
        {
          id: "n2",
          label: "Mechanism process",
          tag: null,
        },
        {
          id: "n3",
          label: "Short-term relief",
          tag: "relief",
        },
        {
          id: "n4",
          label: "Long-term impairment",
          tag: "impair",
        },
      ],
      edges: [
        {
          from: "n1",
          to: "n2",
          strength: 0.7,
          label: "activates",
        },
        {
          from: "n2",
          to: "n3",
          strength: 0.6,
          label: "relief",
        },
        {
          from: "n3",
          to: "n4",
          strength: 0.5,
          label: "cost",
        },
        {
          from: "n4",
          to: "n1",
          strength: 0.4,
          label: "feedback",
        },
      ],
      safetyNote: "Educational model only — not clinical prediction.",
    },
  },
  {
    id: "shame-avoidance-loop",
    name: "Shame avoidance loop",
    nodes: [
      {
        id: "n1",
        label: "Trigger",
        tag: null,
      },
      {
        id: "n2",
        label: "Mechanism process",
        tag: null,
      },
      {
        id: "n3",
        label: "Short-term relief",
        tag: "relief",
      },
      {
        id: "n4",
        label: "Long-term impairment",
        tag: "impair",
      },
    ],
    edges: [
      {
        from: "n1",
        to: "n2",
        strength: 0.7,
        label: "activates",
      },
      {
        from: "n2",
        to: "n3",
        strength: 0.6,
        label: "relief",
      },
      {
        from: "n3",
        to: "n4",
        strength: 0.5,
        label: "cost",
      },
      {
        from: "n4",
        to: "n1",
        strength: 0.4,
        label: "feedback",
      },
    ],
    explanation:
      "Educational loop sketch for shame avoidance loop: trigger activates a mechanism process, short-term relief follows, and long-term impairment feeds back. Educational model only — not clinical prediction.",
    relatedCases: ["case-009", "case-010", "case-011"],
    relatedMechanisms: [
      "social-evaluative-threat",
      "trauma-memory-generalization",
      "hypervigilance",
    ],
    safetyNote: "Educational model only — not clinical prediction.",
    exportJson: {
      name: "Shame avoidance loop",
      nodes: [
        {
          id: "n1",
          label: "Trigger",
          tag: null,
        },
        {
          id: "n2",
          label: "Mechanism process",
          tag: null,
        },
        {
          id: "n3",
          label: "Short-term relief",
          tag: "relief",
        },
        {
          id: "n4",
          label: "Long-term impairment",
          tag: "impair",
        },
      ],
      edges: [
        {
          from: "n1",
          to: "n2",
          strength: 0.7,
          label: "activates",
        },
        {
          from: "n2",
          to: "n3",
          strength: 0.6,
          label: "relief",
        },
        {
          from: "n3",
          to: "n4",
          strength: 0.5,
          label: "cost",
        },
        {
          from: "n4",
          to: "n1",
          strength: 0.4,
          label: "feedback",
        },
      ],
      safetyNote: "Educational model only — not clinical prediction.",
    },
  },
  {
    id: "trauma-hypervigilance-loop",
    name: "Trauma hypervigilance loop",
    nodes: [
      {
        id: "n1",
        label: "Trigger",
        tag: null,
      },
      {
        id: "n2",
        label: "Mechanism process",
        tag: null,
      },
      {
        id: "n3",
        label: "Short-term relief",
        tag: "relief",
      },
      {
        id: "n4",
        label: "Long-term impairment",
        tag: "impair",
      },
    ],
    edges: [
      {
        from: "n1",
        to: "n2",
        strength: 0.7,
        label: "activates",
      },
      {
        from: "n2",
        to: "n3",
        strength: 0.6,
        label: "relief",
      },
      {
        from: "n3",
        to: "n4",
        strength: 0.5,
        label: "cost",
      },
      {
        from: "n4",
        to: "n1",
        strength: 0.4,
        label: "feedback",
      },
    ],
    explanation:
      "Educational loop sketch for trauma hypervigilance loop: trigger activates a mechanism process, short-term relief follows, and long-term impairment feeds back. Educational model only — not clinical prediction.",
    relatedCases: ["case-010", "case-011", "case-012"],
    relatedMechanisms: [
      "trauma-memory-generalization",
      "hypervigilance",
      "intrusive-thought-salience",
    ],
    safetyNote: "Educational model only — not clinical prediction.",
    exportJson: {
      name: "Trauma hypervigilance loop",
      nodes: [
        {
          id: "n1",
          label: "Trigger",
          tag: null,
        },
        {
          id: "n2",
          label: "Mechanism process",
          tag: null,
        },
        {
          id: "n3",
          label: "Short-term relief",
          tag: "relief",
        },
        {
          id: "n4",
          label: "Long-term impairment",
          tag: "impair",
        },
      ],
      edges: [
        {
          from: "n1",
          to: "n2",
          strength: 0.7,
          label: "activates",
        },
        {
          from: "n2",
          to: "n3",
          strength: 0.6,
          label: "relief",
        },
        {
          from: "n3",
          to: "n4",
          strength: 0.5,
          label: "cost",
        },
        {
          from: "n4",
          to: "n1",
          strength: 0.4,
          label: "feedback",
        },
      ],
      safetyNote: "Educational model only — not clinical prediction.",
    },
  },
  {
    id: "emotion-escalation-loop",
    name: "Emotion escalation loop",
    nodes: [
      {
        id: "n1",
        label: "Trigger",
        tag: null,
      },
      {
        id: "n2",
        label: "Mechanism process",
        tag: null,
      },
      {
        id: "n3",
        label: "Short-term relief",
        tag: "relief",
      },
      {
        id: "n4",
        label: "Long-term impairment",
        tag: "impair",
      },
    ],
    edges: [
      {
        from: "n1",
        to: "n2",
        strength: 0.7,
        label: "activates",
      },
      {
        from: "n2",
        to: "n3",
        strength: 0.6,
        label: "relief",
      },
      {
        from: "n3",
        to: "n4",
        strength: 0.5,
        label: "cost",
      },
      {
        from: "n4",
        to: "n1",
        strength: 0.4,
        label: "feedback",
      },
    ],
    explanation:
      "Educational loop sketch for emotion escalation loop: trigger activates a mechanism process, short-term relief follows, and long-term impairment feeds back. Educational model only — not clinical prediction.",
    relatedCases: ["case-011", "case-012", "case-013"],
    relatedMechanisms: ["hypervigilance", "intrusive-thought-salience", "rumination-loop"],
    safetyNote: "Educational model only — not clinical prediction.",
    exportJson: {
      name: "Emotion escalation loop",
      nodes: [
        {
          id: "n1",
          label: "Trigger",
          tag: null,
        },
        {
          id: "n2",
          label: "Mechanism process",
          tag: null,
        },
        {
          id: "n3",
          label: "Short-term relief",
          tag: "relief",
        },
        {
          id: "n4",
          label: "Long-term impairment",
          tag: "impair",
        },
      ],
      edges: [
        {
          from: "n1",
          to: "n2",
          strength: 0.7,
          label: "activates",
        },
        {
          from: "n2",
          to: "n3",
          strength: 0.6,
          label: "relief",
        },
        {
          from: "n3",
          to: "n4",
          strength: 0.5,
          label: "cost",
        },
        {
          from: "n4",
          to: "n1",
          strength: 0.4,
          label: "feedback",
        },
      ],
      safetyNote: "Educational model only — not clinical prediction.",
    },
  },
  {
    id: "cognitive-rigidity-loop",
    name: "Cognitive rigidity loop",
    nodes: [
      {
        id: "n1",
        label: "Trigger",
        tag: null,
      },
      {
        id: "n2",
        label: "Mechanism process",
        tag: null,
      },
      {
        id: "n3",
        label: "Short-term relief",
        tag: "relief",
      },
      {
        id: "n4",
        label: "Long-term impairment",
        tag: "impair",
      },
    ],
    edges: [
      {
        from: "n1",
        to: "n2",
        strength: 0.7,
        label: "activates",
      },
      {
        from: "n2",
        to: "n3",
        strength: 0.6,
        label: "relief",
      },
      {
        from: "n3",
        to: "n4",
        strength: 0.5,
        label: "cost",
      },
      {
        from: "n4",
        to: "n1",
        strength: 0.4,
        label: "feedback",
      },
    ],
    explanation:
      "Educational loop sketch for cognitive rigidity loop: trigger activates a mechanism process, short-term relief follows, and long-term impairment feeds back. Educational model only — not clinical prediction.",
    relatedCases: ["case-012", "case-013", "case-014"],
    relatedMechanisms: ["intrusive-thought-salience", "rumination-loop", "working-memory-overload"],
    safetyNote: "Educational model only — not clinical prediction.",
    exportJson: {
      name: "Cognitive rigidity loop",
      nodes: [
        {
          id: "n1",
          label: "Trigger",
          tag: null,
        },
        {
          id: "n2",
          label: "Mechanism process",
          tag: null,
        },
        {
          id: "n3",
          label: "Short-term relief",
          tag: "relief",
        },
        {
          id: "n4",
          label: "Long-term impairment",
          tag: "impair",
        },
      ],
      edges: [
        {
          from: "n1",
          to: "n2",
          strength: 0.7,
          label: "activates",
        },
        {
          from: "n2",
          to: "n3",
          strength: 0.6,
          label: "relief",
        },
        {
          from: "n3",
          to: "n4",
          strength: 0.5,
          label: "cost",
        },
        {
          from: "n4",
          to: "n1",
          strength: 0.4,
          label: "feedback",
        },
      ],
      safetyNote: "Educational model only — not clinical prediction.",
    },
  },
  {
    id: "irritability-conflict-loop",
    name: "Irritability conflict loop",
    nodes: [
      {
        id: "n1",
        label: "Trigger",
        tag: null,
      },
      {
        id: "n2",
        label: "Mechanism process",
        tag: null,
      },
      {
        id: "n3",
        label: "Short-term relief",
        tag: "relief",
      },
      {
        id: "n4",
        label: "Long-term impairment",
        tag: "impair",
      },
    ],
    edges: [
      {
        from: "n1",
        to: "n2",
        strength: 0.7,
        label: "activates",
      },
      {
        from: "n2",
        to: "n3",
        strength: 0.6,
        label: "relief",
      },
      {
        from: "n3",
        to: "n4",
        strength: 0.5,
        label: "cost",
      },
      {
        from: "n4",
        to: "n1",
        strength: 0.4,
        label: "feedback",
      },
    ],
    explanation:
      "Educational loop sketch for irritability conflict loop: trigger activates a mechanism process, short-term relief follows, and long-term impairment feeds back. Educational model only — not clinical prediction.",
    relatedCases: ["case-013", "case-014", "case-015"],
    relatedMechanisms: ["rumination-loop", "working-memory-overload", "cognitive-control-failure"],
    safetyNote: "Educational model only — not clinical prediction.",
    exportJson: {
      name: "Irritability conflict loop",
      nodes: [
        {
          id: "n1",
          label: "Trigger",
          tag: null,
        },
        {
          id: "n2",
          label: "Mechanism process",
          tag: null,
        },
        {
          id: "n3",
          label: "Short-term relief",
          tag: "relief",
        },
        {
          id: "n4",
          label: "Long-term impairment",
          tag: "impair",
        },
      ],
      edges: [
        {
          from: "n1",
          to: "n2",
          strength: 0.7,
          label: "activates",
        },
        {
          from: "n2",
          to: "n3",
          strength: 0.6,
          label: "relief",
        },
        {
          from: "n3",
          to: "n4",
          strength: 0.5,
          label: "cost",
        },
        {
          from: "n4",
          to: "n1",
          strength: 0.4,
          label: "feedback",
        },
      ],
      safetyNote: "Educational model only — not clinical prediction.",
    },
  },
  {
    id: "sensory-overload-shutdown-loop",
    name: "Sensory overload shutdown loop",
    nodes: [
      {
        id: "n1",
        label: "Trigger",
        tag: null,
      },
      {
        id: "n2",
        label: "Mechanism process",
        tag: null,
      },
      {
        id: "n3",
        label: "Short-term relief",
        tag: "relief",
      },
      {
        id: "n4",
        label: "Long-term impairment",
        tag: "impair",
      },
    ],
    edges: [
      {
        from: "n1",
        to: "n2",
        strength: 0.7,
        label: "activates",
      },
      {
        from: "n2",
        to: "n3",
        strength: 0.6,
        label: "relief",
      },
      {
        from: "n3",
        to: "n4",
        strength: 0.5,
        label: "cost",
      },
      {
        from: "n4",
        to: "n1",
        strength: 0.4,
        label: "feedback",
      },
    ],
    explanation:
      "Educational loop sketch for sensory overload shutdown loop: trigger activates a mechanism process, short-term relief follows, and long-term impairment feeds back. Educational model only — not clinical prediction.",
    relatedCases: ["case-014", "case-015", "case-016"],
    relatedMechanisms: [
      "working-memory-overload",
      "cognitive-control-failure",
      "attentional-threat-bias",
    ],
    safetyNote: "Educational model only — not clinical prediction.",
    exportJson: {
      name: "Sensory overload shutdown loop",
      nodes: [
        {
          id: "n1",
          label: "Trigger",
          tag: null,
        },
        {
          id: "n2",
          label: "Mechanism process",
          tag: null,
        },
        {
          id: "n3",
          label: "Short-term relief",
          tag: "relief",
        },
        {
          id: "n4",
          label: "Long-term impairment",
          tag: "impair",
        },
      ],
      edges: [
        {
          from: "n1",
          to: "n2",
          strength: 0.7,
          label: "activates",
        },
        {
          from: "n2",
          to: "n3",
          strength: 0.6,
          label: "relief",
        },
        {
          from: "n3",
          to: "n4",
          strength: 0.5,
          label: "cost",
        },
        {
          from: "n4",
          to: "n1",
          strength: 0.4,
          label: "feedback",
        },
      ],
      safetyNote: "Educational model only — not clinical prediction.",
    },
  },
  {
    id: "achievement-pressure-burnout-loop",
    name: "Achievement pressure burnout loop",
    nodes: [
      {
        id: "n1",
        label: "Trigger",
        tag: null,
      },
      {
        id: "n2",
        label: "Mechanism process",
        tag: null,
      },
      {
        id: "n3",
        label: "Short-term relief",
        tag: "relief",
      },
      {
        id: "n4",
        label: "Long-term impairment",
        tag: "impair",
      },
    ],
    edges: [
      {
        from: "n1",
        to: "n2",
        strength: 0.7,
        label: "activates",
      },
      {
        from: "n2",
        to: "n3",
        strength: 0.6,
        label: "relief",
      },
      {
        from: "n3",
        to: "n4",
        strength: 0.5,
        label: "cost",
      },
      {
        from: "n4",
        to: "n1",
        strength: 0.4,
        label: "feedback",
      },
    ],
    explanation:
      "Educational loop sketch for achievement pressure burnout loop: trigger activates a mechanism process, short-term relief follows, and long-term impairment feeds back. Educational model only — not clinical prediction.",
    relatedCases: ["case-015", "case-016", "case-017"],
    relatedMechanisms: [
      "cognitive-control-failure",
      "attentional-threat-bias",
      "cognitive-rigidity",
    ],
    safetyNote: "Educational model only — not clinical prediction.",
    exportJson: {
      name: "Achievement pressure burnout loop",
      nodes: [
        {
          id: "n1",
          label: "Trigger",
          tag: null,
        },
        {
          id: "n2",
          label: "Mechanism process",
          tag: null,
        },
        {
          id: "n3",
          label: "Short-term relief",
          tag: "relief",
        },
        {
          id: "n4",
          label: "Long-term impairment",
          tag: "impair",
        },
      ],
      edges: [
        {
          from: "n1",
          to: "n2",
          strength: 0.7,
          label: "activates",
        },
        {
          from: "n2",
          to: "n3",
          strength: 0.6,
          label: "relief",
        },
        {
          from: "n3",
          to: "n4",
          strength: 0.5,
          label: "cost",
        },
        {
          from: "n4",
          to: "n1",
          strength: 0.4,
          label: "feedback",
        },
      ],
      safetyNote: "Educational model only — not clinical prediction.",
    },
  },
  {
    id: "rejection-sensitivity-withdrawal-loop",
    name: "Rejection sensitivity withdrawal loop",
    nodes: [
      {
        id: "n1",
        label: "Trigger",
        tag: null,
      },
      {
        id: "n2",
        label: "Mechanism process",
        tag: null,
      },
      {
        id: "n3",
        label: "Short-term relief",
        tag: "relief",
      },
      {
        id: "n4",
        label: "Long-term impairment",
        tag: "impair",
      },
    ],
    edges: [
      {
        from: "n1",
        to: "n2",
        strength: 0.7,
        label: "activates",
      },
      {
        from: "n2",
        to: "n3",
        strength: 0.6,
        label: "relief",
      },
      {
        from: "n3",
        to: "n4",
        strength: 0.5,
        label: "cost",
      },
      {
        from: "n4",
        to: "n1",
        strength: 0.4,
        label: "feedback",
      },
    ],
    explanation:
      "Educational loop sketch for rejection sensitivity withdrawal loop: trigger activates a mechanism process, short-term relief follows, and long-term impairment feeds back. Educational model only — not clinical prediction.",
    relatedCases: ["case-016", "case-017", "case-018"],
    relatedMechanisms: [
      "attentional-threat-bias",
      "cognitive-rigidity",
      "negative-interpretation-bias",
    ],
    safetyNote: "Educational model only — not clinical prediction.",
    exportJson: {
      name: "Rejection sensitivity withdrawal loop",
      nodes: [
        {
          id: "n1",
          label: "Trigger",
          tag: null,
        },
        {
          id: "n2",
          label: "Mechanism process",
          tag: null,
        },
        {
          id: "n3",
          label: "Short-term relief",
          tag: "relief",
        },
        {
          id: "n4",
          label: "Long-term impairment",
          tag: "impair",
        },
      ],
      edges: [
        {
          from: "n1",
          to: "n2",
          strength: 0.7,
          label: "activates",
        },
        {
          from: "n2",
          to: "n3",
          strength: 0.6,
          label: "relief",
        },
        {
          from: "n3",
          to: "n4",
          strength: 0.5,
          label: "cost",
        },
        {
          from: "n4",
          to: "n1",
          strength: 0.4,
          label: "feedback",
        },
      ],
      safetyNote: "Educational model only — not clinical prediction.",
    },
  },
  {
    id: "panic-like-arousal-loop",
    name: "Panic-like arousal loop",
    nodes: [
      {
        id: "n1",
        label: "Trigger",
        tag: null,
      },
      {
        id: "n2",
        label: "Mechanism process",
        tag: null,
      },
      {
        id: "n3",
        label: "Short-term relief",
        tag: "relief",
      },
      {
        id: "n4",
        label: "Long-term impairment",
        tag: "impair",
      },
    ],
    edges: [
      {
        from: "n1",
        to: "n2",
        strength: 0.7,
        label: "activates",
      },
      {
        from: "n2",
        to: "n3",
        strength: 0.6,
        label: "relief",
      },
      {
        from: "n3",
        to: "n4",
        strength: 0.5,
        label: "cost",
      },
      {
        from: "n4",
        to: "n1",
        strength: 0.4,
        label: "feedback",
      },
    ],
    explanation:
      "Educational loop sketch for panic-like arousal loop: trigger activates a mechanism process, short-term relief follows, and long-term impairment feeds back. Educational model only — not clinical prediction.",
    relatedCases: ["case-017", "case-018", "case-019"],
    relatedMechanisms: [
      "cognitive-rigidity",
      "negative-interpretation-bias",
      "overgeneral-autobiographical-memory",
    ],
    safetyNote: "Educational model only — not clinical prediction.",
    exportJson: {
      name: "Panic-like arousal loop",
      nodes: [
        {
          id: "n1",
          label: "Trigger",
          tag: null,
        },
        {
          id: "n2",
          label: "Mechanism process",
          tag: null,
        },
        {
          id: "n3",
          label: "Short-term relief",
          tag: "relief",
        },
        {
          id: "n4",
          label: "Long-term impairment",
          tag: "impair",
        },
      ],
      edges: [
        {
          from: "n1",
          to: "n2",
          strength: 0.7,
          label: "activates",
        },
        {
          from: "n2",
          to: "n3",
          strength: 0.6,
          label: "relief",
        },
        {
          from: "n3",
          to: "n4",
          strength: 0.5,
          label: "cost",
        },
        {
          from: "n4",
          to: "n1",
          strength: 0.4,
          label: "feedback",
        },
      ],
      safetyNote: "Educational model only — not clinical prediction.",
    },
  },
  {
    id: "stress-physical-symptom-loop",
    name: "Stress physical symptom loop",
    nodes: [
      {
        id: "n1",
        label: "Trigger",
        tag: null,
      },
      {
        id: "n2",
        label: "Mechanism process",
        tag: null,
      },
      {
        id: "n3",
        label: "Short-term relief",
        tag: "relief",
      },
      {
        id: "n4",
        label: "Long-term impairment",
        tag: "impair",
      },
    ],
    edges: [
      {
        from: "n1",
        to: "n2",
        strength: 0.7,
        label: "activates",
      },
      {
        from: "n2",
        to: "n3",
        strength: 0.6,
        label: "relief",
      },
      {
        from: "n3",
        to: "n4",
        strength: 0.5,
        label: "cost",
      },
      {
        from: "n4",
        to: "n1",
        strength: 0.4,
        label: "feedback",
      },
    ],
    explanation:
      "Educational loop sketch for stress physical symptom loop: trigger activates a mechanism process, short-term relief follows, and long-term impairment feeds back. Educational model only — not clinical prediction.",
    relatedCases: ["case-018", "case-019", "case-020"],
    relatedMechanisms: [
      "negative-interpretation-bias",
      "overgeneral-autobiographical-memory",
      "impaired-cognitive-state-switching",
    ],
    safetyNote: "Educational model only — not clinical prediction.",
    exportJson: {
      name: "Stress physical symptom loop",
      nodes: [
        {
          id: "n1",
          label: "Trigger",
          tag: null,
        },
        {
          id: "n2",
          label: "Mechanism process",
          tag: null,
        },
        {
          id: "n3",
          label: "Short-term relief",
          tag: "relief",
        },
        {
          id: "n4",
          label: "Long-term impairment",
          tag: "impair",
        },
      ],
      edges: [
        {
          from: "n1",
          to: "n2",
          strength: 0.7,
          label: "activates",
        },
        {
          from: "n2",
          to: "n3",
          strength: 0.6,
          label: "relief",
        },
        {
          from: "n3",
          to: "n4",
          strength: 0.5,
          label: "cost",
        },
        {
          from: "n4",
          to: "n1",
          strength: 0.4,
          label: "feedback",
        },
      ],
      safetyNote: "Educational model only — not clinical prediction.",
    },
  },
];
