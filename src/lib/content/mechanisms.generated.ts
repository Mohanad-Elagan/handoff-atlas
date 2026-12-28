// Auto-generated — run: node scripts/generate-platform-content.mjs
import type { Mechanism } from "../atlas-data";
export const generatedMechanisms: Mechanism[] = [
  {
    id: "avoidance-reinforcement",
    code: "M-001",
    name: "Avoidance reinforcement",
    categories: ["Affective", "Cognitive"],
    definition:
      "Withdrawal from feared cues removes immediate discomfort, which negatively reinforces the escape response and keeps threat beliefs untested. Each successful avoidance episode strengthens the prediction that the situation was genuinely dangerous.",
    studentExplanation:
      "Skipping what you fear feels better right now, but that relief teaches your brain the only safe option was to stay away.",
    symptoms: [
      "Declining participation in classes where anxiety first appeared",
      "Relief spikes immediately after canceling or leaving a feared activity",
      "Growing list of places or tasks labeled as off-limits",
      "Surprise when peers handle the same situation without distress",
    ],
    assessments: [
      "Behavioral avoidance questionnaire",
      "Functional impairment mapping",
      "Trigger and context log",
      "Approach-avoidance conflict interview",
    ],
    computational:
      "Model as negative reinforcement on an escape action with rising threat-prior weight whenever avoidance succeeds and no counter-evidence arrives.",
    evidence: "Literature-supported",
    openQuestions: 3,
    clinicalRelevance:
      "Central to understanding why anxiety and mood problems persist despite short-term symptom relief from withdrawal.",
    neuropsychRelevance:
      "Amygdala-driven threat learning pairs with reduced prefrontal engagement during approach decisions.",
    exampleCase: "C-001 — Avoidance and academic decline",
    linkedCaseId: "case-001",
    commonConfusion:
      "Differs from behavioral activation failure because avoidance is driven by threat reduction, not by depleted reward anticipation for valued activities.",
    evidenceNotes:
      "Operant avoidance accounts are well established in anxiety learning research used in undergraduate abnormal psychology courses.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-001 (Avoidance and academic decline), this mechanism helps explain why the fictional student morgan, a second-year psychology major, stopped attending discussion sections after stumbling during a presentation.",
    falsificationQuestion:
      "What pattern in a fictional case would make behavioral activation failure a stronger explanation than avoidance reinforcement?",
  },
  {
    id: "safety-behavior-maintenance",
    code: "M-002",
    name: "Safety behavior maintenance",
    categories: ["Affective", "Cognitive"],
    definition:
      "Compensatory rituals or subtle precautions prevent disconfirmation of catastrophic predictions while appearing to manage risk. Because feared outcomes never occur during safety use, the person credits the safety behavior rather than learning the situation was tolerable.",
    studentExplanation:
      "Little tricks that seem to keep you safe also stop you from finding out you would have been okay without them.",
    symptoms: [
      "Carrying objects 'just in case' before ordinary outings",
      "Mentally rehearsing escape routes during low-risk events",
      "Attributing good outcomes to a private precaution rather than base rates",
      "Anxiety returning quickly when a safety aid is unavailable",
    ],
    assessments: [
      "Safety behavior checklist",
      "Belief disconfirmation interview",
      "Behavioral experiment planning",
      "Reassurance-seeking frequency log",
    ],
    computational:
      "Treat safety behaviors as hidden variables that block observation of true outcome probabilities, freezing posterior threat estimates high.",
    evidence: "Literature-supported",
    openQuestions: 4,
    clinicalRelevance:
      "Explains why exposure gains stall when clients retain subtle protective habits during feared tasks.",
    neuropsychRelevance:
      "Engages habitual control circuits that automate precaution without updating explicit threat models.",
    exampleCase: "C-010 — Compulsive checking before leaving",
    linkedCaseId: "case-010",
    commonConfusion:
      "Differs from compulsive checking loop because safety behaviors aim to prevent harm rather than neutralize an intrusive thought after it occurs.",
    evidenceNotes:
      "Safety behavior analysis is a standard teaching topic in cognitive-behavioral formulation modules.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-010 (Compulsive checking before leaving), this mechanism helps explain why the fictional student before leaving the apartment, Quinn walks the circuit—stove, locks, windows—photographing the dials each time.",
    falsificationQuestion:
      "What pattern in a fictional case would make compulsive checking loop a stronger explanation than safety behavior maintenance?",
  },
  {
    id: "reassurance-seeking-loop",
    code: "M-003",
    name: "Reassurance-seeking loop",
    categories: ["Affective", "Social"],
    definition:
      "Repeated requests for confirmation temporarily lower doubt, but the relief fades before new uncertainty accumulates, prompting another reassurance bid. Partners and clinicians eventually respond less fully, which the person interprets as evidence that the worry must be serious.",
    studentExplanation:
      "Asking someone 'Are you sure?' calms you for a minute, then the question comes back even stronger.",
    symptoms: [
      "Multiple confirmation texts about the same decision within one day",
      "Distress when a trusted person gives brief rather than detailed reassurance",
      "Replaying answers to find hidden warnings",
      "Friends describing exhaustion from repeated reassurance requests",
    ],
    assessments: [
      "Reassurance-seeking frequency log",
      "Intolerance of uncertainty probe",
      "Interpersonal feedback interview",
      "Worry duration tracking",
    ],
    computational:
      "Implement a decaying relief node after each reassurance token, with rising uncertainty input that retriggers the request action before confidence restores.",
    evidence: "Measurement-linked",
    openQuestions: 5,
    clinicalRelevance:
      "Common in health anxiety and OCD presentations where interpersonal rituals maintain doubt cycles.",
    neuropsychRelevance:
      "Heightened error-monitoring signals may drive repeated checking for external validation.",
    exampleCase: "C-011 — Reassurance-seeking with roommates",
    linkedCaseId: "case-011",
    commonConfusion:
      "Differs from compulsive checking loop because reassurance targets social confirmation, not direct verification of an object or memory.",
    evidenceNotes:
      "Reassurance-seeking frequency is routinely measured in worry and OCD research paradigms taught to undergraduates.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-011 (Reassurance-seeking with roommates), this mechanism helps explain why the fictional student when a roommate travels for the weekend, Morgan texts repeatedly asking whether they seemed upset in a brief exchange.",
    falsificationQuestion:
      "What pattern in a fictional case would make compulsive checking loop a stronger explanation than reassurance-seeking loop?",
  },
  {
    id: "compulsive-checking-loop",
    code: "M-004",
    name: "Compulsive checking loop",
    categories: ["Cognitive", "Affective"],
    definition:
      "Checking rituals produce momentary certainty that a harm-related doubt is resolved, yet memory for the check feels unreliable almost immediately. The person rechecks to restore felt certainty, which prevents learning that one verification was sufficient.",
    studentExplanation:
      "Checking the stove feels good for a second, then your brain whispers 'But did you really look?' and you go back again.",
    symptoms: [
      "Returning to verify the same item multiple times before leaving",
      "Photographing locks or appliances as a memory aid",
      "Time lost to verification exceeding the original task duration",
      "Distress when prevented from completing a check sequence",
    ],
    assessments: [
      "Checking frequency diary",
      "Memory confidence ratings",
      "Yale-Brown obsessive compulsive scale items",
      "Functional time-use mapping",
    ],
    computational:
      "Pair a certainty state variable that drops sharply after each check with a recheck action gated by low confidence thresholds.",
    evidence: "Measurement-linked",
    openQuestions: 3,
    clinicalRelevance:
      "Core maintaining process in OCD formulations involving responsibility for harm prevention.",
    neuropsychRelevance:
      "Source-monitoring and episodic memory uncertainty contribute to rapid confidence decay after checking.",
    exampleCase: "C-010 — Compulsive checking before leaving",
    linkedCaseId: "case-010",
    commonConfusion:
      "Differs from reassurance-seeking loop because checking targets physical verification, not another person's opinion.",
    evidenceNotes:
      "Checking subscales on standard OCD inventories link directly to this mechanism in clinical psychology textbooks.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-010 (Compulsive checking before leaving), this mechanism helps explain why the fictional student before leaving the apartment, Quinn walks the circuit—stove, locks, windows—photographing the dials each time.",
    falsificationQuestion:
      "What pattern in a fictional case would make reassurance-seeking loop a stronger explanation than compulsive checking loop?",
  },
  {
    id: "threat-monitoring",
    code: "M-005",
    name: "Threat monitoring",
    categories: ["Cognitive", "Neuropsychological"],
    definition:
      "Attention stays locked on early signs of danger, scanning for cues that would justify preemptive action. Neutral or benign signals are processed briefly while ambiguous data receive prolonged analysis, biasing memory toward threat-consistent interpretations.",
    studentExplanation:
      "Your mind acts like a smoke detector that goes off for toast as often as for fire, so everything feels risky.",
    symptoms: [
      "Noticing exits and exits-only seating in new rooms",
      "Replaying ambiguous facial expressions for hidden hostility",
      "Difficulty redirecting attention during low-stakes conversations",
      "Surprise at others' reports of feeling safe in the same setting",
    ],
    assessments: [
      "Dot-probe attention bias task",
      "Threat interpretation questionnaire",
      "Experience sampling of attention focus",
      "Hypervigilance self-report scale",
    ],
    computational:
      "Use a salience map with elevated gain on threat features and sustained monitoring state that resists disengagement without explicit safety signals.",
    evidence: "Literature-supported",
    openQuestions: 4,
    clinicalRelevance:
      "Bridges anxiety disorder models where sustained threat appraisal maintains physiological arousal.",
    neuropsychRelevance:
      "Enhanced amygdala reactivity and altered orienting networks support biased threat detection.",
    exampleCase: "C-002 — Persistent worry before exams",
    linkedCaseId: "case-002",
    commonConfusion:
      "Differs from attentional threat bias because monitoring is an active scanning process, not merely faster orienting to threat stimuli on lab tasks.",
    evidenceNotes:
      "Threat monitoring constructs appear across cognitive models of anxiety taught in introductory psychopathology courses.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-002 (Persistent worry before exams), this mechanism helps explain why the fictional student jordan reviews lecture notes nightly yet cannot stop rehearsing what might go wrong on the midterm.",
    falsificationQuestion:
      "What pattern in a fictional case would make attentional threat bias a stronger explanation than threat monitoring?",
  },
  {
    id: "intolerance-of-uncertainty",
    code: "M-006",
    name: "Intolerance of uncertainty",
    categories: ["Cognitive", "Affective"],
    definition:
      "Ambiguous situations are appraised as unacceptable because the person cannot tolerate not knowing the outcome in advance. Uncertainty itself becomes a stressor that triggers worry, planning, or avoidance aimed at restoring a felt sense of predictability.",
    studentExplanation:
      "Not knowing what will happen feels unbearable, so you plan, worry, or avoid until something feels certain.",
    symptoms: [
      "Excessive list-making before routine appointments",
      "Inability to start tasks until every contingency is mapped",
      "Physical tension when answers are delayed",
      "Preference for over-preparation over flexible improvisation",
    ],
    assessments: [
      "Intolerance of Uncertainty Scale",
      "Uncertainty appraisal interview",
      "Worry about uncertain events log",
      "Decision delay tracking",
    ],
    computational:
      "Set an uncertainty tolerance parameter below which any ambiguous input triggers a worry or control action with escalating cost.",
    evidence: "Measurement-linked",
    openQuestions: 5,
    clinicalRelevance:
      "Transdiagnostic factor linking generalized anxiety, OCD, and health anxiety in contemporary formulation models.",
    neuropsychRelevance:
      "Associated with heightened activation in regions supporting conflict monitoring during ambiguous trials.",
    exampleCase: "C-002 — Persistent worry before exams",
    linkedCaseId: "case-002",
    commonConfusion:
      "Differs from decision paralysis because the core problem is distress about unknowns, not inability to weigh options among known alternatives.",
    evidenceNotes:
      "The Intolerance of Uncertainty Scale is widely used in research summaries included in abnormal psychology curricula.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-002 (Persistent worry before exams), this mechanism helps explain why the fictional student jordan reviews lecture notes nightly yet cannot stop rehearsing what might go wrong on the midterm.",
    falsificationQuestion:
      "What pattern in a fictional case would make decision paralysis a stronger explanation than intolerance of uncertainty?",
  },
  {
    id: "shame-amplification",
    code: "M-007",
    name: "Shame amplification",
    categories: ["Affective", "Social"],
    definition:
      "A perceived flaw or failure triggers global self-devaluation that expands beyond the specific event. Shame-focused rumination keeps the defective self-image active, motivating concealment that blocks corrective social feedback.",
    studentExplanation:
      "One mistake starts to feel like proof you are a bad person, and hiding makes it harder for anyone to challenge that story.",
    symptoms: [
      "Avoiding eye contact after minor social errors",
      "Believing others would reject the 'real' self if exposed",
      "Physical sensations of heat or sinking in the chest during recall",
      "Declining opportunities that might reveal imperfection",
    ],
    assessments: [
      "Experience of Shame Scale",
      "Internalized shame interview",
      "Social concealment behavior log",
      "Self-criticism thought record",
    ],
    computational:
      "Feed specific failure events into a global self-worth node with positive feedback from concealment that prevents disconfirming social input.",
    evidence: "Literature-supported",
    openQuestions: 3,
    clinicalRelevance:
      "Relevant to depression, social anxiety, and trauma presentations where self-conscious affect dominates.",
    neuropsychRelevance:
      "Medial prefrontal and insular engagement during self-referential processing amplifies shame salience.",
    exampleCase: "C-004 — Reluctance to present in meetings",
    linkedCaseId: "case-004",
    commonConfusion:
      "Differs from social-evaluative threat because shame centers on defective self-worth, not fear of performance judgment by others.",
    evidenceNotes:
      "Shame versus guilt distinctions are standard content in affective science chapters used in clinical psychology training.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-004 (Reluctance to present in meetings), this mechanism helps explain why the fictional student priya was asked to lead a lab meeting and agreed, then spent three nights drafting slides they never finished.",
    falsificationQuestion:
      "What pattern in a fictional case would make social-evaluative threat a stronger explanation than shame amplification?",
  },
  {
    id: "rejection-sensitivity",
    code: "M-008",
    name: "Rejection sensitivity",
    categories: ["Social", "Affective"],
    definition:
      "Neutral or ambiguous social cues are read as signs of impending rejection, triggering preemptive withdrawal or defensive hostility. The person monitors micro-signals of disinterest intensely, confirming the expectation through selective recall of slighting moments.",
    studentExplanation:
      "A slow text reply feels like proof people will leave you, so you pull away before they can.",
    symptoms: [
      "Over-analyzing tone shifts in group messages",
      "Preemptive cancellation when warmth feels inconsistent",
      "Sharp reactions to perceived slights followed by regret",
      "Heightened pain on days with ambiguous social contact",
    ],
    assessments: [
      "Rejection Sensitivity Questionnaire",
      "Social cue interpretation task",
      "Ambiguous scenario role-play",
      "Interpersonal trigger diary",
    ],
    computational:
      "Apply a low threshold for labeling social input as rejection with downstream withdrawal actions that reduce disconfirming contact.",
    evidence: "Measurement-linked",
    openQuestions: 4,
    clinicalRelevance:
      "Helps explain interpersonal volatility in mood disorders and personality-related formulation teaching cases.",
    neuropsychRelevance:
      "Social pain networks show heightened response to exclusion cues in rejection-sensitive individuals.",
    exampleCase: "C-014 — Rejection sensitivity in group chat",
    linkedCaseId: "case-014",
    commonConfusion:
      "Differs from fear of negative evaluation because rejection sensitivity emphasizes relational abandonment, not performance scrutiny.",
    evidenceNotes:
      "Rejection sensitivity measures are commonly referenced in social and developmental psychology teaching materials.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-014 (Rejection sensitivity in group chat), this mechanism helps explain why the fictional student a short delay in a group-chat reply leads Jordan to conclude friends are excluding them.",
    falsificationQuestion:
      "What pattern in a fictional case would make fear of negative evaluation a stronger explanation than rejection sensitivity?",
  },
  {
    id: "social-evaluative-threat",
    code: "M-009",
    name: "Social-evaluative threat",
    categories: ["Social", "Affective"],
    definition:
      "Situations where others might judge competence or appearance are appraised as high-stakes tests of personal worth. Anticipatory anxiety narrows behavior to impression management, which can impair performance and confirm fears of negative evaluation.",
    studentExplanation:
      "When others might be watching, it feels like an exam on your whole self, not just the task.",
    symptoms: [
      "Voice shaking during presentations despite preparation",
      "Avoiding speaking unless certainty of a correct answer",
      "Post-event replay of every visible mistake",
      "Physical flushing or tremor in seminar settings",
    ],
    assessments: [
      "Social-evaluative context mapping",
      "Public speaking anxiety scale",
      "Performance anticipation interview",
      "Post-event processing checklist",
    ],
    computational:
      "Gate performance output by an evaluative threat signal that increases self-focus and reduces available cognitive resources for the task.",
    evidence: "Literature-supported",
    openQuestions: 5,
    clinicalRelevance:
      "Foundation for social anxiety formulations and performance anxiety in academic settings.",
    neuropsychRelevance:
      "Social pain and self-referential networks activate under perceived scrutiny, disrupting speech and working memory.",
    exampleCase: "C-001 — Avoidance and academic decline",
    linkedCaseId: "case-001",
    commonConfusion:
      "Differs from fear of negative evaluation because social-evaluative threat emphasizes the situational appraisal of being judged, not the trait-like dread of criticism.",
    evidenceNotes:
      "Social anxiety cognitive models prominently feature evaluative threat appraisals in undergraduate clinical textbooks.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-001 (Avoidance and academic decline), this mechanism helps explain why the fictional student morgan, a second-year psychology major, stopped attending discussion sections after stumbling during a presentation.",
    falsificationQuestion:
      "What pattern in a fictional case would make fear of negative evaluation a stronger explanation than social-evaluative threat?",
  },
  {
    id: "trauma-memory-generalization",
    code: "M-010",
    name: "Trauma-memory generalization",
    categories: ["Cognitive", "Neuropsychological"],
    definition:
      "Details from a traumatic episode become linked to a broad class of cues that share sensory, contextual, or emotional features with the original event. Reminders outside the original danger context trigger re-experiencing as if threat were present again.",
    studentExplanation:
      "After something scary, smells, sounds, or places that resemble that moment can make your body react like it is happening again.",
    symptoms: [
      "Sudden flash imagery when passing locations resembling the trauma site",
      "Startle to tones or smells associated with the index event",
      "Difficulty stating which cues are actually safe now",
      "Avoidance spreading to entire categories of settings",
    ],
    assessments: [
      "Trauma cue hierarchy interview",
      "Context generalization mapping",
      "Re-experiencing frequency log",
      "Safety learning probe",
    ],
    computational:
      "Train a stimulus generalization gradient from the trauma cue embedding to neighboring contexts with activation thresholds that trigger memory reinstatement.",
    evidence: "Literature-supported",
    openQuestions: 3,
    clinicalRelevance:
      "Key mechanism in PTSD formulations explaining why avoidance broadens over time.",
    neuropsychRelevance:
      "Hippocampal-context binding deficits allow fear responses to migrate to generalized cue classes.",
    exampleCase: "C-009 — Trauma-related hypervigilance",
    linkedCaseId: "case-009",
    commonConfusion:
      "Differs from overgeneral autobiographical memory because trauma generalization involves cue-triggered re-experiencing, not vague recall of past life periods.",
    evidenceNotes:
      "Fear generalization after trauma is a core topic in learning-based PTSD models taught in psychopathology courses.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-009 (Trauma-related hypervigilance), this mechanism helps explain why the fictional student after a loud incident in a parking garage last year, Taylor scans doorways and sits facing exits in every classroom.",
    falsificationQuestion:
      "What pattern in a fictional case would make overgeneral autobiographical memory a stronger explanation than trauma-memory generalization?",
  },
  {
    id: "hypervigilance",
    code: "M-011",
    name: "Hypervigilance",
    categories: ["Neuropsychological", "Affective"],
    definition:
      "The nervous system maintains elevated readiness for sudden danger, keeping sensory channels open and startle responses primed. Rest feels unsafe because lowering guard is appraised as leaving oneself exposed to unpredictable harm.",
    studentExplanation:
      "Your body stays on high alert even in quiet rooms, like it is waiting for something to jump out.",
    symptoms: [
      "Exaggerated startle to unexpected sounds",
      "Difficulty falling asleep because noises feel significant",
      "Scanning crowds for exits and potential aggressors",
      "Muscle tension that persists after leaving stressful settings",
    ],
    assessments: [
      "Hypervigilance checklist",
      "Startle response observation",
      "Sleep fragmentation diary",
      "Autonomic arousal tracking",
    ],
    computational:
      "Maintain a baseline arousal state above resting threshold with low habituation to unexpected stimuli and slow decay after safe periods.",
    evidence: "Literature-supported",
    openQuestions: 4,
    clinicalRelevance:
      "Common in PTSD, chronic stress, and anxiety formulations where sustained arousal impairs recovery.",
    neuropsychRelevance:
      "Locus coeruleus-norepinephrine signaling and amygdala hyperactivity sustain tonic vigilance.",
    exampleCase: "C-009 — Trauma-related hypervigilance",
    linkedCaseId: "case-009",
    commonConfusion:
      "Differs from threat monitoring because hypervigilance is a sustained physiological readiness state, not a cognitive scanning strategy alone.",
    evidenceNotes:
      "Hypervigilance items appear on trauma symptom inventories widely used in clinical psychology education.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-009 (Trauma-related hypervigilance), this mechanism helps explain why the fictional student after a loud incident in a parking garage last year, Taylor scans doorways and sits facing exits in every classroom.",
    falsificationQuestion:
      "What pattern in a fictional case would make threat monitoring a stronger explanation than hypervigilance?",
  },
  {
    id: "intrusive-thought-salience",
    code: "M-012",
    name: "Intrusive thought salience",
    categories: ["Cognitive", "Affective"],
    definition:
      "Unwanted thoughts capture attention disproportionately because efforts to suppress them ironically increase their recurrence. The person interprets thought frequency as meaning something important about character or impending action.",
    studentExplanation:
      "The more you try not to think something, the louder it gets, and then you worry what it says about you.",
    symptoms: [
      "Distress over harmless mental images during study",
      "Believing frequent thoughts reveal hidden intent",
      "Mental rituals to neutralize or cancel thoughts",
      "Avoidance of triggers that might produce similar thoughts",
    ],
    assessments: [
      "Intrusive thought frequency log",
      "Thought-action fusion questionnaire",
      "Suppression attempt diary",
      "Obsessive belief interview",
    ],
    computational:
      "Model thought suppression as increasing activation on the suppressed content node via ironic process dynamics.",
    evidence: "Literature-supported",
    openQuestions: 5,
    clinicalRelevance:
      "Central to OCD and anxiety models distinguishing ego-dystonic intrusions from delusional conviction.",
    neuropsychRelevance:
      "Prefrontal control efforts paired with heightened salience tagging in anterior cingulate regions.",
    exampleCase: "C-018 — Intrusive thoughts during study",
    linkedCaseId: "case-018",
    commonConfusion:
      "Differs from rumination loop because intrusions are unwanted and resisted, not deliberately rehearsed problem analyses.",
    evidenceNotes:
      "Thought suppression paradox findings are standard teaching examples in cognitive clinical psychology.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-018 (Intrusive thoughts during study), this mechanism helps explain why the fictional student during quiet study, Taylor is interrupted by unwanted violent images and spends hours reviewing whether having the thought means anything about character.",
    falsificationQuestion:
      "What pattern in a fictional case would make rumination loop a stronger explanation than intrusive thought salience?",
  },
  {
    id: "rumination-loop",
    code: "M-013",
    name: "Rumination loop",
    categories: ["Cognitive", "Affective"],
    definition:
      "Repetitive passive focus on distress and its causes prolongs negative mood without generating actionable solutions. Each replay deepens hopelessness and keeps autonomic arousal elevated, making disengagement from the thought stream harder.",
    studentExplanation:
      "Going over what went wrong again and again keeps you stuck in the bad feeling instead of fixing anything.",
    symptoms: [
      "Hour-long mental replays after interpersonal conflicts",
      "Difficulty answering 'What would help right now?' during rumination",
      "Mood worsening across a rumination episode",
      "Reduced problem-solving steps despite extensive thinking",
    ],
    assessments: [
      "Ruminative Response Scale",
      "Experience sampling of thought content",
      "Mood time course during rumination",
      "Problem-solving step count",
    ],
    computational:
      "Create a self-sustaining loop where negative affect increases rumination probability and rumination further elevates negative affect with no exit to action nodes.",
    evidence: "Measurement-linked",
    openQuestions: 3,
    clinicalRelevance:
      "Maintaining factor in depression and generalized anxiety taught in response-style models.",
    neuropsychRelevance:
      "Default mode network persistence and reduced cognitive control recruitment sustain repetitive thought.",
    exampleCase: "C-002 — Persistent worry before exams",
    linkedCaseId: "case-002",
    commonConfusion:
      "Differs from worry perseveration in intolerance of uncertainty because rumination focuses on past distress and self-blame, not future unknowns.",
    evidenceNotes:
      "The Ruminative Response Scale anchors this construct in depression research covered in abnormal psychology syllabi.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-002 (Persistent worry before exams), this mechanism helps explain why the fictional student jordan reviews lecture notes nightly yet cannot stop rehearsing what might go wrong on the midterm.",
    falsificationQuestion:
      "What pattern in a fictional case would make worry perseveration in intolerance of uncertainty a stronger explanation than rumination loop?",
  },
  {
    id: "working-memory-overload",
    code: "M-014",
    name: "Working-memory overload",
    categories: ["Cognitive", "Neuropsychological"],
    definition:
      "Concurrent demands exceed the capacity of the phonological and visuospatial buffers, causing information loss, errors, and subjective overwhelm. Under load, the person drops secondary tasks or abandons the primary goal entirely.",
    studentExplanation:
      "When too many things need to stay in your head at once, details slip out and everything feels impossible to finish.",
    symptoms: [
      "Forgetting instructions mid-task despite effort to remember",
      "Abandoning multi-step assignments after losing place",
      "Needing to reread paragraphs because earlier sentences faded",
      "Errors multiplying when distractions increase",
    ],
    assessments: [
      "N-back task performance",
      "Dual-task cost measurement",
      "Cognitive load self-report",
      "Task abandonment log during complex work",
    ],
    computational:
      "Simulate a limited-capacity buffer where incoming items displace older entries probabilistically as load exceeds a threshold parameter.",
    evidence: "Computationally modeled",
    openQuestions: 4,
    clinicalRelevance:
      "Explains functional struggles in ADHD, anxiety under load, and fatigue-related cognitive complaints in case formulations.",
    neuropsychRelevance:
      "Dorsolateral prefrontal cortex supports maintenance and updating; overload degrades performance on standard neuropsych measures.",
    exampleCase: "C-005 — Executive dysfunction in coursework",
    linkedCaseId: "case-005",
    commonConfusion:
      "Differs from cognitive fatigue because overload reflects capacity limits during active demand, not depleted stamina after sustained effort.",
    evidenceNotes:
      "Baddeley working memory framework provides the standard educational basis for this mechanism.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-005 (Executive dysfunction in coursework), this mechanism helps explain why the fictional student sam opens the coursework portal, stares at the first assignment, and switches to streaming video instead.",
    falsificationQuestion:
      "What pattern in a fictional case would make cognitive fatigue a stronger explanation than working-memory overload?",
  },
  {
    id: "cognitive-control-failure",
    code: "M-015",
    name: "Cognitive control failure",
    categories: ["Cognitive", "Neuropsychological"],
    definition:
      "Goal-directed regulation breaks down when prepotent habits, impulses, or distractions win over intended behavior. The person recognizes the better choice yet executes the automatic response, followed by frustration at the gap between intention and action.",
    studentExplanation:
      "You know what you meant to do, but the easier habit wins before you can stop it.",
    symptoms: [
      "Blurting answers before considering consequences",
      "Opening distracting apps despite a study plan",
      "Difficulty stopping a verbal argument once started",
      "Regret immediately after impulsive actions",
    ],
    assessments: [
      "Go/No-Go task",
      "Stop-signal reaction time",
      "Behavioral inhibition observation",
      "Goal-intention gap diary",
    ],
    computational:
      "Pit a top-down control signal against a stronger habitual action channel; control failure occurs when inhibition latency exceeds habit trigger speed.",
    evidence: "Measurement-linked",
    openQuestions: 5,
    clinicalRelevance:
      "Relevant to ADHD, substance use, and emotion-driven behavior in clinical teaching formulations.",
    neuropsychRelevance:
      "Right inferior frontal gyrus and anterior cingulate implement inhibitory control measured by standard executive tasks.",
    exampleCase: "C-018 — Intrusive thoughts during study",
    linkedCaseId: "case-018",
    commonConfusion:
      "Differs from executive fatigue because control failure can occur on single trials when resources are intact but inhibition is too slow.",
    evidenceNotes:
      "Inhibitory control tasks are foundational laboratory measures in cognitive neuropsychology courses.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-018 (Intrusive thoughts during study), this mechanism helps explain why the fictional student during quiet study, Taylor is interrupted by unwanted violent images and spends hours reviewing whether having the thought means anything about character.",
    falsificationQuestion:
      "What pattern in a fictional case would make executive fatigue a stronger explanation than cognitive control failure?",
  },
  {
    id: "attentional-threat-bias",
    code: "M-016",
    name: "Attentional threat bias",
    categories: ["Cognitive", "Neuropsychological"],
    definition:
      "Threat-related stimuli capture attention faster and hold it longer than neutral or positive cues in controlled paradigms. This bias shapes what enters awareness first, skewing subsequent interpretation and memory toward danger.",
    studentExplanation:
      "Angry faces or scary words jump out at you before you even decide to look for them.",
    symptoms: [
      "First noticing worst-case headlines in a news feed",
      "Difficulty disengaging from critical facial expressions",
      "Reporting more negative events than peers in the same day",
      "Surprise photos containing unnoticed neutral content",
    ],
    assessments: [
      "Dot-probe task",
      "Emotional Stroop test",
      "Eye-tracking disengagement measure",
      "Threat bias questionnaire",
    ],
    computational:
      "Increase bottom-up salience weights on threat features in an attention competition model with slower disengagement decay rates.",
    evidence: "Measurement-linked",
    openQuestions: 3,
    clinicalRelevance:
      "Experimental marker discussed in anxiety research linking automatic processing to maintained fear.",
    neuropsychRelevance:
      "Amygdala-modulated orienting networks produce measurable bias on lab attention tasks.",
    exampleCase: "Browse the fictional case library in the Formulation Arena.",
    commonConfusion:
      "Differs from hypervigilance because threat bias is a measurable attentional preference, not a subjective state of constant bodily readiness.",
    evidenceNotes:
      "Dot-probe and Stroop paradigms are standard demonstrations in cognitive psychology laboratory curricula.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In fictional student cases, angry faces or scary words jump out at you before you even decide to look for them.",
    falsificationQuestion:
      "What pattern in a fictional case would make hypervigilance a stronger explanation than attentional threat bias?",
  },
  {
    id: "cognitive-rigidity",
    code: "M-017",
    name: "Cognitive rigidity",
    categories: ["Cognitive"],
    definition:
      "Thinking adheres to a single framework or rule even when feedback suggests it no longer fits. Set-shifting costs are high, so the person repeats failed strategies rather than experimenting with alternatives.",
    studentExplanation:
      "When one way of solving a problem stops working, you keep using it because switching feels harder than persisting.",
    symptoms: [
      "Insisting on an original plan after clear obstacles emerge",
      "Distress when routines are changed without warning",
      "Difficulty brainstorming more than one solution",
      "Perseveration on details that no longer matter",
    ],
    assessments: [
      "Wisconsin Card Sorting Test",
      "Cognitive flexibility interview",
      "Alternate uses task",
      "Perseverative error count on set-shift trials",
    ],
    computational:
      "Penalize strategy-switch actions with high transition cost while reward accumulates for repeating the dominant rule regardless of context change.",
    evidence: "Measurement-linked",
    openQuestions: 4,
    clinicalRelevance:
      "Appears in OCD, autism spectrum teaching discussions, and rigid coping under stress.",
    neuropsychRelevance:
      "Prefrontal set-shifting networks show reduced flexibility on WCST and related executive measures.",
    exampleCase: "C-013 — Cognitive rigidity under deadline stress",
    linkedCaseId: "case-013",
    commonConfusion:
      "Differs from decision paralysis because rigidity involves sticking with one path, not freezing among many options.",
    evidenceNotes:
      "Set-shifting deficits are routinely taught using card-sorting and fluency tasks in neuropsychology labs.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-013 (Cognitive rigidity under deadline stress), this mechanism helps explain why the fictional student with a thesis deadline approaching, Avery cannot choose between two outline structures and rewrites the introduction nightly.",
    falsificationQuestion:
      "What pattern in a fictional case would make decision paralysis a stronger explanation than cognitive rigidity?",
  },
  {
    id: "negative-interpretation-bias",
    code: "M-018",
    name: "Negative interpretation bias",
    categories: ["Cognitive", "Affective"],
    definition:
      "Ambiguous events are consistently read as evidence of failure, rejection, or impending harm. Confirming instances are remembered vividly while disconfirming data are discounted as exceptions.",
    studentExplanation:
      "When something could mean good or bad news, your mind usually picks the bad meaning first.",
    symptoms: [
      "Assuming a late reply signals anger",
      "Reading neutral feedback as harsh criticism",
      "Expecting worst outcomes despite mixed evidence",
      "Surprise when benign explanations prove correct",
    ],
    assessments: [
      "Ambiguous scenarios test",
      "Interpretation bias questionnaire",
      "Recognition memory for valenced interpretations",
      "Appraisal coding in diary entries",
    ],
    computational:
      "Apply a valence prior skewed negative to ambiguous input nodes, with asymmetric learning rates favoring threat-consistent updates.",
    evidence: "Literature-supported",
    openQuestions: 5,
    clinicalRelevance:
      "Core cognitive distortion in depression and anxiety cognitive models used in CBT training.",
    neuropsychRelevance:
      "Medial prefrontal and amygdala interactions bias encoding toward negative meaning.",
    exampleCase: "C-023 — Overgeneral memory after breakup",
    linkedCaseId: "case-023",
    commonConfusion:
      "Differs from confirmation bias in self-appraisal because interpretation bias targets situational meaning, not selective evidence about self-traits.",
    evidenceNotes:
      "Ambiguous scenario paradigms are textbook methods for demonstrating interpretation bias in mood research.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-023 (Overgeneral memory after breakup), this mechanism helps explain why the fictional student following a breakup, Sam describes every romantic memory as proof that relationships always end painfully.",
    falsificationQuestion:
      "What pattern in a fictional case would make confirmation bias in self-appraisal a stronger explanation than negative interpretation bias?",
  },
  {
    id: "overgeneral-autobiographical-memory",
    code: "M-019",
    name: "Overgeneral autobiographical memory",
    categories: ["Cognitive"],
    definition:
      "Recall of personal past events collapses into vague summaries rather than specific episodic detail, especially for emotional periods. Categoric memory ('I always fail') replaces instance-based recall that could offer counter-examples.",
    studentExplanation:
      "When asked for a specific memory, you can only remember general themes like 'school was hard' instead of one clear day.",
    symptoms: [
      "Answering memory prompts with lifetime summaries",
      "Difficulty retrieving a single positive day from a good month",
      "Using 'always' and 'never' when describing past events",
      "Reduced sensory detail in personal recall",
    ],
    assessments: [
      "Autobiographical Memory Test",
      "Memory specificity coding",
      "Categoric versus specific recall ratio",
      "Mood-congruent memory probe",
    ],
    computational:
      "Route retrieval queries to summary nodes by default, with higher activation cost required to access episodic detail nodes.",
    evidence: "Measurement-linked",
    openQuestions: 3,
    clinicalRelevance:
      "Linked to depression maintenance in autobiographical memory research taught in affective psychology.",
    neuropsychRelevance:
      "Hippocampal and medial prefrontal retrieval networks show reduced specificity under dysphoric mood.",
    exampleCase: "C-023 — Overgeneral memory after breakup",
    linkedCaseId: "case-023",
    commonConfusion:
      "Differs from trauma-memory generalization because overgeneral memory is vague recall, not cue-triggered re-experiencing of trauma content.",
    evidenceNotes:
      "The Autobiographical Memory Test is the standard educational instrument for this memory pattern.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-023 (Overgeneral memory after breakup), this mechanism helps explain why the fictional student following a breakup, Sam describes every romantic memory as proof that relationships always end painfully.",
    falsificationQuestion:
      "What pattern in a fictional case would make trauma-memory generalization a stronger explanation than overgeneral autobiographical memory?",
  },
  {
    id: "impaired-cognitive-state-switching",
    code: "M-020",
    name: "Impaired cognitive-state switching",
    categories: ["Cognitive", "Computational"],
    definition:
      "Transitions between task sets, social roles, or mental modes carry excessive friction, leaving prior context active and interfering with the new demand. The person needs long warm-up periods or external cues to fully engage a different mode of thinking.",
    studentExplanation:
      "Switching from relaxing to studying or from one subject to another takes so long that you lose big chunks of time.",
    symptoms: [
      "Still mentally in a meeting after it ends",
      "Difficulty starting homework immediately after gaming",
      "Needing rituals to 'shift gears' between activities",
      "Carrying emotional tone from one context into the next",
    ],
    assessments: [
      "Task-switch cost paradigm",
      "Set-shifting latency measure",
      "Transition difficulty diary",
      "Role-switch interview in daily schedule",
    ],
    computational:
      "Impose a switch penalty and residual activation from the previous task set that degrades performance until decay completes.",
    evidence: "Literature-supported",
    openQuestions: 4,
    clinicalRelevance:
      "Useful for explaining executive complaints in ADHD and post-stress transition difficulties in formulations.",
    neuropsychRelevance:
      "Frontoparietal control networks implement task-set reconfiguration measured by switch-cost paradigms.",
    exampleCase: "Browse the fictional case library in the Formulation Arena.",
    commonConfusion:
      "Differs from cognitive rigidity because switching impairment is about transition cost, not refusal to abandon one dominant strategy.",
    evidenceNotes:
      "Task-switching paradigms are standard cognitive psychology demonstrations of set-shifting costs.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In fictional student cases, switching from relaxing to studying or from one subject to another takes so long that you lose big chunks of time.",
    falsificationQuestion:
      "What pattern in a fictional case would make cognitive rigidity a stronger explanation than impaired cognitive-state switching?",
  },
  {
    id: "metacognitive-miscalibration",
    code: "M-021",
    name: "Metacognitive miscalibration",
    categories: ["Cognitive"],
    definition:
      "Confidence in one's knowledge, memory, or performance poorly matches actual accuracy, leading to under-preparation or excessive doubt. Misjudgments persist because calibration feedback is ignored or unavailable during learning.",
    studentExplanation:
      "You feel sure you know the material until the test proves otherwise, or you study forever because you never trust that you are ready.",
    symptoms: [
      "Surprise at exam scores diverging from predicted performance",
      "Overconfidence on items later answered incorrectly",
      "Repeated restudy despite objective mastery on quizzes",
      "Dismissing corrective feedback as unrepresentative",
    ],
    assessments: [
      "Judgments of learning task",
      "Confidence-accuracy calibration curve",
      "Metacognitive awareness interview",
      "Post-test prediction error log",
    ],
    computational:
      "Decouple a confidence output node from an accuracy node with systematic bias parameters and slow calibration updating.",
    evidence: "Open question",
    openQuestions: 5,
    clinicalRelevance:
      "Relevant to anxiety-driven over-checking and ADHD-related planning errors in educational case discussions.",
    neuropsychRelevance:
      "Frontopolar and medial prefrontal regions support metacognitive monitoring with measurable calibration gaps.",
    exampleCase: "Browse the fictional case library in the Formulation Arena.",
    commonConfusion:
      "Differs from source-monitoring error because miscalibration concerns confidence in knowing, not confusion about where information originated.",
    evidenceNotes:
      "Metacognitive calibration research is growing but mechanisms for clinical persistence remain actively debated in the literature.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In fictional student cases, you feel sure you know the material until the test proves otherwise, or you study forever because you never trust that you are ready.",
    falsificationQuestion:
      "What pattern in a fictional case would make source-monitoring error a stronger explanation than metacognitive miscalibration?",
  },
  {
    id: "source-monitoring-error",
    code: "M-022",
    name: "Source-monitoring error",
    categories: ["Cognitive"],
    definition:
      "Memories are misattributed to the wrong origin—dream versus reality, heard versus imagined, or self-generated versus externally provided. Repeated misattribution erodes trust in memory and fuels checking or reassurance behaviors.",
    studentExplanation:
      "You cannot tell if you actually did something or only thought about doing it, so the doubt keeps coming back.",
    symptoms: [
      "Uncertainty whether a conversation happened or was imagined",
      "Confusing a worry image with a witnessed event",
      "Needing external records to verify internal memories",
      "Distress when memory detail feels 'too vivid' to trust",
    ],
    assessments: [
      "Source monitoring task",
      "Reality monitoring interview",
      "Memory detail versus source probe",
      "Checking triggered by memory doubt log",
    ],
    computational:
      "Add noise to source-tag features on memory traces so retrieval activates content without reliable origin metadata.",
    evidence: "Literature-supported",
    openQuestions: 3,
    clinicalRelevance:
      "Discussed in OCD and dissociation-adjacent teaching cases involving memory distrust.",
    neuropsychRelevance:
      "Prefrontal source-monitoring processes distinguish internally generated from external events on lab tasks.",
    exampleCase: "Browse the fictional case library in the Formulation Arena.",
    commonConfusion:
      "Differs from compulsive checking loop because source errors create the doubt that checking tries to resolve, rather than checking being the primary habit.",
    evidenceNotes:
      "Source monitoring framework is a staple topic in cognitive psychology memory chapters.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In fictional student cases, you cannot tell if you actually did something or only thought about doing it, so the doubt keeps coming back.",
    falsificationQuestion:
      "What pattern in a fictional case would make compulsive checking loop a stronger explanation than source-monitoring error?",
  },
  {
    id: "confirmation-bias-in-self-appraisal",
    code: "M-023",
    name: "Confirmation bias in self-appraisal",
    categories: ["Cognitive", "Social"],
    definition:
      "Information about the self is filtered to support an existing self-view, with confirming evidence weighted heavily and contradictions reframed or forgotten. The biased portfolio of memories stabilizes maladaptive identity beliefs over time.",
    studentExplanation:
      "You notice every time you mess up but explain away the times you do well, so your self-story stays negative.",
    symptoms: [
      "Recalling failures more readily than comparable successes",
      "Discounting compliments as politeness",
      "Seeking feedback only in domains that confirm weakness beliefs",
      "Reinterpreting neutral outcomes as self-critical evidence",
    ],
    assessments: [
      "Self-referential encoding task",
      "Self-schema interview",
      "Selective recall probe for valenced self events",
      "Belief update task with mixed feedback",
    ],
    computational:
      "Apply asymmetric evidence weights in a self-belief updater that accepts confirmatory data at high learning rate and rejects disconfirming data.",
    evidence: "Literature-supported",
    openQuestions: 4,
    clinicalRelevance:
      "Maintains negative self-concept in depression formulations and imposter phenomenon teaching examples.",
    neuropsychRelevance:
      "Medial prefrontal self-referential processing biases encoding toward schema-consistent information.",
    exampleCase: "Browse the fictional case library in the Formulation Arena.",
    commonConfusion:
      "Differs from negative interpretation bias because confirmation bias selectively curates self-relevant evidence, not meaning of ambiguous external events.",
    evidenceNotes:
      "Self-referential memory biases are well documented in depression cognitive research summaries.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In fictional student cases, you notice every time you mess up but explain away the times you do well, so your self-story stays negative.",
    falsificationQuestion:
      "What pattern in a fictional case would make negative interpretation bias a stronger explanation than confirmation bias in self-appraisal?",
  },
  {
    id: "attentional-narrowing-under-stress",
    code: "M-024",
    name: "Attentional narrowing under stress",
    categories: ["Cognitive", "Neuropsychological"],
    definition:
      "Acute stress constricts the usable attention field to central threat-relevant cues while peripheral information drops from awareness. Useful for immediate survival, this tunnel vision impairs complex tasks requiring distributed monitoring.",
    studentExplanation:
      "Under pressure, you stare at one problem and miss other important details around it.",
    symptoms: [
      "Missing instructions spoken while focused on a stressful task",
      "Peripheral visual information going unnoticed during exams",
      "Fixating on a single error while the rest of performance collapses",
      "Surprise at overlooked options after stress subsides",
    ],
    assessments: [
      "Stress-induced narrowing task",
      "Dual-target detection under load",
      "Cortisol sampling with attention breadth measure",
      "Performance breakdown analysis under time pressure",
    ],
    computational:
      "Shrink the attention window parameter under high arousal input, increasing miss rates on non-central targets.",
    evidence: "Literature-supported",
    openQuestions: 5,
    clinicalRelevance:
      "Explains performance collapse during panic, test anxiety, and acute trauma reminders.",
    neuropsychRelevance:
      "Norepinephrine-mediated tonic-clonic attention shifts narrow receptive fields in stress paradigms.",
    exampleCase: "C-031 — Attentional narrowing during oral exam",
    linkedCaseId: "case-031",
    commonConfusion:
      "Differs from divided-attention overload because narrowing is a stress-driven shrinkage of focus, not failure to manage equal dual demands.",
    evidenceNotes:
      "Yerkes-Dodson and attention narrowing under arousal are classic health psychology teaching topics.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-031 (Attentional narrowing during oral exam), this mechanism helps explain why the fictional student during an oral exam, Riley's mind goes blank after the first question, despite knowing the material during practice.",
    falsificationQuestion:
      "What pattern in a fictional case would make divided-attention overload a stronger explanation than attentional narrowing under stress?",
  },
  {
    id: "task-initiation-failure",
    code: "M-025",
    name: "Task-initiation failure",
    categories: ["Cognitive", "Neuropsychological"],
    definition:
      "The gap between intending to start and actually beginning fills with delay, distraction, or overwhelm despite adequate skill and motivation in principle. Small activation costs feel disproportionately large, so tasks remain in a perpetual 'about to start' state.",
    studentExplanation:
      "You want to begin the assignment, but somehow an hour passes and you still have not opened the document.",
    symptoms: [
      "Repeatedly organizing materials without starting core work",
      "Waiting for a 'right moment' that never arrives",
      "Starting easier substitute tasks instead of the priority",
      "Shame accumulating as deadlines approach",
    ],
    assessments: [
      "Behavioral activation monitoring",
      "Initiation latency log",
      "Procrastination timeline interview",
      "Goal breakdown and first-step identification",
    ],
    computational:
      "Model a high action threshold on the start node with competing low-cost distraction actions that capture behavior first.",
    evidence: "Literature-supported",
    openQuestions: 3,
    clinicalRelevance:
      "Central executive complaint in ADHD, depression, and anxiety avoidance overlap cases.",
    neuropsychRelevance:
      "Frontostriatal initiation circuits and dopaminergic salience for task onset are implicated in neuropsych formulations.",
    exampleCase: "C-005 — Executive dysfunction in coursework",
    linkedCaseId: "case-005",
    commonConfusion:
      "Differs from procrastination reinforcement because initiation failure describes the start-up block itself, not the relief cycle after delay.",
    evidenceNotes:
      "Task initiation deficits are routinely assessed in ADHD and behavioral activation educational modules.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-005 (Executive dysfunction in coursework), this mechanism helps explain why the fictional student sam opens the coursework portal, stares at the first assignment, and switches to streaming video instead.",
    falsificationQuestion:
      "What pattern in a fictional case would make procrastination reinforcement a stronger explanation than task-initiation failure?",
  },
  {
    id: "decision-paralysis",
    code: "M-026",
    name: "Decision paralysis",
    categories: ["Cognitive"],
    definition:
      "Choosing among options triggers fear of irreversible error, so comparison cycles expand without resolution. Perfectionistic standards or intolerance of wrong choices keep the decision state open until external deadlines force arbitrary closure.",
    studentExplanation:
      "So many choices feel equally risky that you keep researching instead of picking one.",
    symptoms: [
      "Rewriting pro-con lists without reaching a conclusion",
      "Delegating minor choices to avoid responsibility",
      "Distress when options cannot be fully compared",
      "Last-minute decisions followed by extensive second-guessing",
    ],
    assessments: [
      "Decision delay tracking",
      "Maximization versus satisficing scale",
      "Choice overload scenario interview",
      "Regret anticipation questionnaire",
    ],
    computational:
      "Increase the cost assigned to wrong-choice outcomes so utility comparison never crosses a selection threshold without external forcing.",
    evidence: "Conceptual",
    openQuestions: 4,
    clinicalRelevance:
      "Seen in perfectionism, OCD, and anxiety cases where commitment feels dangerous.",
    neuropsychRelevance:
      "Orbitofrontal valuation circuits show prolonged comparison when loss aversion is high.",
    exampleCase: "C-013 — Cognitive rigidity under deadline stress",
    linkedCaseId: "case-013",
    commonConfusion:
      "Differs from intolerance of uncertainty because paralysis concerns choosing among known options, not distress about unknowable futures.",
    evidenceNotes:
      "Decision paralysis is widely discussed in perfectionism literature though operational definitions vary across courses.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-013 (Cognitive rigidity under deadline stress), this mechanism helps explain why the fictional student with a thesis deadline approaching, Avery cannot choose between two outline structures and rewrites the introduction nightly.",
    falsificationQuestion:
      "What pattern in a fictional case would make intolerance of uncertainty a stronger explanation than decision paralysis?",
  },
  {
    id: "emotion-regulation-difficulty",
    code: "M-027",
    name: "Emotion regulation difficulty",
    categories: ["Affective", "Cognitive"],
    definition:
      "Intense emotions arise quickly and feel unmanageable, leading to strategies that provide short-term relief at long-term cost. Skills for modulating arousal or reappraising meaning are underdeveloped or unavailable in the triggering moment.",
    studentExplanation:
      "Feelings hit too fast and too hard, and the things you do to cope in the moment often make tomorrow worse.",
    symptoms: [
      "Sudden tearfulness or anger disproportionate to triggers",
      "Using substances or binge behaviors to dampen affect",
      "Difficulty naming emotions beyond 'bad' or ' overwhelmed'",
      "Relationship strain from rapid mood shifts",
    ],
    assessments: [
      "Difficulties in Emotion Regulation Scale",
      "Affect intensity log",
      "Regulation strategy inventory",
      "Recovery time after peak affect",
    ],
    computational:
      "Model fast affect input with slow-regulation dynamics and high-amplitude escape actions that reduce state quickly but strengthen trigger sensitivity.",
    evidence: "Measurement-linked",
    openQuestions: 5,
    clinicalRelevance:
      "Transdiagnostic factor in borderline personality, mood, and trauma-related teaching formulations.",
    neuropsychRelevance:
      "Prefrontal-limbic connectivity supports reappraisal; weak coupling predicts regulation failures on lab tasks.",
    exampleCase: "C-012 — Emotion regulation after conflict",
    linkedCaseId: "case-012",
    commonConfusion:
      "Differs from distress intolerance because regulation difficulty includes skill and strategy deficits, not only unwillingness to feel bad.",
    evidenceNotes:
      "The Difficulties in Emotion Regulation Scale is a common reference instrument in clinical psychology curricula.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-012 (Emotion regulation after conflict), this mechanism helps explain why the fictional student after a heated argument with a partner, Riley snaps at small requests later that evening and then withdraws for hours.",
    falsificationQuestion:
      "What pattern in a fictional case would make distress intolerance a stronger explanation than emotion regulation difficulty?",
  },
  {
    id: "distress-intolerance",
    code: "M-028",
    name: "Distress intolerance",
    categories: ["Affective"],
    definition:
      "Negative emotional states are experienced as unbearable and must be terminated immediately rather than tolerated while adaptive action proceeds. The urgency to escape feeling bad drives avoidance, distraction, or impulsive soothing.",
    studentExplanation:
      "Feeling upset seems impossible to sit with, so you do anything to make it stop right now.",
    symptoms: [
      "Abandoning tasks at the first frustration spike",
      "Cannot practice exposure homework because anxiety feels unendurable",
      "Describing emotions in catastrophic terms ('I can't handle this')",
      "Immediate reach for phone, food, or substances when mood dips",
    ],
    assessments: [
      "Distress tolerance scale",
      "Affect endurance behavioral task",
      "Urge to escape rating during induced distress",
      "Tolerance of breathing retraining exercise",
    ],
    computational:
      "Set a low maximum tolerated negative affect duration before escape actions fire with high priority regardless of long-term goals.",
    evidence: "Literature-supported",
    openQuestions: 3,
    clinicalRelevance:
      "Maintains avoidance and substance use in acceptance-based therapy teaching models.",
    neuropsychRelevance:
      "Insula and anterior cingulate signal unpleasantness intensity that predicts early escape in tolerance paradigms.",
    exampleCase: "Browse the fictional case library in the Formulation Arena.",
    commonConfusion:
      "Differs from emotion regulation difficulty because distress intolerance is about unwillingness to endure affect, not lack of regulation skill per se.",
    evidenceNotes:
      "Distress tolerance constructs are central to third-wave CBT frameworks covered in graduate clinical training.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In fictional student cases, feeling upset seems impossible to sit with, so you do anything to make it stop right now.",
    falsificationQuestion:
      "What pattern in a fictional case would make emotion regulation difficulty a stronger explanation than distress intolerance?",
  },
  {
    id: "reward-blunting",
    code: "M-029",
    name: "Reward blunting",
    categories: ["Affective", "Neuropsychological"],
    definition:
      "Anticipated and consummatory pleasure from normally rewarding activities is dampened, reducing the motivational pull toward engagement. Activities feel flat or not worth the effort, so initiation and persistence decline even when outcomes are objectively positive.",
    studentExplanation:
      "Things that used to feel fun or satisfying now feel gray, so you stop trying to do them.",
    symptoms: [
      "Describing hobbies as 'empty' despite prior enjoyment",
      "Reduced smiling or enthusiasm during positive events",
      "Choosing low-effort passive activities over valued goals",
      "Friends noticing flattened reactions to good news",
    ],
    assessments: [
      "Snaith-Hamilton Pleasure Scale",
      "Reward learning task",
      "Behavioral activation level monitoring",
      "Anticipatory versus consummatory pleasure interview",
    ],
    computational:
      "Lower reward prediction error magnitude on positive outcome nodes, reducing policy updates toward approach behavior.",
    evidence: "Literature-supported",
    openQuestions: 4,
    clinicalRelevance:
      "Hallmark anhedonia mechanism in depression formulations and negative symptom discussions.",
    neuropsychRelevance:
      "Striatal dopamine signaling and ventromedial prefrontal valuation show blunted response to reward cues.",
    exampleCase: "C-007 — Low motivation in research work",
    linkedCaseId: "case-007",
    commonConfusion:
      "Differs from anhedonic disengagement because blunting describes reduced pleasure signal, not the behavioral withdrawal pattern that follows.",
    evidenceNotes:
      "Anhedonia scales and reward tasks anchor this construct in mood disorder research taught at undergraduate level.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-007 (Low motivation in research work), this mechanism helps explain why the fictional student casey once enjoyed independent research but now watches lab mates finish projects while feeling flat and unmoved by praise.",
    falsificationQuestion:
      "What pattern in a fictional case would make anhedonic disengagement a stronger explanation than reward blunting?",
  },
  {
    id: "anhedonic-disengagement",
    code: "M-030",
    name: "Anhedonic disengagement",
    categories: ["Affective"],
    definition:
      "Behavioral withdrawal from valued roles accelerates as effort no longer produces felt reward or meaning. The person stops investing in relationships, academics, or leisure, which further reduces positive input and deepens disengagement.",
    studentExplanation:
      "You pull back from classes, friends, and hobbies because nothing seems worth the energy anymore.",
    symptoms: [
      "Skipping clubs or social plans previously enjoyed",
      "Declining grades linked to stopped effort rather than inability",
      "Spending increasing time in passive isolation",
      "Difficulty identifying activities that still feel meaningful",
    ],
    assessments: [
      "Behavioral activation monitoring",
      "Activity scheduling review",
      "Pleasure and mastery ratings",
      "Social participation frequency log",
    ],
    computational:
      "Couple reduced reward input with rising withdrawal probability that removes future reward opportunities in a downward spiral.",
    evidence: "Literature-supported",
    openQuestions: 5,
    clinicalRelevance:
      "Behavioral maintenance cycle in depression treatment models emphasizing activation.",
    neuropsychRelevance:
      "Reward circuit blunting interacts with behavioral shutdown to reduce environmental enrichment.",
    exampleCase: "C-007 — Low motivation in research work",
    linkedCaseId: "case-007",
    commonConfusion:
      "Differs from behavioral activation failure because disengagement is the withdrawal pattern itself, not failure to rebuild routine despite some residual interest.",
    evidenceNotes:
      "Behavioral models of depression prominently feature disengagement spirals in clinical psychology texts.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-007 (Low motivation in research work), this mechanism helps explain why the fictional student casey once enjoyed independent research but now watches lab mates finish projects while feeling flat and unmoved by praise.",
    falsificationQuestion:
      "What pattern in a fictional case would make behavioral activation failure a stronger explanation than anhedonic disengagement?",
  },
  {
    id: "low-positive-affect-maintenance",
    code: "M-031",
    name: "Low positive affect maintenance",
    categories: ["Affective"],
    definition:
      "Positive mood episodes are brief and fail to accumulate into sustained well-being because attention quickly returns to problems or neutral baseline. Good moments are not encoded as lasting resources, keeping overall tone chronically subdued.",
    studentExplanation:
      "Good moments happen but fade fast, so your overall mood stays flat even when life is not all bad.",
    symptoms: [
      "Difficulty recalling recent enjoyable events when asked",
      "Positive news failing to lift mood for more than minutes",
      "Conversational focus drifting back to worries after good experiences",
      "Reporting 'fine' rather than happy despite objective positives",
    ],
    assessments: [
      "Positive and Negative Affect Schedule",
      "Mood reactivity probe",
      "Positive event recall task",
      "Duration of mood elevation after pleasant activity",
    ],
    computational:
      "Apply rapid decay to positive affect state with high distractibility back to neutral or negative baseline nodes.",
    evidence: "Measurement-linked",
    openQuestions: 3,
    clinicalRelevance:
      "Distinguishes anhedonic depression from transient stress reactions in differential formulation practice.",
    neuropsychRelevance:
      "Reduced sustained ventral striatum engagement after reward may limit positive affect maintenance.",
    exampleCase: "C-008 — Reward blunting and disengagement",
    linkedCaseId: "case-008",
    commonConfusion:
      "Differs from reward blunting because low positive affect maintenance concerns mood duration after rewards, not reduced pleasure at the moment of reward.",
    evidenceNotes:
      "PANAS and mood reactivity studies provide measurement anchors for this affective pattern.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-008 (Reward blunting and disengagement), this mechanism helps explain why the fictional student devon reports that favorite hobbies feel gray and effortful since the semester began.",
    falsificationQuestion:
      "What pattern in a fictional case would make reward blunting a stronger explanation than low positive affect maintenance?",
  },
  {
    id: "irritability-escalation",
    code: "M-032",
    name: "Irritability escalation",
    categories: ["Affective", "Social"],
    definition:
      "Frustration thresholds drop so minor provocations trigger disproportionate anger that escalates through reciprocal exchanges. Recovery takes longer than before, and the person regrets outbursts but feels unable to interrupt the rising tide.",
    studentExplanation:
      "Little annoyances set you off faster, and arguments heat up before you can cool down.",
    symptoms: [
      "Snapping at partners over small household issues",
      "Road rage or public outbursts followed by shame",
      "Difficulty de-escalating once voice volume rises",
      "Sleep loss lowering patience further the next day",
    ],
    assessments: [
      "Irritability rating scale",
      "Conflict episode coding",
      "Provocation threshold interview",
      "Anger recovery time log",
    ],
    computational:
      "Lower anger activation threshold with positive feedback from reciprocal provocation and slow decay on anger state variable.",
    evidence: "Literature-supported",
    openQuestions: 4,
    clinicalRelevance:
      "Relevant to mood disorders, ADHD, and interpersonal violence risk discussions in educational settings.",
    neuropsychRelevance:
      "Reduced prefrontal inhibition over limbic reactivity lowers tolerance for frustration.",
    exampleCase: "C-012 — Emotion regulation after conflict",
    linkedCaseId: "case-012",
    commonConfusion:
      "Differs from conflict escalation loop because irritability escalation begins with internal threshold change, not only reciprocal partner behavior.",
    evidenceNotes:
      "Irritability as a transdiagnostic construct appears in DSM-5 teaching materials and mood research reviews.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-012 (Emotion regulation after conflict), this mechanism helps explain why the fictional student after a heated argument with a partner, Riley snaps at small requests later that evening and then withdraws for hours.",
    falsificationQuestion:
      "What pattern in a fictional case would make conflict escalation loop a stronger explanation than irritability escalation?",
  },
  {
    id: "physiological-arousal-misinterpretation",
    code: "M-033",
    name: "Physiological arousal misinterpretation",
    categories: ["Affective", "Neuropsychological"],
    definition:
      "Benign bodily sensations—heartbeat, breath, dizziness—are catastrophically misread as signs of medical emergency or loss of control. The misinterpretation spikes fear, which intensifies arousal and confirms the catastrophic reading in a closed loop.",
    studentExplanation:
      "A racing heart feels like a heart attack or panic attack, which scares you and makes your heart race even more.",
    symptoms: [
      "Emergency room visits after benign palpitations",
      "Monitoring pulse during rest or study",
      "Avoiding exercise because sensations feel dangerous",
      "Catastrophic thoughts within seconds of noticing sweat or breath change",
    ],
    assessments: [
      "Body sensations questionnaire",
      "Interoceptive exposure readiness interview",
      "Panic appraisal inventory",
      "Ambulatory heart rate and anxiety log",
    ],
    computational:
      "Map interoceptive signals through a catastrophic appraisal node that feeds back increased sympathetic output.",
    evidence: "Literature-supported",
    openQuestions: 5,
    clinicalRelevance:
      "Cornerstone of panic disorder cognitive models in clinical psychology training.",
    neuropsychRelevance:
      "Insula hypervigilance to bodily signals pairs with amygdala-driven fear of those signals.",
    exampleCase: "C-003 — Social-evaluative fear in seminars",
    linkedCaseId: "case-003",
    commonConfusion:
      "Differs from interoceptive prediction error because misinterpretation is a cognitive appraisal of sensation meaning, not a mismatch in expected versus felt body state.",
    evidenceNotes:
      "Clark's cognitive model of panic is standard curriculum content linking misinterpretation to panic maintenance.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-003 (Social-evaluative fear in seminars), this mechanism helps explain why the fictional student avery sits on the edge of their seat in seminar, heart racing whenever the instructor scans the room.",
    falsificationQuestion:
      "What pattern in a fictional case would make interoceptive prediction error a stronger explanation than physiological arousal misinterpretation?",
  },
  {
    id: "stress-reactivity",
    code: "M-034",
    name: "Stress reactivity",
    categories: ["Affective", "Neuropsychological"],
    definition:
      "Psychological or physical stressors produce exaggerated autonomic, hormonal, and subjective responses relative to situational demand. Recovery to baseline is slow, so successive stressors stack rather than resolve independently.",
    studentExplanation:
      "Stress hits you harder than it seems to hit others, and you stay wound up long after the stressful moment passes.",
    symptoms: [
      "Strong physical symptoms during minor deadlines",
      "Difficulty calming down for hours after arguments",
      "Sleep disruption following ordinarily manageable days",
      "Cumulative exhaustion across a week of moderate stressors",
    ],
    assessments: [
      "Perceived Stress Scale",
      "Cortisol awakening response sampling",
      "Heart rate variability under challenge",
      "Recovery slope after stressor offset",
    ],
    computational:
      "Amplify stressor input gain and lengthen decay time on arousal state with carryover from prior unreleased load.",
    evidence: "Measurement-linked",
    openQuestions: 3,
    clinicalRelevance:
      "Explains vulnerability to burnout, anxiety, and somatic complaints in health psychology cases.",
    neuropsychRelevance:
      "HPA axis and autonomic flexibility indices predict reactivity and recovery profiles.",
    exampleCase: "C-013 — Cognitive rigidity under deadline stress",
    linkedCaseId: "case-013",
    commonConfusion:
      "Differs from distress intolerance because reactivity is magnitude and duration of response, not unwillingness to experience negative affect.",
    evidenceNotes:
      "Stress reactivity measures appear across health and biological psychology laboratory modules.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-013 (Cognitive rigidity under deadline stress), this mechanism helps explain why the fictional student with a thesis deadline approaching, Avery cannot choose between two outline structures and rewrites the introduction nightly.",
    falsificationQuestion:
      "What pattern in a fictional case would make distress intolerance a stronger explanation than stress reactivity?",
  },
  {
    id: "frustration-intolerance",
    code: "M-035",
    name: "Frustration intolerance",
    categories: ["Affective"],
    definition:
      "Blocked goals or delayed gratification are appraised as unacceptable, producing rapid anger, giving up, or demand for immediate resolution. The person equates frustration with inability to cope, shortening persistence on challenging tasks.",
    studentExplanation:
      "When things do not work right away, you feel like it is unfair and want to quit or explode.",
    symptoms: [
      "Abandoning software or assignments after first error message",
      "Verbal outbursts when waiting in lines",
      "Belief that life should not require this much effort",
      "Low tolerance for skill-acquisition plateaus",
    ],
    assessments: [
      "Frustration discomfort scale",
      "Persistence on unsolvable anagram task",
      "Goal blockage interview",
      "Giving-up latency measure",
    ],
    computational:
      "Trigger high-cost exit actions when progress rate falls below expectation, with low tolerance parameter on delay nodes.",
    evidence: "Conceptual",
    openQuestions: 4,
    clinicalRelevance:
      "Discussed in anger management and ADHD formulation teaching alongside distress intolerance.",
    neuropsychRelevance:
      "Striatal reward expectation violations correlate with frustration-related aggression in lab paradigms.",
    exampleCase: "Browse the fictional case library in the Formulation Arena.",
    commonConfusion:
      "Differs from irritability escalation because frustration intolerance concerns reactions to blocked goals, not generalized lowered anger threshold.",
    evidenceNotes:
      "Frustration intolerance derives from Ellis rational-emotive concepts commonly taught in undergraduate counseling courses.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In fictional student cases, when things do not work right away, you feel like it is unfair and want to quit or explode.",
    falsificationQuestion:
      "What pattern in a fictional case would make irritability escalation a stronger explanation than frustration intolerance?",
  },
  {
    id: "achievement-pressure-loop",
    code: "M-036",
    name: "Achievement-pressure loop",
    categories: ["Affective", "Social"],
    definition:
      "Self-worth becomes contingent on performance metrics, so each evaluation threat raises stakes and drives overwork or avoidance. Short-term achievement relieves pressure briefly before the next benchmark resets anxiety.",
    studentExplanation:
      "Your value feels tied to grades or praise, so every assignment feels like it decides who you are.",
    symptoms: [
      "All-or-nothing study marathons before exams",
      "Inability to enjoy success because the next goal already looms",
      "Avoiding courses where perfect scores feel unlikely",
      "Physical exhaustion masked by fear of falling behind",
    ],
    assessments: [
      "Perfectionism multidimensional scale",
      "Contingent self-worth interview",
      "Achievement goal orientation questionnaire",
      "Work-rest balance diary",
    ],
    computational:
      "Tie self-worth state to performance outcomes with high gain, creating oscillation between overwork and crash avoidance.",
    evidence: "Literature-supported",
    openQuestions: 5,
    clinicalRelevance:
      "Explains burnout and anxiety in high-achieving student populations in health psychology cases.",
    neuropsychRelevance:
      "Sustained stress load from performance threat impairs sleep and executive function over academic terms.",
    exampleCase: "C-025 — Perfectionism and task paralysis",
    linkedCaseId: "case-025",
    commonConfusion:
      "Differs from decision paralysis because achievement pressure drives relentless striving or avoidance of evaluative domains, not frozen comparison among options.",
    evidenceNotes:
      "Contingent self-worth and perfectionism research is widely covered in educational and counseling psychology programs.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-025 (Perfectionism and task paralysis), this mechanism helps explain why the fictional student avery rewrites the methods section repeatedly because no version feels precise enough to submit.",
    falsificationQuestion:
      "What pattern in a fictional case would make decision paralysis a stronger explanation than achievement-pressure loop?",
  },
  {
    id: "perceived-burden-loop",
    code: "M-037",
    name: "Perceived burden loop",
    categories: ["Social", "Affective"],
    definition:
      "The belief that one's needs harm or exhaust others leads to self-minimization and withdrawal from support. Reduced help-seeking confirms isolation, which the person interprets as proof they are easier to manage when absent.",
    studentExplanation:
      "You think you are too much trouble for people, so you pull back and then feel even more alone.",
    symptoms: [
      "Declining help even when overwhelmed",
      "Apologizing for having basic needs",
      "Hiding distress to avoid 'being a burden'",
      "Interpreting others' busyness as rejection of one's presence",
    ],
    assessments: [
      "Interpersonal needs questionnaire",
      "Help-seeking avoidance log",
      "Beliefs about burden interview",
      "Social support utilization mapping",
    ],
    computational:
      "Increase social withdrawal when burden belief exceeds threshold, reducing incoming support signals that would counter the belief.",
    evidence: "Literature-supported",
    openQuestions: 3,
    clinicalRelevance:
      "Maintains depression and suicide risk factors in interpersonal models taught clinically.",
    neuropsychRelevance:
      "Social pain and attachment systems activate when perceived rejection accompanies burden beliefs.",
    exampleCase: "C-015 — Social withdrawal after midterms",
    linkedCaseId: "case-015",
    commonConfusion:
      "Differs from interpersonal avoidance because burden loop centers on beliefs about being harmful to others, not fear of social judgment per se.",
    evidenceNotes:
      "Perceived burdensomeness is a named construct in interpersonal theory of suicide education modules.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-015 (Social withdrawal after midterms), this mechanism helps explain why the fictional student after midterm grades posted, Sam stops eating in the dining hall and declines study groups.",
    falsificationQuestion:
      "What pattern in a fictional case would make interpersonal avoidance a stronger explanation than perceived burden loop?",
  },
  {
    id: "interpersonal-avoidance",
    code: "M-038",
    name: "Interpersonal avoidance",
    categories: ["Social", "Affective"],
    definition:
      "Social contact is reduced to prevent awkwardness, conflict, or exposure of vulnerability. Avoided interactions prevent skill practice and relationship repair, keeping anxiety about social performance high.",
    studentExplanation:
      "You skip hangouts and hard conversations so you do not have to feel awkward, but loneliness grows.",
    symptoms: [
      "Declining invitations without explaining true anxiety",
      "Delaying necessary conflict conversations for weeks",
      "Eating alone to avoid cafeteria interactions",
      "Relief after cancellation followed by increased isolation",
    ],
    assessments: [
      "Social avoidance and distress scale",
      "Behavioral approach task hierarchy",
      "Loneliness and isolation frequency log",
      "Social activity scheduling review",
    ],
    computational:
      "Reward social avoidance actions with immediate anxiety reduction while incrementing long-term isolation state that raises future social threat estimates.",
    evidence: "Literature-supported",
    openQuestions: 4,
    clinicalRelevance:
      "Maintains social anxiety and depression through reduced reinforcement from connection.",
    neuropsychRelevance:
      "Social approach-avoidance conflict engages striatal and prefrontal valuation during interpersonal decisions.",
    exampleCase: "C-015 — Social withdrawal after midterms",
    linkedCaseId: "case-015",
    commonConfusion:
      "Differs from isolation-maintenance loop because interpersonal avoidance is active social withdrawal, not a broader self-reinforcing cycle of solitude and low mood.",
    evidenceNotes:
      "Social avoidance measures are standard tools in social anxiety assessment teaching labs.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-015 (Social withdrawal after midterms), this mechanism helps explain why the fictional student after midterm grades posted, Sam stops eating in the dining hall and declines study groups.",
    falsificationQuestion:
      "What pattern in a fictional case would make isolation-maintenance loop a stronger explanation than interpersonal avoidance?",
  },
  {
    id: "hostile-attribution-bias",
    code: "M-039",
    name: "Hostile attribution bias",
    categories: ["Social", "Cognitive"],
    definition:
      "Ambiguous social behavior is attributed to hostile intent, provoking defensive or aggressive responses that elicit genuine negativity from others. The resulting friction confirms the initial hostile expectation.",
    studentExplanation:
      "When someone bumps you, you assume they did it on purpose and react in ways that start a real fight.",
    symptoms: [
      "Interpreting neutral jokes as personal attacks",
      "Preemptive sarcasm when feeling slighted",
      "Surprise that others describe you as aggressive",
      "Escalating quickly in group project disagreements",
    ],
    assessments: [
      "Hostile attribution bias scenario test",
      "Intent attribution coding in conflict diary",
      "Provocation and response role-play",
      "Peer report of conflict behavior",
    ],
    computational:
      "Assign high probability to hostile intent nodes given ambiguous social input, triggering defensive actions that raise partner hostility.",
    evidence: "Measurement-linked",
    openQuestions: 5,
    clinicalRelevance:
      "Linked to conduct problems and relationship violence risk in developmental psychopathology teaching.",
    neuropsychRelevance:
      "Threat-related social processing biases appear in aggressive youth on intent attribution tasks.",
    exampleCase: "C-024 — Interpersonal conflict in project team",
    linkedCaseId: "case-024",
    commonConfusion:
      "Differs from rejection sensitivity because hostile attribution imputes bad intent to others' actions, not fear of being rejected.",
    evidenceNotes:
      "Hostile attribution paradigms are classic methods in social-cognitive aggression research curricula.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-024 (Interpersonal conflict in project team), this mechanism helps explain why the fictional student a teammate misses a deadline, and Priya privately labels them lazy and disrespectful.",
    falsificationQuestion:
      "What pattern in a fictional case would make rejection sensitivity a stronger explanation than hostile attribution bias?",
  },
  {
    id: "attachment-threat-activation",
    code: "M-040",
    name: "Attachment threat activation",
    categories: ["Social", "Developmental"],
    definition:
      "Perceived relational distance or inconsistency triggers primal alarm about abandonment, driving clinging, protest, or shutdown behaviors. Early attachment templates shape how quickly mild cues activate this alarm system.",
    studentExplanation:
      "When someone feels distant, old fears of being left kick in and you react way bigger than the situation seems to need.",
    symptoms: [
      "Panic when texts go unanswered for hours",
      "Testing partner commitment after minor disagreements",
      "Alternating between pursuit and withdrawal in relationships",
      "Strong somatic distress during perceived rejection",
    ],
    assessments: [
      "Adult attachment interview themes",
      "Experiences in Close Relationships scale",
      "Separation anxiety trigger log",
      "Relationship protest behavior coding",
    ],
    computational:
      "Activate attachment alarm when proximity signal drops below set point, triggering protest behaviors that temporarily restore contact.",
    evidence: "Literature-supported",
    openQuestions: 3,
    clinicalRelevance:
      "Framework for understanding relationship instability in personality and mood disorder formulations.",
    neuropsychRelevance:
      "Attachment cues modulate oxytocin and threat circuitry overlapping with social pain processing.",
    exampleCase: "C-011 — Reassurance-seeking with roommates",
    linkedCaseId: "case-011",
    commonConfusion:
      "Differs from rejection sensitivity because attachment threat activation is rooted in proximity and abandonment alarm, not appraisal of social slights.",
    evidenceNotes:
      "Attachment theory applications to adult relationships are core developmental psychology curriculum content.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-011 (Reassurance-seeking with roommates), this mechanism helps explain why the fictional student when a roommate travels for the weekend, Morgan texts repeatedly asking whether they seemed upset in a brief exchange.",
    falsificationQuestion:
      "What pattern in a fictional case would make rejection sensitivity a stronger explanation than attachment threat activation?",
  },
  {
    id: "social-comparison-loop",
    code: "M-041",
    name: "Social comparison loop",
    categories: ["Social", "Cognitive"],
    definition:
      "Self-evaluation continuously references others' displayed success, producing inadequacy even when objective performance is fine. Upward comparisons dominate, and social media amplifies frequency without providing corrective downward or lateral comparisons.",
    studentExplanation:
      "Scrolling through everyone else's highlights makes you feel behind even when you are doing okay.",
    symptoms: [
      "Checking peers' grades or LinkedIn updates compulsively",
      "Mood crashing after viewing friends' celebration posts",
      "Difficulty celebrating own wins without ranking them",
      "Imposter feelings despite external achievements",
    ],
    assessments: [
      "Iowa-Netherlands Comparison Orientation Measure",
      "Social media use and mood log",
      "Upward comparison frequency interview",
      "Self-esteem fluctuation tracking",
    ],
    computational:
      "Update self-worth by relative rank against a moving reference group with bias toward upward comparison inputs.",
    evidence: "Literature-supported",
    openQuestions: 4,
    clinicalRelevance:
      "Maintains low mood and anxiety in adolescent and college populations in health psychology cases.",
    neuropsychRelevance:
      "Medial prefrontal social comparison processes activate during relative status evaluation.",
    exampleCase: "C-014 — Rejection sensitivity in group chat",
    linkedCaseId: "case-014",
    commonConfusion:
      "Differs from fear of negative evaluation because comparison loop is about relative rank, not dread of being judged in performance situations.",
    evidenceNotes:
      "Social comparison theory and its mood effects are standard social psychology textbook material.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-014 (Rejection sensitivity in group chat), this mechanism helps explain why the fictional student a short delay in a group-chat reply leads Jordan to conclude friends are excluding them.",
    falsificationQuestion:
      "What pattern in a fictional case would make fear of negative evaluation a stronger explanation than social comparison loop?",
  },
  {
    id: "fear-of-negative-evaluation",
    code: "M-042",
    name: "Fear of negative evaluation",
    categories: ["Social", "Affective"],
    definition:
      "A persistent dread that others will judge one harshly leads to preemptive self-monitoring and avoidance of evaluative situations. The fear persists even when objective feedback has been neutral or positive because disconfirming evidence is filtered out.",
    studentExplanation:
      "You worry people are thinking badly of you even when there is no clear sign they are.",
    symptoms: [
      "Avoiding asking questions to not look stupid",
      "Over-preparing to prevent any visible error",
      "Interpreting neutral faces as disapproval",
      "Declining leadership roles despite qualifications",
    ],
    assessments: [
      "Brief Fear of Negative Evaluation Scale",
      "Social interaction anxiety scale",
      "Post-event rumination checklist",
      "Behavioral avoidance of evaluative tasks",
    ],
    computational:
      "Maintain high prior on negative evaluation outcomes with asymmetric updating that preserves fear despite positive feedback.",
    evidence: "Measurement-linked",
    openQuestions: 5,
    clinicalRelevance:
      "Defining feature of social anxiety disorder in DSM-informed teaching formulations.",
    neuropsychRelevance:
      "Heightened self-referential processing during social tasks correlates with fear of negative evaluation scores.",
    exampleCase: "C-003 — Social-evaluative fear in seminars",
    linkedCaseId: "case-003",
    commonConfusion:
      "Differs from social-evaluative threat because fear of negative evaluation is a stable anticipatory dread, not situational appraisal of a specific performance context.",
    evidenceNotes:
      "The Brief Fear of Negative Evaluation Scale is among the most cited measures in social anxiety research education.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-003 (Social-evaluative fear in seminars), this mechanism helps explain why the fictional student avery sits on the edge of their seat in seminar, heart racing whenever the instructor scans the room.",
    falsificationQuestion:
      "What pattern in a fictional case would make social-evaluative threat a stronger explanation than fear of negative evaluation?",
  },
  {
    id: "conflict-escalation-loop",
    code: "M-043",
    name: "Conflict escalation loop",
    categories: ["Social", "Affective"],
    definition:
      "Each partner's defensive response validates the other's threat perception, raising tone and stakes turn by turn. Attempts to win or protect pride block de-escalation skills until exhaustion or rupture ends the episode.",
    studentExplanation:
      "Arguments heat up because each person's reaction feels like an attack, so you both keep hitting back harder.",
    symptoms: [
      "Conflicts jumping from topic to topic without resolution",
      "Bringing up past grievances during new disagreements",
      "Inability to pause when voices rise",
      "Remorse after saying hurtful things you did not plan",
    ],
    assessments: [
      "Couple conflict interaction coding",
      "Escalation stage checklist",
      "Demand-withdraw pattern interview",
      "Repair attempt success log",
    ],
    computational:
      "Model reciprocal retaliation edges with gain greater than one so each exchange amplifies hostility state.",
    evidence: "Literature-supported",
    openQuestions: 3,
    clinicalRelevance: "Core dynamic in couples and family therapy educational formulations.",
    neuropsychRelevance:
      "Prefrontal regulation declines during high arousal conflict, reducing inhibitory control over hostile speech.",
    exampleCase: "C-012 — Emotion regulation after conflict",
    linkedCaseId: "case-012",
    commonConfusion:
      "Differs from irritability escalation because conflict loop requires reciprocal partner dynamics, not only individual lowered frustration threshold.",
    evidenceNotes:
      "Gottman-style escalation coding is widely taught in marital and family psychology courses.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-012 (Emotion regulation after conflict), this mechanism helps explain why the fictional student after a heated argument with a partner, Riley snaps at small requests later that evening and then withdraws for hours.",
    falsificationQuestion:
      "What pattern in a fictional case would make irritability escalation a stronger explanation than conflict escalation loop?",
  },
  {
    id: "isolation-maintenance-loop",
    code: "M-044",
    name: "Isolation-maintenance loop",
    categories: ["Social", "Affective"],
    definition:
      "Solitude reduces social anxiety short-term but removes opportunities for positive connection and skill practice. Loneliness intensifies negative self-view, which further motivates withdrawal to avoid painful social comparisons.",
    studentExplanation:
      "Being alone feels safer at first, but loneliness makes you pull away even more.",
    symptoms: [
      "Weekends spent alone despite wanting company",
      "Declining gradually even when invited repeatedly",
      "Rumination increasing during solitary hours",
      "Feeling invisible in group settings when you do attend",
    ],
    assessments: [
      "UCLA Loneliness Scale",
      "Social network mapping",
      "Isolation versus solitude preference interview",
      "Activity monitoring for social contact",
    ],
    computational:
      "Short-term relief from isolation action feeds long-term loneliness state that raises probability of further isolation.",
    evidence: "Literature-supported",
    openQuestions: 4,
    clinicalRelevance:
      "Maintains depression and social anxiety through reduced environmental reward.",
    neuropsychRelevance:
      "Social deprivation affects stress hormones and default mode rumination patterns.",
    exampleCase: "C-015 — Social withdrawal after midterms",
    linkedCaseId: "case-015",
    commonConfusion:
      "Differs from interpersonal avoidance because isolation loop describes the self-sustaining cycle of solitude and mood, not the initial avoidance decision.",
    evidenceNotes:
      "Loneliness feedback models appear in health psychology and social isolation research summaries.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-015 (Social withdrawal after midterms), this mechanism helps explain why the fictional student after midterm grades posted, Sam stops eating in the dining hall and declines study groups.",
    falsificationQuestion:
      "What pattern in a fictional case would make interpersonal avoidance a stronger explanation than isolation-maintenance loop?",
  },
  {
    id: "short-term-relief-long-term-impairment-loop",
    code: "M-045",
    name: "Short-term relief / long-term impairment loop",
    categories: ["Affective", "Computational"],
    definition:
      "Behaviors that immediately reduce distress—avoidance, substances, compulsions—prevent learning and accumulate downstream costs in functioning. Relief reinforces the behavior while impairment grows, narrowing future coping options.",
    studentExplanation:
      "What helps you feel better for five minutes often makes tomorrow harder, but the quick fix keeps winning.",
    symptoms: [
      "Choosing immediate comfort over scheduled responsibilities",
      "Growing gap between short-term coping and long-term goals",
      "Surprise at how much damage accumulated unnoticed",
      "Difficulty identifying coping that helps without later cost",
    ],
    assessments: [
      "Functional impairment mapping",
      "Coping strategy cost-benefit interview",
      "Relief versus impairment timeline",
      "Behavior chain analysis",
    ],
    computational:
      "Split outcome nodes into immediate relief reward and delayed impairment cost with discount factor favoring relief.",
    evidence: "Computationally modeled",
    openQuestions: 5,
    clinicalRelevance:
      "Universal maintaining loop across anxiety, mood, and behavioral addiction teaching formulations.",
    neuropsychRelevance:
      "Temporal discounting and limbic-prefrontal imbalance favor immediate relief selection.",
    exampleCase: "C-016 — Procrastination on lab reports",
    linkedCaseId: "case-016",
    commonConfusion:
      "Differs from escape conditioning because the named loop emphasizes the temporal tradeoff structure, not the operant learning mechanism alone.",
    evidenceNotes:
      "Reinforcement learning models of psychopathology commonly diagram this relief-impairment asymmetry.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-016 (Procrastination on lab reports), this mechanism helps explain why the fictional student a lab report due Friday remains a blank document on Thursday night.",
    falsificationQuestion:
      "What pattern in a fictional case would make escape conditioning a stronger explanation than short-term relief / long-term impairment loop?",
  },
  {
    id: "procrastination-reinforcement",
    code: "M-046",
    name: "Procrastination reinforcement",
    categories: ["Cognitive", "Affective"],
    definition:
      "Delaying aversive tasks removes immediate discomfort, negatively reinforcing postponement even as deadlines tighten. Last-minute urgency may add adrenaline reward, further strengthening the delay habit.",
    studentExplanation:
      "Putting off homework feels good now, so you keep doing it even when rushing later hurts.",
    symptoms: [
      "Replacing priority tasks with cleaning or scrolling",
      "Working only under imminent deadline pressure",
      "Guilt accumulating alongside repeated delay",
      "Promising 'tomorrow' across many consecutive days",
    ],
    assessments: [
      "Procrastination scale",
      "Task delay timeline log",
      "Aversiveness rating of postponed tasks",
      "Last-minute completion pattern interview",
    ],
    computational:
      "Assign negative reinforcement to delay action when task aversiveness exceeds threshold, with optional adrenaline bonus near deadline.",
    evidence: "Literature-supported",
    openQuestions: 3,
    clinicalRelevance:
      "Common student presentation linking learning habits to anxiety and perfectionism.",
    neuropsychRelevance:
      "Temporal discounting and emotion-driven impulsivity contribute to delay choice on behavioral tasks.",
    exampleCase: "C-005 — Executive dysfunction in coursework",
    linkedCaseId: "case-005",
    commonConfusion:
      "Differs from task-initiation failure because procrastination is reinforced by relief from delay, not only high start-up friction.",
    evidenceNotes:
      "Procrastination research integrates operant and emotion-regulation accounts in educational psychology literature.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-005 (Executive dysfunction in coursework), this mechanism helps explain why the fictional student sam opens the coursework portal, stares at the first assignment, and switches to streaming video instead.",
    falsificationQuestion:
      "What pattern in a fictional case would make task-initiation failure a stronger explanation than procrastination reinforcement?",
  },
  {
    id: "habit-persistence",
    code: "M-047",
    name: "Habit persistence",
    categories: ["Cognitive"],
    definition:
      "Well-learned behavior sequences fire automatically in response to context cues regardless of current goals or consequences. The habit resists conscious updating until environmental cues or repetition schedules change substantially.",
    studentExplanation:
      "You reach for your phone or snack without deciding to because the routine runs on autopilot in that setting.",
    symptoms: [
      "Same morning routine even when schedule requires change",
      "Difficulty stopping a behavior mid-sequence once started",
      "Surprise at completing actions without remembering intention",
      "Old coping behaviors returning in familiar stress contexts",
    ],
    assessments: [
      "Habit strength index",
      "Context cue mapping",
      "Automaticity self-report scale",
      "Behavior interruption task",
    ],
    computational:
      "Use stimulus-response policies with low dependence on goal state, activated strongly by context feature match.",
    evidence: "Literature-supported",
    openQuestions: 4,
    clinicalRelevance:
      "Explains relapse to old patterns in substance use and anxiety habit discussions.",
    neuropsychRelevance:
      "Basal ganglia dorsolateral striatum supports habit execution with reduced prefrontal oversight.",
    exampleCase: "Browse the fictional case library in the Formulation Arena.",
    commonConfusion:
      "Differs from escape conditioning because habit persistence is cue-driven automaticity, not contingent escape from aversive states.",
    evidenceNotes:
      "Dual-process habit models are standard content in learning and addiction psychology courses.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In fictional student cases, you reach for your phone or snack without deciding to because the routine runs on autopilot in that setting.",
    falsificationQuestion:
      "What pattern in a fictional case would make escape conditioning a stronger explanation than habit persistence?",
  },
  {
    id: "escape-conditioning",
    code: "M-048",
    name: "Escape conditioning",
    categories: ["Affective", "Computational"],
    definition:
      "Behavior that terminates an aversive state is reinforced, increasing its probability whenever similar discomfort arises. Escape can be external (leaving a room) or internal (mental distraction), both strengthening avoidance of the triggering context.",
    studentExplanation:
      "Leaving a stressful situation stops the bad feeling, so your brain learns that leaving is the solution.",
    symptoms: [
      "Exiting meetings when anxiety rises",
      "Using headphones to block social situations",
      "Mental daydreaming during uncomfortable conversations",
      "Rapid relief upon escape followed by context avoidance",
    ],
    assessments: [
      "Escape behavior frequency log",
      "Anxiety reduction latency after escape",
      "Context avoidance hierarchy",
      "Operant contingency interview",
    ],
    computational:
      "Reinforce escape actions when aversive state exceeds threshold, reducing state immediately and increasing escape policy weight.",
    evidence: "Computationally modeled",
    openQuestions: 5,
    clinicalRelevance:
      "Foundation of negative reinforcement models in anxiety and trauma treatment education.",
    neuropsychRelevance:
      "Amygdala-driven aversive states drive instrumental escape learned through operant conditioning.",
    exampleCase: "Browse the fictional case library in the Formulation Arena.",
    commonConfusion:
      "Differs from avoidance reinforcement because escape conditioning emphasizes termination of active aversive states, not prevention of entering feared contexts.",
    evidenceNotes:
      "Escape and avoidance learning distinctions are taught in every introductory learning psychology unit.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In fictional student cases, leaving a stressful situation stops the bad feeling, so your brain learns that leaving is the solution.",
    falsificationQuestion:
      "What pattern in a fictional case would make avoidance reinforcement a stronger explanation than escape conditioning?",
  },
  {
    id: "context-dependent-relapse-pattern",
    code: "M-049",
    name: "Context-dependent relapse pattern",
    categories: ["Cognitive"],
    definition:
      "Improvement in one setting fails to transfer when old environmental cues return, reactivating learned responses. Relapse is triggered by context rather than random setback, following predictable cue-behavior mappings.",
    studentExplanation:
      "You do fine until you are back in the old place or with the old crowd, and then the old habits return.",
    symptoms: [
      "Symptoms returning on visit to hometown",
      "Old substance use cues reactivating urge despite months sober",
      "Study habits collapsing when returning to dorm room",
      "Difficulty explaining relapse without noting setting change",
    ],
    assessments: [
      "Context cue inventory",
      "Relapse timeline mapping",
      "Setting-specific behavior log",
      "Renewal effect probe in learning history",
    ],
    computational:
      "Bind behavior policies to context embeddings so policy switches when context vector matches training environment.",
    evidence: "Literature-supported",
    openQuestions: 3,
    clinicalRelevance:
      "Informs relapse prevention planning in addiction and anxiety maintenance teaching.",
    neuropsychRelevance:
      "Hippocampal context encoding modulates reinstatement of conditioned responses.",
    exampleCase: "Browse the fictional case library in the Formulation Arena.",
    commonConfusion:
      "Differs from stimulus generalization because relapse pattern is context-specific reinstatement, not broad spread to similar cues.",
    evidenceNotes:
      "Renewal and reinstatement paradigms in learning labs demonstrate context-dependent relapse empirically.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In fictional student cases, you do fine until you are back in the old place or with the old crowd, and then the old habits return.",
    falsificationQuestion:
      "What pattern in a fictional case would make stimulus generalization a stronger explanation than context-dependent relapse pattern?",
  },
  {
    id: "stimulus-generalization",
    code: "M-050",
    name: "Stimulus generalization",
    categories: ["Cognitive"],
    definition:
      "A response learned to one cue spreads to similar cues along a gradient of physical or semantic resemblance. Generalization can be adaptive or maladaptive depending on whether the spread captures true danger structure.",
    studentExplanation:
      "If a dog bite makes you afraid of all dogs, your fear spread from one cue to similar ones.",
    symptoms: [
      "Fear extending from one exam type to all evaluations",
      "Avoidance of objects resembling a trauma-linked item",
      "Difficulty explaining why a new trigger feels threatening",
      "Partial recovery when dissimilar contexts fail to provoke response",
    ],
    assessments: [
      "Generalization gradient testing",
      "Cue similarity rating task",
      "Spread of avoidance mapping",
      "Discrimination training progress measure",
    ],
    computational:
      "Define similarity kernel over cue space; activation on neighboring cues proportional to kernel weight.",
    evidence: "Literature-supported",
    openQuestions: 4,
    clinicalRelevance: "Explains broadening avoidance in anxiety and PTSD clinical teaching cases.",
    neuropsychRelevance:
      "Cortical and hippocampal pattern completion supports generalization along learned dimensions.",
    exampleCase: "Browse the fictional case library in the Formulation Arena.",
    commonConfusion:
      "Differs from trauma-memory generalization because stimulus generalization is the learning principle, not trauma-specific re-experiencing content.",
    evidenceNotes:
      "Generalization gradients are demonstrated in classical conditioning labs required in learning courses.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In fictional student cases, if a dog bite makes you afraid of all dogs, your fear spread from one cue to similar ones.",
    falsificationQuestion:
      "What pattern in a fictional case would make trauma-memory generalization a stronger explanation than stimulus generalization?",
  },
  {
    id: "avoidance-extinction-difficulty",
    code: "M-051",
    name: "Avoidance extinction difficulty",
    categories: ["Affective", "Computational"],
    definition:
      "Avoidance prevents exposure to corrective experiences that would weaken fear associations, so extinction learning never consolidates. Even when approach occurs, sporadic avoidance renews fear through intermittent reinforcement.",
    studentExplanation:
      "Never staying in the scary situation long enough means your brain never learns it is actually safe.",
    symptoms: [
      "Fear returning after brief successful exposures",
      "Partial exposure followed by habitual escape",
      "Surprise that fear persists despite intellectual insight",
      "Safety behaviors blocking full extinction trials",
    ],
    assessments: [
      "Exposure completion rate log",
      "Avoidance during exposure hierarchy",
      "Fear reduction slope across sessions",
      "Renewal and reinstatement probe",
    ],
    computational:
      "Block extinction updates when avoidance action fires; intermittent avoidance produces variable ratio reinforcement of fear.",
    evidence: "Computationally modeled",
    openQuestions: 5,
    clinicalRelevance: "Core rationale for exposure therapy in anxiety disorder education.",
    neuropsychRelevance:
      "Ventromedial prefrontal inhibition of amygdala fear requires actual non-reinforced exposure trials.",
    exampleCase: "Browse the fictional case library in the Formulation Arena.",
    commonConfusion:
      "Differs from avoidance reinforcement because extinction difficulty describes failed fear unlearning, not the initial strengthening of avoidance.",
    evidenceNotes:
      "Extinction-resistance through avoidance is a standard finding in fear learning research taught to psychology majors.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In fictional student cases, never staying in the scary situation long enough means your brain never learns it is actually safe.",
    falsificationQuestion:
      "What pattern in a fictional case would make avoidance reinforcement a stronger explanation than avoidance extinction difficulty?",
  },
  {
    id: "behavioral-activation-failure",
    code: "M-052",
    name: "Behavioral activation failure",
    categories: ["Affective", "Cognitive"],
    definition:
      "Despite some residual interest in valued activities, the person cannot rebuild routines that would generate positive reinforcement. Activation attempts collapse under low energy, low reward, or competing avoidance, keeping environmental mood inputs minimal.",
    studentExplanation:
      "You know what might help you feel better, but starting those activities keeps not happening.",
    symptoms: [
      "Scheduled pleasant events repeatedly canceled",
      "Short walks or calls abandoned before completion",
      "Waiting to 'feel ready' before engaging",
      "Gradual shrinkage of daily activity repertoire",
    ],
    assessments: [
      "Behavioral activation for depression scale",
      "Activity monitoring chart",
      "Pleasure and mastery ratings",
      "Values-consistent action gap interview",
    ],
    computational:
      "High initiation cost plus low reward gain prevents transition from inactivity basin to activation attractor state.",
    evidence: "Literature-supported",
    openQuestions: 3,
    clinicalRelevance:
      "Target of behavioral activation interventions in depression treatment training.",
    neuropsychRelevance:
      "Reward circuit hypofunction reduces salience of approach goals needed for activation.",
    exampleCase: "C-007 — Low motivation in research work",
    linkedCaseId: "case-007",
    commonConfusion:
      "Differs from anhedonic disengagement because activation failure is inability to restart behavior despite partial motivation, not completed withdrawal from roles.",
    evidenceNotes:
      "Behavioral activation outcome literature supports this mechanism in depression psych education.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-007 (Low motivation in research work), this mechanism helps explain why the fictional student casey once enjoyed independent research but now watches lab mates finish projects while feeling flat and unmoved by praise.",
    falsificationQuestion:
      "What pattern in a fictional case would make anhedonic disengagement a stronger explanation than behavioral activation failure?",
  },
  {
    id: "sleep-circadian-disruption",
    code: "M-053",
    name: "Sleep-circadian disruption",
    categories: ["Neuropsychological"],
    definition:
      "Irregular sleep timing or insufficient duration destabilizes mood, cognition, and stress recovery across days. Circadian misalignment amplifies emotional reactivity and reduces daytime executive capacity.",
    studentExplanation:
      "Weird sleep hours or too little sleep mess with your mood and focus the whole next day.",
    symptoms: [
      "Wide bed-time variance across weekdays and weekends",
      "Daytime sleepiness during lectures despite time in bed",
      "Irritability disproportionate to daily stressors",
      "Difficulty concentrating after late-night screen use",
    ],
    assessments: [
      "Pittsburgh Sleep Quality Index",
      "Sleep diary with actigraphy",
      "Morningness-eveningness questionnaire",
      "Circadian regularity index",
    ],
    computational:
      "Couple circadian phase oscillator to cognitive performance and mood nodes with degradation when phase or duration thresholds fail.",
    evidence: "Measurement-linked",
    openQuestions: 4,
    clinicalRelevance:
      "Bidirectional with mood and anxiety disorders in integrative case formulations.",
    neuropsychRelevance:
      "Suprachiasmatic nucleus-driven rhythms gate prefrontal function and emotional regulation.",
    exampleCase: "C-001 — Avoidance and academic decline",
    linkedCaseId: "case-001",
    commonConfusion:
      "Differs from cognitive fatigue because sleep disruption is a circadian-timing problem with overnight recovery failure, not effort-depletion after wakeful work.",
    evidenceNotes:
      "Sleep diary and PSQI methods are standard in health psychology and neuropsychology assessment courses.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-001 (Avoidance and academic decline), this mechanism helps explain why the fictional student morgan, a second-year psychology major, stopped attending discussion sections after stumbling during a presentation.",
    falsificationQuestion:
      "What pattern in a fictional case would make cognitive fatigue a stronger explanation than sleep-circadian disruption?",
  },
  {
    id: "cognitive-fatigue",
    code: "M-054",
    name: "Cognitive fatigue",
    categories: ["Neuropsychological", "Cognitive"],
    definition:
      "Sustained mental effort depletes available cognitive resources, producing slowing, errors, and subjective exhaustion that rest partially restores. Performance declines disproportionately on tasks requiring control and updating.",
    studentExplanation:
      "After hours of hard thinking, your brain feels fried and simple tasks become surprisingly hard.",
    symptoms: [
      "Reading the same sentence repeatedly without comprehension",
      "Increased typos and calculation errors late in study sessions",
      "Irritable responses to minor interruptions when tired",
      "Recovery after short breaks but not mid-session push-through",
    ],
    assessments: [
      "Psychomotor vigilance task",
      "Sustained attention test decline over time",
      "Subjective fatigue scale during cognitive load",
      "Break-recovery performance comparison",
    ],
    computational:
      "Deplete a finite cognitive resource pool at effort-dependent rate with recovery proportional to rest duration.",
    evidence: "Literature-supported",
    openQuestions: 5,
    clinicalRelevance:
      "Explains post-concussion, chronic illness, and burnout cognitive complaints in neuropsych cases.",
    neuropsychRelevance:
      "Prefrontal metabolic demand rises with control tasks; fatigue reflects resource exhaustion measurable on vigilance tests.",
    exampleCase: "C-006 — Sleep-driven cognitive fog",
    linkedCaseId: "case-006",
    commonConfusion:
      "Differs from executive fatigue because cognitive fatigue is general mental exhaustion after effort, not specific breakdown of planning and inhibition functions.",
    evidenceNotes:
      "Time-on-task decrements and vigilance tasks demonstrate cognitive fatigue in laboratory psychology courses.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-006 (Sleep-driven cognitive fog), this mechanism helps explain why the fictional student after rotating night shifts at a campus job, Riley struggles to read more than a paragraph before losing the thread.",
    falsificationQuestion:
      "What pattern in a fictional case would make executive fatigue a stronger explanation than cognitive fatigue?",
  },
  {
    id: "sensory-overload",
    code: "M-055",
    name: "Sensory overload",
    categories: ["Neuropsychological"],
    definition:
      "Concurrent sensory inputs exceed filtering capacity, producing overwhelm, shutdown, or escape behavior. Environments others tolerate become intolerable when intensity, unpredictability, or multiplicity of channels stack.",
    studentExplanation:
      "Too much noise, light, and movement at once makes you want to shut down or run away.",
    symptoms: [
      "Covering ears in cafeterias or malls",
      "Headaches after fluorescent-lit open offices",
      "Inability to follow conversation when background music plays",
      "Needing to leave events early despite wanting to stay",
    ],
    assessments: [
      "Sensory profile questionnaire",
      "Environmental trigger mapping",
      "Overload episode frequency log",
      "Tolerance threshold testing for sensory channels",
    ],
    computational:
      "Sum sensory channel inputs with saturation function; overload state triggers shutdown when total exceeds capacity.",
    evidence: "Literature-supported",
    openQuestions: 3,
    clinicalRelevance:
      "Relevant to autism, migraine, PTSD, and anxiety presentations in neuropsych teaching.",
    neuropsychRelevance:
      "Thalamic gating and cortical sensory processing differences affect overload thresholds.",
    exampleCase: "C-021 — Sensory overload in open office",
    linkedCaseId: "case-021",
    commonConfusion:
      "Differs from divided-attention overload because sensory overload is input intensity from environment, not competing task demands.",
    evidenceNotes:
      "Sensory processing measures appear in autism and occupational therapy crossover education modules.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-021 (Sensory overload in open office), this mechanism helps explain why the fictional student in a noisy open-office study space, Avery wears headphones yet still feels bombarded by keyboard clicks and conversations.",
    falsificationQuestion:
      "What pattern in a fictional case would make divided-attention overload a stronger explanation than sensory overload?",
  },
  {
    id: "interoceptive-prediction-error",
    code: "M-056",
    name: "Interoceptive prediction error",
    categories: ["Neuropsychological", "Computational"],
    definition:
      "Expected body states fail to match felt sensations, generating error signals interpreted as pathology or danger. The brain's internal models of heartbeat, breath, or gut signals misfire, producing distress without external threat.",
    studentExplanation:
      "Your body sends signals your brain did not expect, and the mismatch feels weird or scary.",
    symptoms: [
      "Surprise at heart rate changes during rest",
      "Difficulty trusting gut feelings as informative versus noisy",
      "Focus on subtle bodily changes others ignore",
      "Anxiety when internal sensations do not match predicted calm",
    ],
    assessments: [
      "Heartbeat detection task",
      "Interoceptive accuracy and confidence measures",
      "Body sensation attention questionnaire",
      "Prediction error interview during symptom episodes",
    ],
    computational:
      "Compare interoceptive prediction to afferent signal; error magnitude drives arousal and appraisal nodes.",
    evidence: "Open question",
    openQuestions: 4,
    clinicalRelevance:
      "Emerging framework for panic, anxiety, and functional somatic symptoms in teaching discussions.",
    neuropsychRelevance:
      "Insula and anterior cingulate integrate interoceptive prediction errors in computational psychiatry models.",
    exampleCase: "C-017 — Panic-like arousal on the bus",
    linkedCaseId: "case-017",
    commonConfusion:
      "Differs from physiological arousal misinterpretation because prediction error concerns model mismatch, not catastrophic appraisal of otherwise correctly detected arousal.",
    evidenceNotes:
      "Interoceptive inference models are active research areas with growing but not yet settled clinical application.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-017 (Panic-like arousal on the bus), this mechanism helps explain why the fictional student on a crowded bus, Riley notices a racing heart and shallow breathing, then becomes convinced something medical is happening.",
    falsificationQuestion:
      "What pattern in a fictional case would make physiological arousal misinterpretation a stronger explanation than interoceptive prediction error?",
  },
  {
    id: "psychomotor-slowing",
    code: "M-057",
    name: "Psychomotor slowing",
    categories: ["Neuropsychological"],
    definition:
      "Thought and movement execute at reduced speed, lengthening response latencies and visible motor delay. Initiation and execution of speech, gait, or manual tasks require extra effort and time.",
    studentExplanation:
      "Your body and mind feel like they are moving through molasses, so everything takes longer.",
    symptoms: [
      "Long pauses before answering simple questions",
      "Reduced gesturing and facial expressiveness",
      "Tasks physically taking longer than peers",
      "Subjective heaviness in limbs during morning hours",
    ],
    assessments: [
      "Timed motor task battery",
      "Speech latency measurement",
      "Finger tapping test",
      "Observed psychomotor retardation rating",
    ],
    computational:
      "Apply global speed factor scaling action execution latency and thought production rate.",
    evidence: "Measurement-linked",
    openQuestions: 5,
    clinicalRelevance:
      "Melancholic depression marker and side effect profile in psychopharmacology education.",
    neuropsychRelevance:
      "Basal ganglia and dopamine motor circuits mediate psychomotor speed on neuropsych batteries.",
    exampleCase: "Browse the fictional case library in the Formulation Arena.",
    commonConfusion:
      "Differs from task-initiation failure because psychomotor slowing is uniform execution delay, not motivational block at the start node.",
    evidenceNotes:
      "Psychomotor retardation ratings and motor timing tasks are taught in depression assessment modules.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In fictional student cases, your body and mind feel like they are moving through molasses, so everything takes longer.",
    falsificationQuestion:
      "What pattern in a fictional case would make task-initiation failure a stronger explanation than psychomotor slowing?",
  },
  {
    id: "executive-fatigue",
    code: "M-058",
    name: "Executive fatigue",
    categories: ["Neuropsychological", "Cognitive"],
    definition:
      "Planning, inhibition, and flexible updating degrade after sustained executive demand or sleep loss. Errors cluster on tasks requiring working memory and set-shifting rather than on automatic routines.",
    studentExplanation:
      "After a day of hard decisions, your ability to plan and stop bad impulses wears out faster than usual.",
    symptoms: [
      "Impulsive purchases after cognitively demanding workdays",
      "Difficulty organizing tomorrow's schedule in the evening",
      "Increased perseveration on executive tasks late in session",
      "Reliance on habits when executive tasks feel impossible",
    ],
    assessments: [
      "Trail Making Test part B decline",
      "Executive function battery with repeated administration",
      "Daily executive demand and error correlation log",
      "Sleep quality interaction with executive performance",
    ],
    computational:
      "Track separate executive resource pool depleted by control operations, affecting inhibition and switching success rates.",
    evidence: "Literature-supported",
    openQuestions: 3,
    clinicalRelevance:
      "Explains evening symptom worsening and post-stress poor judgment in case discussions.",
    neuropsychRelevance:
      "Dorsolateral prefrontal function shows time-on-task decrements on executive neuropsych measures.",
    exampleCase: "Browse the fictional case library in the Formulation Arena.",
    commonConfusion:
      "Differs from cognitive control failure because executive fatigue is depletion after sustained demand, not single-trial inhibition breakdown.",
    evidenceNotes:
      "Executive function test batteries document fatigue effects in neuropsychology training clinics.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In fictional student cases, after a day of hard decisions, your ability to plan and stop bad impulses wears out faster than usual.",
    falsificationQuestion:
      "What pattern in a fictional case would make cognitive control failure a stronger explanation than executive fatigue?",
  },
  {
    id: "divided-attention-overload",
    code: "M-059",
    name: "Divided-attention overload",
    categories: ["Neuropsychological", "Cognitive"],
    definition:
      "Attempting to monitor or perform multiple concurrent tasks exceeds attentional capacity, causing omissions and errors across all channels. Neither task receives sufficient resources, unlike strategic prioritization of one over another.",
    studentExplanation:
      "Trying to listen to a lecture and text at the same time means you miss both.",
    symptoms: [
      "Missing key points while multitasking during meetings",
      "Carrying on conversation while cooking and burning food",
      "Feeling frazzled when phone notifications interrupt focused work",
      "Performance drops when unexpected dual demands arise",
    ],
    assessments: [
      "Dual-task paradigm performance",
      "Divided attention test battery",
      "Multitasking cost calculation",
      "Real-world dual demand error log",
    ],
    computational:
      "Split limited attention budget across tasks; performance on each proportional to allocation with steep penalty when sum exceeds budget.",
    evidence: "Measurement-linked",
    openQuestions: 4,
    clinicalRelevance: "Relevant to ADHD, concussion, and workplace cognitive demand formulations.",
    neuropsychRelevance:
      "Frontoparietal networks support dual-task coordination with measurable cost on standardized tests.",
    exampleCase: "C-021 — Sensory overload in open office",
    linkedCaseId: "case-021",
    commonConfusion:
      "Differs from working-memory overload because divided attention involves parallel task monitoring, not holding items in a single-task buffer.",
    evidenceNotes:
      "Dual-task paradigms are foundational demonstrations in attention chapters of cognitive psychology texts.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In C-021 (Sensory overload in open office), this mechanism helps explain why the fictional student in a noisy open-office study space, Avery wears headphones yet still feels bombarded by keyboard clicks and conversations.",
    falsificationQuestion:
      "What pattern in a fictional case would make working-memory overload a stronger explanation than divided-attention overload?",
  },
  {
    id: "stress-related-memory-disruption",
    code: "M-060",
    name: "Stress-related memory disruption",
    categories: ["Neuropsychological", "Cognitive"],
    definition:
      "Acute or chronic stress impairs encoding and retrieval, producing gaps, intrusions, or disorganized narrative recall. Stress hormones and amygdala activation shift memory systems toward sensory fragments over coherent episodic records.",
    studentExplanation:
      "During or after intense stress, memories get fuzzy, jumbled, or stuck as vivid flashes instead of clear stories.",
    symptoms: [
      "Blanking on exam material despite prior study",
      "Fragmented recall of emotionally intense arguments",
      "Intrusive sensory images without sequential narrative",
      "Difficulty retrieving words under evaluative pressure",
    ],
    assessments: [
      "Stressful learning and recall paradigm",
      "Cortisol sampling with memory test",
      "Trauma narrative coherence coding",
      "Exam performance under stress comparison",
    ],
    computational:
      "Modulate hippocampal encoding gain downward and amygdala sensory trace gain upward when stress input exceeds threshold.",
    evidence: "Literature-supported",
    openQuestions: 5,
    clinicalRelevance:
      "Explains trauma memory fragmentation and test anxiety performance gaps in clinical teaching.",
    neuropsychRelevance:
      "Glucocorticoid effects on hippocampal consolidation produce stress-dependent memory curves.",
    exampleCase: "Browse the fictional case library in the Formulation Arena.",
    commonConfusion:
      "Differs from overgeneral autobiographical memory because stress disruption impairs encoding and retrieval quality, not preference for categoric summaries.",
    evidenceNotes:
      "Stress effects on memory are extensively documented in biological psychology and trauma research curricula.",
    sourceGuide:
      "Topic coverage informed by open psychology OER outlines (OpenStax Psychology, Noba modules, LibreTexts psychology); wording is original to Open Mechanism Lab.",
    safetyNote: "Educational model only — not clinical prediction.",
    notes: [
      {
        author: "Editorial note",
        text: "Use this entry to practice naming observations, mechanisms, and falsifiers — not to infer diagnosis or treatment.",
      },
    ],
    fictionalCaseExample:
      "In fictional student cases, during or after intense stress, memories get fuzzy, jumbled, or stuck as vivid flashes instead of clear stories.",
    falsificationQuestion:
      "What pattern in a fictional case would make overgeneral autobiographical memory a stronger explanation than stress-related memory disruption?",
  },
];
