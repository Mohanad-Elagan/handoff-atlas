export interface GlossaryEntry {
  id: string;
  term: string;
  definition: string;
  relatedTerms: string[];
}
export const glossaryEntries: GlossaryEntry[] = [
  {
    id: "case-formulation",
    term: "Case formulation",
    definition:
      "An organized story that links a person's symptoms, triggers, and maintaining processes into one testable explanation. Good formulations name what started the problem and what keeps it going, without jumping straight to a diagnosis label.",
    relatedTerms: ["Falsification", "Assessment reasoning", "Functional impairment"],
  },
  {
    id: "mechanism",
    term: "Mechanism",
    definition:
      "A repeating process that helps explain why a symptom or behavior keeps happening. Mechanisms describe how thoughts, feelings, body states, and actions influence each other over time.",
    relatedTerms: ["Assessment reasoning", "Functional impairment", "Symptom loop"],
  },
  {
    id: "competing-hypothesis",
    term: "Competing hypothesis",
    definition:
      "A plausible alternative explanation you hold alongside your leading idea about what is driving symptoms. Comparing competing hypotheses keeps you from locking onto the first story that sounds convincing.",
    relatedTerms: ["Functional impairment", "Symptom loop", "Reinforcement"],
  },
  {
    id: "falsification",
    term: "Falsification",
    definition:
      "The practice of looking for evidence that could prove your current explanation wrong. Strong reasoning asks what you would expect to see if your hypothesis were incorrect.",
    relatedTerms: ["Symptom loop", "Reinforcement", "Avoidance"],
  },
  {
    id: "assessment-reasoning",
    term: "Assessment reasoning",
    definition:
      "The step-by-step thinking used to gather clues, weigh them, and update your formulation. It connects observations from a case to specific mechanisms rather than treating symptoms as random facts.",
    relatedTerms: ["Reinforcement", "Avoidance", "Safety behavior"],
  },
  {
    id: "functional-impairment",
    term: "Functional impairment",
    definition:
      "Difficulty carrying out everyday roles such as school, work, relationships, or self-care because of symptoms. Impairment shows where a problem actually matters in a person's life, not just how it feels.",
    relatedTerms: ["Avoidance", "Safety behavior", "Cognitive control"],
  },
  {
    id: "symptom-loop",
    term: "Symptom loop",
    definition:
      "A cycle in which one symptom or behavior triggers the next step and eventually feeds back to strengthen the original problem. Loops explain persistence better than one-time causes alone.",
    relatedTerms: ["Safety behavior", "Cognitive control", "Working memory"],
  },
  {
    id: "reinforcement",
    term: "Reinforcement",
    definition:
      "A learning process in which a behavior becomes more likely because it is followed by a consequence that increases its future probability. In formulation work, reinforcement often explains why coping habits stick around.",
    relatedTerms: ["Cognitive control", "Working memory", "Executive function"],
  },
  {
    id: "avoidance",
    term: "Avoidance",
    definition:
      "Staying away from people, places, thoughts, or sensations that feel threatening or uncomfortable. Avoidance can lower distress quickly but often prevents learning that the feared situation was manageable.",
    relatedTerms: ["Working memory", "Executive function", "Attentional bias"],
  },
  {
    id: "safety-behavior",
    term: "Safety behavior",
    definition:
      "A precaution or ritual used to prevent feared harm or reduce anxiety during a stressful situation. Safety behaviors can feel helpful in the moment while quietly keeping threat beliefs from being tested.",
    relatedTerms: ["Executive function", "Attentional bias", "Uncertainty"],
  },
  {
    id: "cognitive-control",
    term: "Cognitive control",
    definition:
      "The ability to guide attention, inhibit impulses, and align actions with goals instead of habits or urges. When cognitive control is strained, people may react automatically even when they know a calmer response would work better.",
    relatedTerms: ["Attentional bias", "Uncertainty", "Interoception"],
  },
  {
    id: "working-memory",
    term: "Working memory",
    definition:
      "The mental workspace that briefly holds and manipulates information while you think, calculate, or follow instructions. Overload here makes complex tasks feel scattered and easy to abandon.",
    relatedTerms: ["Uncertainty", "Interoception", "Hypervigilance"],
  },
  {
    id: "executive-function",
    term: "Executive function",
    definition:
      "A set of higher-level skills—including planning, organizing, initiating tasks, and monitoring progress—that coordinate everyday behavior. Executive weaknesses can look like procrastination when the real bottleneck is sequencing and follow-through.",
    relatedTerms: ["Interoception", "Hypervigilance", "Reward blunting"],
  },
  {
    id: "attentional-bias",
    term: "Attentional bias",
    definition:
      "A tendency to notice or dwell on certain types of information, such as threat cues or personal flaws, more than neutral details. Biased attention can make the world seem more dangerous or discouraging than balanced evidence would suggest.",
    relatedTerms: ["Hypervigilance", "Reward blunting", "Rumination"],
  },
  {
    id: "uncertainty",
    term: "Uncertainty",
    definition:
      "The subjective experience of not knowing an outcome, cause, or meaning with confidence. High intolerance of uncertainty can push people toward reassurance, checking, or avoidance to regain a feeling of control.",
    relatedTerms: ["Reward blunting", "Rumination", "Emotion regulation"],
  },
  {
    id: "interoception",
    term: "Interoception",
    definition:
      "Awareness of internal body signals such as heartbeat, breathing, muscle tension, and gut sensations. Misreading these signals can turn normal arousal into panic or health worry.",
    relatedTerms: ["Rumination", "Emotion regulation", "Stress appraisal"],
  },
  {
    id: "hypervigilance",
    term: "Hypervigilance",
    definition:
      "A sustained state of scanning the environment for danger or social threat. Hypervigilance drains attention and can make neutral situations feel loaded with risk.",
    relatedTerms: ["Emotion regulation", "Stress appraisal", "Operant conditioning"],
  },
  {
    id: "reward-blunting",
    term: "Reward blunting",
    definition:
      "Reduced pleasure or motivation in response to activities that used to feel rewarding. When rewards feel flat, effort toward goals drops even if the person still values them intellectually.",
    relatedTerms: ["Stress appraisal", "Operant conditioning", "Classical conditioning"],
  },
  {
    id: "rumination",
    term: "Rumination",
    definition:
      "Repetitive, passive focus on distress and its causes without moving toward problem solving. Rumination feels like thinking things through but often deepens low mood and helplessness.",
    relatedTerms: ["Operant conditioning", "Classical conditioning", "Source monitoring"],
  },
  {
    id: "emotion-regulation",
    term: "Emotion regulation",
    definition:
      "Strategies for influencing which emotions arise, how intense they are, and how they guide behavior. Difficulty regulating emotion does not mean someone lacks feeling—it means shifts in feeling are hard to manage adaptively.",
    relatedTerms: ["Classical conditioning", "Source monitoring", "Cognitive rigidity"],
  },
  {
    id: "stress-appraisal",
    term: "Stress appraisal",
    definition:
      "The judgment about whether a situation is threatening, challenging, or manageable and whether you have the resources to cope. Appraisal shapes physiological arousal and behavior as much as the event itself.",
    relatedTerms: ["Source monitoring", "Cognitive rigidity", "Social comparison"],
  },
  {
    id: "operant-conditioning",
    term: "Operant conditioning",
    definition:
      "Learning through consequences in which behaviors are strengthened or weakened by what follows them. Formulations often map escape, checking, or withdrawal as behaviors maintained by reinforcement.",
    relatedTerms: ["Cognitive rigidity", "Social comparison", "Rejection sensitivity"],
  },
  {
    id: "classical-conditioning",
    term: "Classical conditioning",
    definition:
      "Learning in which a neutral cue becomes linked to an automatic emotional or physiological response after repeated pairing. Conditioned cues can trigger anxiety or craving even when the original danger is absent.",
    relatedTerms: ["Social comparison", "Rejection sensitivity", "Sleep-circadian disruption"],
  },
  {
    id: "source-monitoring",
    term: "Source monitoring",
    definition:
      "The process of remembering where a memory or belief came from—perception, imagination, rumor, or worry. Source-monitoring errors can make intrusive thoughts feel like memories or facts.",
    relatedTerms: ["Rejection sensitivity", "Sleep-circadian disruption", "Protective factors"],
  },
  {
    id: "cognitive-rigidity",
    term: "Cognitive rigidity",
    definition:
      "Difficulty shifting beliefs, rules, or strategies when new information appears. Rigidity keeps symptom loops running because alternative explanations rarely get a fair hearing.",
    relatedTerms: ["Sleep-circadian disruption", "Protective factors", "Alternative explanation"],
  },
  {
    id: "social-comparison",
    term: "Social comparison",
    definition:
      "Evaluating yourself relative to others on status, ability, or belonging. Upward comparisons can fuel inadequacy; downward comparisons may bring brief relief but rarely build durable self-worth.",
    relatedTerms: ["Protective factors", "Alternative explanation", "Negative reinforcement"],
  },
  {
    id: "rejection-sensitivity",
    term: "Rejection sensitivity",
    definition:
      "Heightened expectation and perception of social rejection, often with strong emotional reactions to ambiguous cues. A neutral delay in a text reply, for example, may be read as proof of disapproval.",
    relatedTerms: ["Alternative explanation", "Negative reinforcement", "Positive reinforcement"],
  },
  {
    id: "sleep-circadian-disruption",
    term: "Sleep-circadian disruption",
    definition:
      "Problems with sleep quantity, quality, or timing that disturb daytime alertness and mood regulation. Poor sleep amplifies threat processing and makes emotion control more fragile.",
    relatedTerms: ["Negative reinforcement", "Positive reinforcement", "Behavioral activation"],
  },
  {
    id: "protective-factors",
    term: "Protective factors",
    definition:
      "Conditions or strengths that buffer against worsening symptoms or help recovery, such as supportive relationships or stable routines. Formulations should note what is going right, not only what is going wrong.",
    relatedTerms: ["Positive reinforcement", "Behavioral activation", "Distress intolerance"],
  },
  {
    id: "alternative-explanation",
    term: "Alternative explanation",
    definition:
      "Another credible account for the same observation besides your preferred hypothesis. Keeping alternatives visible reduces confirmation bias during case reasoning.",
    relatedTerms: ["Behavioral activation", "Distress intolerance", "Experiential avoidance"],
  },
  {
    id: "negative-reinforcement",
    term: "Negative reinforcement",
    definition:
      "Strengthening of a behavior because it removes or postpones an unpleasant state, such as anxiety or guilt. Escape and avoidance are classic examples because relief reinforces the exit response.",
    relatedTerms: ["Distress intolerance", "Experiential avoidance", "Safety signal"],
  },
  {
    id: "positive-reinforcement",
    term: "Positive reinforcement",
    definition:
      "Strengthening of a behavior because it is followed by a desirable outcome or reward. Even small social approval or brief distraction can reinforce habits that maintain symptoms.",
    relatedTerms: ["Experiential avoidance", "Safety signal", "Threat monitoring"],
  },
  {
    id: "behavioral-activation",
    term: "Behavioral activation",
    definition:
      "Increasing engagement in valued activities to counter withdrawal and low mood. The mechanism assumes action can shift mood and cognition, not only the reverse.",
    relatedTerms: ["Safety signal", "Threat monitoring", "Interpretation bias"],
  },
  {
    id: "distress-intolerance",
    term: "Distress intolerance",
    definition:
      "Low tolerance for uncomfortable emotional states, leading to rapid efforts to escape or numb them. Short relief trades against longer-term learning that distress can rise and fall on its own.",
    relatedTerms: ["Threat monitoring", "Interpretation bias", "Attention narrowing"],
  },
  {
    id: "experiential-avoidance",
    term: "Experiential avoidance",
    definition:
      "Persistent attempts to avoid thoughts, feelings, or bodily sensations even when doing so narrows life. The more a person struggles against inner experience, the more it can dominate attention.",
    relatedTerms: ["Interpretation bias", "Attention narrowing", "Set shifting"],
  },
  {
    id: "safety-signal",
    term: "Safety signal",
    definition:
      "A cue or object interpreted as proof that danger has passed or will not occur. Relying on safety signals can block discovery that the situation was safe enough without them.",
    relatedTerms: ["Attention narrowing", "Set shifting", "Prospective memory"],
  },
  {
    id: "threat-monitoring",
    term: "Threat monitoring",
    definition:
      "Ongoing surveillance for signs of harm, failure, or social judgment. Threat monitoring narrows attention to danger cues and away from neutral or positive information.",
    relatedTerms: ["Set shifting", "Prospective memory", "Autobiographical memory"],
  },
  {
    id: "interpretation-bias",
    term: "Interpretation bias",
    definition:
      "A habit of assigning threatening or negative meaning to ambiguous events. The same neutral facial expression, for example, may be read as anger rather than fatigue.",
    relatedTerms: ["Prospective memory", "Autobiographical memory", "Metacognition"],
  },
  {
    id: "attention-narrowing",
    term: "Attention narrowing",
    definition:
      "Shrinking of attentional focus under stress so only the most salient cue—often threat—gets processed. Narrowing helps in emergencies but harms flexible problem solving in everyday life.",
    relatedTerms: ["Autobiographical memory", "Metacognition", "Affective forecasting"],
  },
  {
    id: "set-shifting",
    term: "Set shifting",
    definition:
      "The ability to switch mental sets or rules when task demands change. Impaired set shifting shows up as getting stuck in one strategy even after it stops working.",
    relatedTerms: ["Metacognition", "Affective forecasting", "Physiological arousal"],
  },
  {
    id: "prospective-memory",
    term: "Prospective memory",
    definition:
      "Remembering to carry out an intended action in the future, such as submitting an assignment on time. Failures here look like forgetfulness but can reflect overload or avoidance of the task.",
    relatedTerms: ["Affective forecasting", "Physiological arousal", "Habit loop"],
  },
  {
    id: "autobiographical-memory",
    term: "Autobiographical memory",
    definition:
      "Memory for personal life events and the meanings attached to them. Overgeneral or negatively biased autobiographical recall can reinforce hopelessness about change.",
    relatedTerms: ["Physiological arousal", "Habit loop", "Context cue"],
  },
  {
    id: "metacognition",
    term: "Metacognition",
    definition:
      "Thinking about your own thinking—how confident you are, what strategies you use, and whether thoughts are helpful. Metacognitive beliefs about worry or rumination can keep those cycles going.",
    relatedTerms: ["Habit loop", "Context cue", "Generalization"],
  },
  {
    id: "affective-forecasting",
    term: "Affective forecasting",
    definition:
      "Predicting how you will feel in future situations, often with systematic errors in intensity or duration. Overestimating future distress can drive avoidance of manageable challenges.",
    relatedTerms: ["Context cue", "Generalization", "Discrimination learning"],
  },
  {
    id: "physiological-arousal",
    term: "Physiological arousal",
    definition:
      "Bodily activation involving heart rate, breathing, muscle tension, and stress hormones. Arousal becomes clinically relevant when it is mislabeled as catastrophe or disease.",
    relatedTerms: ["Generalization", "Discrimination learning", "Extinction"],
  },
  {
    id: "habit-loop",
    term: "Habit loop",
    definition:
      "A repeating sequence of cue, routine, and outcome that runs with less deliberate control over time. Habit loops explain why behaviors persist after their original purpose fades.",
    relatedTerms: ["Discrimination learning", "Extinction", "Approach-avoidance conflict"],
  },
  {
    id: "context-cue",
    term: "Context cue",
    definition:
      "A setting, time, person, or sensation that triggers a learned response. Context cues explain why symptoms flare in specific places even when global stress is low.",
    relatedTerms: ["Extinction", "Approach-avoidance conflict", "Cognitive load"],
  },
  {
    id: "generalization",
    term: "Generalization",
    definition:
      "Spreading a learned response from one situation to similar ones, sometimes too broadly. Generalization turns a single bad experience into a rule about whole categories of events.",
    relatedTerms: ["Approach-avoidance conflict", "Cognitive load", "Divided attention"],
  },
  {
    id: "discrimination-learning",
    term: "Discrimination learning",
    definition:
      "Learning to respond differently to similar cues when only some truly predict danger or reward. Better discrimination means fewer false alarms and more precise coping.",
    relatedTerms: ["Cognitive load", "Divided attention", "Sensory gating"],
  },
  {
    id: "extinction",
    term: "Extinction",
    definition:
      "Gradual weakening of a learned response when the expected consequence stops occurring. Extinction is often uneven because old cues can temporarily bring the response back.",
    relatedTerms: ["Divided attention", "Sensory gating", "Feedback loop"],
  },
  {
    id: "approach-avoidance-conflict",
    term: "Approach-avoidance conflict",
    definition:
      "Being pulled toward a goal by reward while simultaneously pushed away by fear, shame, or effort costs. Conflicts like this stall action even when the person genuinely wants to move forward.",
    relatedTerms: ["Sensory gating", "Feedback loop", "Educational formulation weight"],
  },
  {
    id: "cognitive-load",
    term: "Cognitive load",
    definition:
      "The amount of mental effort required by tasks and information at once. High load makes people default to shortcuts, habits, and threat-biased judgments.",
    relatedTerms: ["Feedback loop", "Educational formulation weight", "Mechanism fingerprint"],
  },
  {
    id: "divided-attention",
    term: "Divided attention",
    definition:
      "Splitting attention across multiple tasks or streams of information at the same time. Divided attention raises errors and makes emotion regulation harder under pressure.",
    relatedTerms: [
      "Educational formulation weight",
      "Mechanism fingerprint",
      "Competing formulation",
    ],
  },
  {
    id: "sensory-gating",
    term: "Sensory gating",
    definition:
      "The nervous system's filtering of incoming sensory input so irrelevant noise is dampened. Weak gating can produce overwhelm in busy environments.",
    relatedTerms: ["Mechanism fingerprint", "Competing formulation", "Differential hypothesis"],
  },
  {
    id: "feedback-loop",
    term: "Feedback loop",
    definition:
      "A circular causal chain in which outputs from one step feed back to influence earlier steps. Feedback loops are the basic grammar of maintaining processes in formulations.",
    relatedTerms: ["Competing formulation", "Differential hypothesis", "Trigger map"],
  },
  {
    id: "educational-formulation-weight",
    term: "Educational formulation weight",
    definition:
      "A teaching score that reflects how strongly a mechanism is emphasized in a practice formulation, not a clinical severity rating. It helps learners see which processes the case was designed to highlight.",
    relatedTerms: ["Differential hypothesis", "Trigger map", "Time course"],
  },
  {
    id: "mechanism-fingerprint",
    term: "Mechanism fingerprint",
    definition:
      "A distinctive pattern of linked mechanisms that characterizes a case or formulation style. Fingerprints help compare cases and notice when two stories share the same engine underneath.",
    relatedTerms: ["Trigger map", "Time course", "Baseline functioning"],
  },
  {
    id: "competing-formulation",
    term: "Competing formulation",
    definition:
      "An alternate integrated account of the same case built from a different emphasis on triggers and loops. Juxtaposing formulations trains flexible reasoning instead of single-label thinking.",
    relatedTerms: ["Time course", "Baseline functioning", "Impairment gradient"],
  },
  {
    id: "differential-hypothesis",
    term: "Differential hypothesis",
    definition:
      "A hypothesis chosen specifically to distinguish between two or more competing explanations using discriminating evidence. The key question is which observation would support one story and weaken another.",
    relatedTerms: ["Baseline functioning", "Impairment gradient", "Mechanism graph"],
  },
  {
    id: "trigger-map",
    term: "Trigger map",
    definition:
      "A structured layout of situations, cues, and contexts that tend to start or worsen symptoms. Trigger maps make formulations concrete about when problems ignite.",
    relatedTerms: ["Impairment gradient", "Mechanism graph", "Edge weight"],
  },
  {
    id: "time-course",
    term: "Time course",
    definition:
      "How symptoms unfold across minutes, days, or months—including onset, peaks, and recovery. Time course separates acute spikes from chronic baselines and maintenance phases.",
    relatedTerms: ["Mechanism graph", "Edge weight", "Short-term relief"],
  },
  {
    id: "baseline-functioning",
    term: "Baseline functioning",
    definition:
      "A person's typical level of mood, energy, sleep, and role performance before a noticeable worsening period. Baseline anchors help judge how far current functioning has shifted.",
    relatedTerms: ["Edge weight", "Short-term relief", "Long-term impairment"],
  },
  {
    id: "impairment-gradient",
    term: "Impairment gradient",
    definition:
      "The pattern of how deeply symptoms disrupt different life domains, from mild friction to major incapacity. Gradients show whether impairment is global or concentrated in specific roles.",
    relatedTerms: ["Short-term relief", "Long-term impairment", "Assessment concept"],
  },
  {
    id: "mechanism-graph",
    term: "Mechanism graph",
    definition:
      "A network diagram linking mechanisms, symptoms, and contexts with directed relationships. Graphs make hidden maintaining paths visible at a glance.",
    relatedTerms: ["Long-term impairment", "Assessment concept", "Evidence badge"],
  },
  {
    id: "edge-weight",
    term: "Edge weight",
    definition:
      "A numeric or qualitative strength assigned to a link between two nodes in a mechanism graph. Heavier edges mark influences you judge as especially powerful in the loop.",
    relatedTerms: ["Assessment concept", "Evidence badge", "Literature-supported"],
  },
  {
    id: "short-term-relief",
    term: "Short-term relief",
    definition:
      "Immediate reduction in distress or tension after a behavior such as avoidance, checking, or reassurance. Relief is informative because it often reinforces the behavior that produced it.",
    relatedTerms: ["Evidence badge", "Literature-supported", "Measurement-linked"],
  },
  {
    id: "long-term-impairment",
    term: "Long-term impairment",
    definition:
      "Cumulative life costs that build when short-term coping strategies are repeated over weeks or months. Formulations track this tradeoff to explain why problems persist.",
    relatedTerms: ["Literature-supported", "Measurement-linked", "Open question"],
  },
  {
    id: "assessment-concept",
    term: "Assessment concept",
    definition:
      "A defined idea from psychological assessment—such as functional impairment or bias—that guides what to observe in a case. Concepts give shared vocabulary for evidence gathering in practice.",
    relatedTerms: ["Measurement-linked", "Open question", "Local draft"],
  },
  {
    id: "evidence-badge",
    term: "Evidence badge",
    definition:
      "A label indicating how strongly an atlas entry is backed by research, measurement, or remains an open question. Badges remind learners to match confidence to evidence quality.",
    relatedTerms: ["Open question", "Local draft", "Symptom trajectory"],
  },
  {
    id: "literature-supported",
    term: "Literature-supported",
    definition:
      "Marked when a mechanism or claim has grounding in published research summaries used for teaching. It signals stronger external support than anecdote alone.",
    relatedTerms: ["Local draft", "Symptom trajectory", "Loop template"],
  },
  {
    id: "measurement-linked",
    term: "Measurement-linked",
    definition:
      "Marked when a construct connects to instruments or behavioral indices students might encounter in methods courses. It highlights bridges between theory and operational measurement.",
    relatedTerms: ["Symptom trajectory", "Loop template", "Formulation arena"],
  },
  {
    id: "open-question",
    term: "Open question",
    definition:
      "Marked when evidence is mixed, emerging, or still debated in the educational sources. Open questions invite curiosity rather than false certainty.",
    relatedTerms: ["Loop template", "Formulation arena", "Practice mode"],
  },
  {
    id: "local-draft",
    term: "Local draft",
    definition:
      "A learner's in-progress formulation note stored for practice and revision. Drafts are working documents, not finalized clinical records.",
    relatedTerms: ["Formulation arena", "Practice mode", "Learning path"],
  },
  {
    id: "symptom-trajectory",
    term: "Symptom trajectory",
    definition:
      "The path of symptom severity and frequency over time, including relapses and partial recoveries. Trajectories help test whether a proposed mechanism fits the timing of change.",
    relatedTerms: ["Practice mode", "Learning path", "Coverage map"],
  },
  {
    id: "loop-template",
    term: "Loop template",
    definition:
      "A reusable diagram pattern showing common nodes and arrows in maintaining cycles. Templates speed practice while still requiring case-specific customization.",
    relatedTerms: ["Learning path", "Coverage map", "Glossary term"],
  },
  {
    id: "formulation-arena",
    term: "Formulation arena",
    definition:
      "A guided workspace where students assemble mechanisms, evidence, and competing stories for a fictional case. The arena scaffolds structured formulation without real-client risk.",
    relatedTerms: ["Coverage map", "Glossary term", "Neuropsychological mechanism"],
  },
  {
    id: "practice-mode",
    term: "Practice mode",
    definition:
      "A structured exercise format—such as matching, falsification drills, or graph building—focused on one reasoning skill. Modes break complex formulation into trainable slices.",
    relatedTerms: ["Glossary term", "Neuropsychological mechanism", "Social-evaluative threat"],
  },
  {
    id: "learning-path",
    term: "Learning path",
    definition:
      "An ordered sequence of atlas activities designed to build from basic vocabulary to integrated case reasoning. Paths help beginners know what to study next.",
    relatedTerms: [
      "Neuropsychological mechanism",
      "Social-evaluative threat",
      "Attachment activation",
    ],
  },
  {
    id: "coverage-map",
    term: "Coverage map",
    definition:
      "An overview of which undergraduate psychology topics the platform touches and how. It shows where mechanism practice connects to standard curriculum areas.",
    relatedTerms: ["Social-evaluative threat", "Attachment activation", "Conflict escalation"],
  },
  {
    id: "glossary-term",
    term: "Glossary term",
    definition:
      "A defined vocabulary entry students can reference while reading cases and mechanisms. Consistent terms reduce talking past each other during formulation discussion.",
    relatedTerms: ["Attachment activation", "Conflict escalation", "Isolation maintenance"],
  },
  {
    id: "neuropsychological-mechanism",
    term: "Neuropsychological mechanism",
    definition:
      "A maintaining process framed in terms of brain-behavior systems such as attention, memory, arousal, or executive control. These mechanisms link mental events to plausible cognitive neuroscience accounts at a student level.",
    relatedTerms: ["Conflict escalation", "Isolation maintenance", "Achievement pressure"],
  },
  {
    id: "social-evaluative-threat",
    term: "Social-evaluative threat",
    definition:
      "Stress arising when one's worth, competence, or belonging might be judged negatively by others. Evaluative threat amplifies performance anxiety and shame-sensitive loops.",
    relatedTerms: ["Isolation maintenance", "Achievement pressure", "Cognitive fatigue"],
  },
  {
    id: "attachment-activation",
    term: "Attachment activation",
    definition:
      "Heightened longing, protest, or clinging when separation, rejection, or inconsistent care cues trigger attachment concerns. Activation can override calm problem solving in close relationships.",
    relatedTerms: ["Achievement pressure", "Cognitive fatigue", "Decision paralysis"],
  },
  {
    id: "conflict-escalation",
    term: "Conflict escalation",
    definition:
      "A reciprocal cycle in which each party's defensive response intensifies the other's. Escalation transforms disagreements into battles over respect and safety.",
    relatedTerms: ["Cognitive fatigue", "Decision paralysis", "Task initiation"],
  },
  {
    id: "isolation-maintenance",
    term: "Isolation maintenance",
    definition:
      "Processes that keep social withdrawal going, such as shame, low energy, or fear of burdening others. Isolation reduces corrective social feedback that might challenge negative beliefs.",
    relatedTerms: ["Decision paralysis", "Task initiation", "Reassurance seeking"],
  },
  {
    id: "achievement-pressure",
    term: "Achievement pressure",
    definition:
      "Sustained stress from high standards, fear of failure, or identity tied to performance outcomes. Pressure loops pair perfectionism with procrastination or burnout.",
    relatedTerms: ["Task initiation", "Reassurance seeking", "Compulsive checking"],
  },
  {
    id: "cognitive-fatigue",
    term: "Cognitive fatigue",
    definition:
      "A state of depleted mental stamina after prolonged concentration or stress, slowing thinking and self-control. Fatigue makes default habits and avoidance more likely.",
    relatedTerms: ["Reassurance seeking", "Compulsive checking", "Intrusive salience"],
  },
  {
    id: "decision-paralysis",
    term: "Decision paralysis",
    definition:
      "Difficulty committing to a choice because options feel overwhelming or high stakes. Paralysis preserves short-term relief from regret at the cost of stalled goals.",
    relatedTerms: ["Compulsive checking", "Intrusive salience", "Shame amplification"],
  },
  {
    id: "task-initiation",
    term: "Task initiation",
    definition:
      "The act of starting a task despite competing urges to delay or escape. Initiation failures are often misread as laziness when executive or motivational blocks are in play.",
    relatedTerms: ["Intrusive salience", "Shame amplification", "Hostile attribution"],
  },
  {
    id: "reassurance-seeking",
    term: "Reassurance seeking",
    definition:
      "Repeatedly asking others—or oneself—for confirmation that a feared outcome will not occur. Brief certainty fades quickly, prompting another round of seeking.",
    relatedTerms: ["Shame amplification", "Hostile attribution", "Approval seeking"],
  },
  {
    id: "compulsive-checking",
    term: "Compulsive checking",
    definition:
      "Repeated verification behaviors performed to reduce doubt about harm, mistakes, or responsibility. Checking brings momentary relief but strengthens the doubt loop over time.",
    relatedTerms: ["Hostile attribution", "Approval seeking", "Behavioral shutdown"],
  },
  {
    id: "intrusive-salience",
    term: "Intrusive salience",
    definition:
      "Unwanted thoughts or images that grab attention disproportionately and feel sticky or important. Salience does not equal intent or truth, but it can feel commanding.",
    relatedTerms: ["Approval seeking", "Behavioral shutdown", "Stress reactivity"],
  },
  {
    id: "shame-amplification",
    term: "Shame amplification",
    definition:
      "A cycle in which shame triggers concealment or self-attack, which in turn deepens shame. Amplification turns a mistake into a global sense of being defective.",
    relatedTerms: ["Behavioral shutdown", "Stress reactivity", "Health psychology mechanism"],
  },
  {
    id: "hostile-attribution",
    term: "Hostile attribution",
    definition:
      "Interpreting ambiguous social behavior as intentionally harmful or disrespectful. Hostile attributions provoke defensive reactions that escalate conflict.",
    relatedTerms: ["Stress reactivity", "Health psychology mechanism", "Developmental context"],
  },
  {
    id: "approval-seeking",
    term: "Approval seeking",
    definition:
      "Organizing behavior around gaining validation or avoiding disapproval from others. Approval seeking can mute authentic choices and sustain anxiety in social settings.",
    relatedTerms: [],
  },
  {
    id: "behavioral-shutdown",
    term: "Behavioral shutdown",
    definition:
      "Marked reduction in activity, speech, or engagement across roles, often after prolonged stress or defeat. Shutdown conserves energy but cuts off sources of reinforcement and support.",
    relatedTerms: [],
  },
  {
    id: "stress-reactivity",
    term: "Stress reactivity",
    definition:
      "The intensity and recovery time of physiological and emotional responses to stressors. High reactivity means small hassles produce large, slow-to-fade arousal spikes.",
    relatedTerms: [],
  },
  {
    id: "health-psychology-mechanism",
    term: "Health psychology mechanism",
    definition:
      "A process explaining how beliefs, behaviors, and stress relate to physical symptoms or health habits in a biopsychosocial frame. Examples include symptom catastrophizing or adherence barriers.",
    relatedTerms: ["Case formulation", "Mechanism", "Competing hypothesis"],
  },
  {
    id: "developmental-context",
    term: "Developmental context",
    definition:
      "Early learning environments, attachment experiences, and life-stage demands that shape current vulnerabilities and strengths. Developmental context answers how patterns may have been learned over time.",
    relatedTerms: ["Mechanism", "Competing hypothesis", "Falsification"],
  },
  {
    id: "protective-routine",
    term: "Protective routine",
    definition:
      "A stable daily habit—such as regular sleep, exercise, or planning—that buffers stress and supports functioning. Routines are mechanisms of resilience when they are feasible and maintained.",
    relatedTerms: ["Competing hypothesis", "Falsification", "Assessment reasoning"],
  },
];
