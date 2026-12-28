export interface AssessmentConcept {
  id: string;
  name: string;
  definition: string;
  whyItHelps: string;
  exampleQuestion: string;
  relatedMechanisms: string[];
  safetyNote: string;
}
export const assessmentConcepts: AssessmentConcept[] = [
  {
    id: "time-course",
    name: "Time course",
    definition:
      "Looks at when the pattern began, whether it is episodic or persistent, and whether changes follow stress, sleep disruption, avoidance, or context changes.",
    whyItHelps:
      "Helps distinguish acute stress reactivity from chronic avoidance or rumination loops.",
    exampleQuestion:
      "Did the presentation fear begin after one incident or build gradually across the term?",
    relatedMechanisms: [
      "avoidance-reinforcement",
      "safety-behavior-maintenance",
      "reassurance-seeking-loop",
      "compulsive-checking-loop",
      "threat-monitoring",
    ],
    safetyNote: "Educational reasoning only — not a clinical testing recommendation.",
  },
  {
    id: "onset-pattern",
    name: "Onset pattern",
    definition:
      "Whether difficulties started suddenly after an event, gradually, or in relation to a developmental transition.",
    whyItHelps:
      "Distinguishes trauma-linked hypervigilance from trait-like social-evaluative patterns.",
    exampleQuestion: "Was the first avoidance episode tied to a specific classroom moment?",
    relatedMechanisms: [
      "safety-behavior-maintenance",
      "reassurance-seeking-loop",
      "compulsive-checking-loop",
      "threat-monitoring",
      "intolerance-of-uncertainty",
    ],
    safetyNote: "Educational reasoning only — not a clinical testing recommendation.",
  },
  {
    id: "impairment-across-settings",
    name: "Impairment across settings",
    definition:
      "How much functioning drops in academic, social, work, and home contexts—not just one setting.",
    whyItHelps: "Some mechanisms are context-bound; others spread once a core loop generalizes.",
    exampleQuestion: "Does avoidance appear only in seminars or also in study groups and work?",
    relatedMechanisms: [
      "reassurance-seeking-loop",
      "compulsive-checking-loop",
      "threat-monitoring",
      "intolerance-of-uncertainty",
      "shame-amplification",
    ],
    safetyNote: "Educational reasoning only — not a clinical testing recommendation.",
  },
  {
    id: "sleep-quality",
    name: "Sleep quality",
    definition:
      "Helps distinguish fatigue, attention problems, and emotional reactivity linked to sleep disruption from mechanisms driven mainly by threat, avoidance, or reward loss.",
    whyItHelps:
      "Separates sleep-circadian disruption and cognitive fatigue from primary threat-monitoring or social-evaluative patterns.",
    exampleQuestion: "Do symptoms worsen on nights with fewer than six hours of sleep?",
    relatedMechanisms: [
      "compulsive-checking-loop",
      "threat-monitoring",
      "intolerance-of-uncertainty",
      "shame-amplification",
      "rejection-sensitivity",
    ],
    safetyNote: "Educational reasoning only — not a clinical testing recommendation.",
  },
  {
    id: "trigger-mapping",
    name: "Trigger mapping",
    definition:
      "Listing cues—people, places, tasks, bodily sensations—that reliably precede distress or avoidance.",
    whyItHelps: "Reveals whether threat monitoring or social-evaluative mechanisms fit best.",
    exampleQuestion: "Which three situations most reliably precede the urge to escape?",
    relatedMechanisms: [
      "threat-monitoring",
      "intolerance-of-uncertainty",
      "shame-amplification",
      "rejection-sensitivity",
      "social-evaluative-threat",
    ],
    safetyNote: "Educational reasoning only — not a clinical testing recommendation.",
  },
  {
    id: "avoidance-pattern",
    name: "Avoidance pattern",
    definition:
      "Observable withdrawal, delay, or ritualized escape that reduces contact with feared cues.",
    whyItHelps: "Central for testing avoidance reinforcement versus low motivation accounts.",
    exampleQuestion: "What behaviors remove the student from the feared situation entirely?",
    relatedMechanisms: [
      "intolerance-of-uncertainty",
      "shame-amplification",
      "rejection-sensitivity",
      "social-evaluative-threat",
      "trauma-memory-generalization",
    ],
    safetyNote: "Educational reasoning only — not a clinical testing recommendation.",
  },
  {
    id: "task-specific-attention",
    name: "Task-specific attention",
    definition:
      "Whether attention deficits appear only under high demand or across low-demand activities too.",
    whyItHelps: "Separates working-memory overload from global cognitive fatigue.",
    exampleQuestion: "Can the student focus during a favorite hobby but not during readings?",
    relatedMechanisms: [
      "shame-amplification",
      "rejection-sensitivity",
      "social-evaluative-threat",
      "trauma-memory-generalization",
      "hypervigilance",
    ],
    safetyNote: "Educational reasoning only — not a clinical testing recommendation.",
  },
  {
    id: "reward-responsiveness",
    name: "Reward responsiveness",
    definition:
      "Changes in pleasure, interest, or effort when usually rewarding activities are offered.",
    whyItHelps: "Differentiates reward blunting from situational avoidance of evaluative tasks.",
    exampleQuestion: "Do enjoyable activities still feel motivating on good days?",
    relatedMechanisms: [
      "rejection-sensitivity",
      "social-evaluative-threat",
      "trauma-memory-generalization",
      "hypervigilance",
      "intrusive-thought-salience",
    ],
    safetyNote: "Educational reasoning only — not a clinical testing recommendation.",
  },
  {
    id: "physiological-arousal",
    name: "Physiological arousal",
    definition:
      "Heart rate, breathing, muscle tension, and other bodily signs during neutral and stressful moments.",
    whyItHelps:
      "Supports distinguishing interoceptive misinterpretation from generalized stress reactivity.",
    exampleQuestion: "Do bodily sensations appear before or only after catastrophic thoughts?",
    relatedMechanisms: [
      "social-evaluative-threat",
      "trauma-memory-generalization",
      "hypervigilance",
      "intrusive-thought-salience",
      "rumination-loop",
    ],
    safetyNote: "Educational reasoning only — not a clinical testing recommendation.",
  },
  {
    id: "intrusive-thought-frequency",
    name: "Intrusive thought frequency",
    definition:
      "How often unwanted thoughts arrive, how long they last, and what responses follow.",
    whyItHelps: "Clarifies intrusive-thought salience versus rumination about past events.",
    exampleQuestion:
      "Are thoughts ego-dystonic impulses or repetitive reviews of old conversations?",
    relatedMechanisms: [
      "trauma-memory-generalization",
      "hypervigilance",
      "intrusive-thought-salience",
      "rumination-loop",
      "working-memory-overload",
    ],
    safetyNote: "Educational reasoning only — not a clinical testing recommendation.",
  },
  {
    id: "safety-behaviors",
    name: "Safety behaviors",
    definition:
      "Subtle precautions—checking, reassurance, distraction—used to prevent feared outcomes.",
    whyItHelps: "Explains why exposure-style improvement might stall if precautions remain.",
    exampleQuestion: "What would the student refuse to do without a backup plan?",
    relatedMechanisms: [
      "hypervigilance",
      "intrusive-thought-salience",
      "rumination-loop",
      "working-memory-overload",
      "cognitive-control-failure",
    ],
    safetyNote: "Educational reasoning only — not a clinical testing recommendation.",
  },
  {
    id: "reassurance-seeking-frequency",
    name: "Reassurance-seeking frequency",
    definition:
      "How often the student asks others to confirm safety, competence, or relationship status.",
    whyItHelps: "Marks reassurance loops distinct from independent compulsive checking.",
    exampleQuestion: "Does anxiety return within an hour after receiving reassurance?",
    relatedMechanisms: [
      "intrusive-thought-salience",
      "rumination-loop",
      "working-memory-overload",
      "cognitive-control-failure",
      "attentional-threat-bias",
    ],
    safetyNote: "Educational reasoning only — not a clinical testing recommendation.",
  },
  {
    id: "emotional-recovery-time",
    name: "Emotional recovery time",
    definition: "How long it takes to return to baseline mood or calm after a conflict or setback.",
    whyItHelps: "Long recovery may fit emotion-regulation difficulty or irritability escalation.",
    exampleQuestion: "After an argument, is calm restored the same day or days later?",
    relatedMechanisms: [
      "rumination-loop",
      "working-memory-overload",
      "cognitive-control-failure",
      "attentional-threat-bias",
      "cognitive-rigidity",
    ],
    safetyNote: "Educational reasoning only — not a clinical testing recommendation.",
  },
  {
    id: "cognitive-fatigue-pattern",
    name: "Cognitive fatigue pattern",
    definition:
      "Mental exhaustion that worsens with sustained effort, poor sleep, or sensory load.",
    whyItHelps: "Links neuropsychological fatigue mechanisms to performance collapse patterns.",
    exampleQuestion: "Does reading speed drop after ninety minutes even when anxiety is low?",
    relatedMechanisms: [
      "working-memory-overload",
      "cognitive-control-failure",
      "attentional-threat-bias",
      "cognitive-rigidity",
      "negative-interpretation-bias",
    ],
    safetyNote: "Educational reasoning only — not a clinical testing recommendation.",
  },
  {
    id: "memory-specificity",
    name: "Memory specificity",
    definition:
      "Whether autobiographical recall is specific and contextual or vague and overgeneral.",
    whyItHelps: "Supports overgeneral memory mechanisms versus trauma generalization.",
    exampleQuestion: "Can the student describe a recent good day with concrete details?",
    relatedMechanisms: [
      "cognitive-control-failure",
      "attentional-threat-bias",
      "cognitive-rigidity",
      "negative-interpretation-bias",
      "overgeneral-autobiographical-memory",
    ],
    safetyNote: "Educational reasoning only — not a clinical testing recommendation.",
  },
  {
    id: "executive-function-demand",
    name: "Executive function demand",
    definition:
      "Planning, initiation, switching, and inhibition demands of current academic tasks.",
    whyItHelps: "High demand contexts expose control failure separate from trait anxiety.",
    exampleQuestion: "Which assignments require switching between subtasks every few minutes?",
    relatedMechanisms: [
      "attentional-threat-bias",
      "cognitive-rigidity",
      "negative-interpretation-bias",
      "overgeneral-autobiographical-memory",
      "impaired-cognitive-state-switching",
    ],
    safetyNote: "Educational reasoning only — not a clinical testing recommendation.",
  },
  {
    id: "social-evaluative-context",
    name: "Social-evaluative context",
    definition:
      "Situations where performance might be judged by peers, instructors, or authority figures.",
    whyItHelps: "Tests social-evaluative threat against broader avoidance reinforcement.",
    exampleQuestion: "Are symptoms absent in private study but intense in graded performance?",
    relatedMechanisms: [
      "cognitive-rigidity",
      "negative-interpretation-bias",
      "overgeneral-autobiographical-memory",
      "impaired-cognitive-state-switching",
      "metacognitive-miscalibration",
    ],
    safetyNote: "Educational reasoning only — not a clinical testing recommendation.",
  },
  {
    id: "uncertainty-tolerance",
    name: "Uncertainty tolerance",
    definition:
      "How the student reacts to ambiguous outcomes, waiting periods, or incomplete information.",
    whyItHelps: "Core to intolerance-of-uncertainty versus concrete threat monitoring.",
    exampleQuestion: "Which unknowns feel unbearable even when danger is unlikely?",
    relatedMechanisms: [
      "negative-interpretation-bias",
      "overgeneral-autobiographical-memory",
      "impaired-cognitive-state-switching",
      "metacognitive-miscalibration",
      "source-monitoring-error",
    ],
    safetyNote: "Educational reasoning only — not a clinical testing recommendation.",
  },
  {
    id: "functional-impairment",
    name: "Functional impairment",
    definition:
      "Concrete losses in grades, attendance, relationships, self-care, or role fulfillment.",
    whyItHelps: "Grounds formulation in observable impact rather than label-level descriptions.",
    exampleQuestion: "What important goal has been delayed or abandoned this month?",
    relatedMechanisms: [
      "overgeneral-autobiographical-memory",
      "impaired-cognitive-state-switching",
      "metacognitive-miscalibration",
      "source-monitoring-error",
      "confirmation-bias-in-self-appraisal",
    ],
    safetyNote: "Educational reasoning only — not a clinical testing recommendation.",
  },
  {
    id: "protective-factors",
    name: "Protective factors",
    definition: "Routines, relationships, or skills that buffer distress or support recovery.",
    whyItHelps: "Shows whether impairment is pervasive or partially contained.",
    exampleQuestion: "What still works on days when the main symptom is milder?",
    relatedMechanisms: [
      "impaired-cognitive-state-switching",
      "metacognitive-miscalibration",
      "source-monitoring-error",
      "confirmation-bias-in-self-appraisal",
      "attentional-narrowing-under-stress",
    ],
    safetyNote: "Educational reasoning only — not a clinical testing recommendation.",
  },
  {
    id: "context-dependence",
    name: "Context dependence",
    definition: "Whether symptoms are tied to specific cues or persist regardless of setting.",
    whyItHelps: "Separates stimulus-bound loops from generalized mood or fatigue mechanisms.",
    exampleQuestion: "Does the pattern disappear on vacation or only during term time?",
    relatedMechanisms: [
      "metacognitive-miscalibration",
      "source-monitoring-error",
      "confirmation-bias-in-self-appraisal",
      "attentional-narrowing-under-stress",
      "task-initiation-failure",
    ],
    safetyNote: "Educational reasoning only — not a clinical testing recommendation.",
  },
  {
    id: "baseline-functioning",
    name: "Baseline functioning",
    definition: "Typical academic and social functioning before the current problem period began.",
    whyItHelps: "Clarifies change from prior level versus long-standing trait patterns.",
    exampleQuestion: "How did attendance and mood compare in the previous semester?",
    relatedMechanisms: [
      "source-monitoring-error",
      "confirmation-bias-in-self-appraisal",
      "attentional-narrowing-under-stress",
      "task-initiation-failure",
      "decision-paralysis",
    ],
    safetyNote: "Educational reasoning only — not a clinical testing recommendation.",
  },
  {
    id: "stressor-load",
    name: "Stressor load",
    definition: "Concurrent demands—exams, work hours, grief, relocation—that tax coping capacity.",
    whyItHelps: "Stress reactivity mechanisms weigh recent load differently than trait loops.",
    exampleQuestion: "How many major stressors overlapped in the past eight weeks?",
    relatedMechanisms: [
      "confirmation-bias-in-self-appraisal",
      "attentional-narrowing-under-stress",
      "task-initiation-failure",
      "decision-paralysis",
      "emotion-regulation-difficulty",
    ],
    safetyNote: "Educational reasoning only — not a clinical testing recommendation.",
  },
  {
    id: "interpersonal-feedback-loop",
    name: "Interpersonal feedback loop",
    definition:
      "How others respond to the student's behavior and how that response shapes the next episode.",
    whyItHelps: "Essential for social comparison, burden, and conflict escalation mechanisms.",
    exampleQuestion: "What do friends do when the student withdraws—and how does that feel?",
    relatedMechanisms: [
      "attentional-narrowing-under-stress",
      "task-initiation-failure",
      "decision-paralysis",
      "emotion-regulation-difficulty",
      "distress-intolerance",
    ],
    safetyNote: "Educational reasoning only — not a clinical testing recommendation.",
  },
  {
    id: "attention-switching",
    name: "Attention switching",
    definition:
      "Ability to shift focus between tasks, topics, or sensory channels without perseveration.",
    whyItHelps: "Highlights impaired state switching versus divided-attention overload.",
    exampleQuestion: "Does the student get stuck on one worry thread during mixed tasks?",
    relatedMechanisms: [
      "task-initiation-failure",
      "decision-paralysis",
      "emotion-regulation-difficulty",
      "distress-intolerance",
      "reward-blunting",
    ],
    safetyNote: "Educational reasoning only — not a clinical testing recommendation.",
  },
  {
    id: "behavioral-activation-level",
    name: "Behavioral activation level",
    definition: "Frequency of engagement in valued activities, not only avoidance of feared ones.",
    whyItHelps: "Contrasts behavioral activation failure with threat-driven avoidance.",
    exampleQuestion: "Which valued activities dropped first—pleasurable or obligatory?",
    relatedMechanisms: [
      "decision-paralysis",
      "emotion-regulation-difficulty",
      "distress-intolerance",
      "reward-blunting",
      "anhedonic-disengagement",
    ],
    safetyNote: "Educational reasoning only — not a clinical testing recommendation.",
  },
  {
    id: "sensory-load",
    name: "Sensory load",
    definition:
      "Noise, visual clutter, and tactile stimulation present during symptomatic episodes.",
    whyItHelps: "Supports sensory overload and attention narrowing under crowded conditions.",
    exampleQuestion: "Do symptoms peak in open offices or quiet libraries?",
    relatedMechanisms: [
      "emotion-regulation-difficulty",
      "distress-intolerance",
      "reward-blunting",
      "anhedonic-disengagement",
      "low-positive-affect-maintenance",
    ],
    safetyNote: "Educational reasoning only — not a clinical testing recommendation.",
  },
  {
    id: "substance-caffeine-context",
    name: "Substance/caffeine context",
    definition:
      "Caffeine, medication, and substance use patterns that may amplify arousal or sleep loss.",
    whyItHelps: "Rules in physiological contributors before inferring primary mechanisms.",
    exampleQuestion: "Did symptoms worsen after increasing late-day caffeine or poor sleep?",
    relatedMechanisms: [
      "distress-intolerance",
      "reward-blunting",
      "anhedonic-disengagement",
      "low-positive-affect-maintenance",
      "irritability-escalation",
    ],
    safetyNote: "Educational reasoning only — not a clinical testing recommendation.",
  },
  {
    id: "learning-history",
    name: "Learning history",
    definition:
      "Past experiences of failure, criticism, trauma, or success that shape current predictions.",
    whyItHelps: "Informs trauma generalization and achievement-pressure loops.",
    exampleQuestion: "When did similar feelings last occur, and what happened next?",
    relatedMechanisms: [
      "reward-blunting",
      "anhedonic-disengagement",
      "low-positive-affect-maintenance",
      "irritability-escalation",
      "physiological-arousal-misinterpretation",
    ],
    safetyNote: "Educational reasoning only — not a clinical testing recommendation.",
  },
  {
    id: "competing-explanation-check",
    name: "Competing explanation check",
    definition:
      "A deliberate comparison of two mechanism hypotheses against the same observation set.",
    whyItHelps: "Prevents premature closure on the first plausible story.",
    exampleQuestion:
      "What single fact would make the alternative mechanism more convincing than the leading one?",
    relatedMechanisms: [
      "anhedonic-disengagement",
      "low-positive-affect-maintenance",
      "irritability-escalation",
      "physiological-arousal-misinterpretation",
      "stress-reactivity",
    ],
    safetyNote: "Educational reasoning only — not a clinical testing recommendation.",
  },
];
