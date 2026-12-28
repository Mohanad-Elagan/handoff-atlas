import { createFileRoute, Link } from "@tanstack/react-router";
import { lsGet, lsSet, LS_KEYS } from "@/lib/local-store";
import { useState, useEffect } from "react";

export const Route = createFileRoute("/levels")({
  head: () => ({
    meta: [
      { title: "Learning Levels — Open Mechanism Lab" },
      {
        name: "description",
        content:
          "Beginner, Intermediate, Advanced, and Educator levels for learning mechanism-based clinical reasoning.",
      },
    ],
  }),
  component: LevelsPage,
});

type LevelKey = "beginner" | "intermediate" | "advanced" | "educator";

const levels: {
  key: LevelKey;
  code: string;
  name: string;
  for: string;
  learn: string[];
  start: { label: string; to: string }[];
}[] = [
  {
    key: "beginner",
    code: "L1",
    name: "Beginner",
    for: "Students new to clinical psychology, neuropsychology, or psychopathology.",
    learn: [
      "Glossary of core terms",
      "Basic mechanisms",
      "Simple simulated cases",
      "Guided formulation examples",
      "A clear 'start here' path",
    ],
    start: [
      { label: "Browse the Atlas", to: "/atlas" },
      { label: "Open a simulated case", to: "/arena" },
      { label: "Try Practice Mode", to: "/practice" },
    ],
  },
  {
    key: "intermediate",
    code: "L2",
    name: "Intermediate",
    for: "Students who know basic psychology and neuroscience.",
    learn: [
      "Competing formulations",
      "Assessment reasoning",
      "Mechanism comparisons",
      "Falsification tests",
    ],
    start: [
      { label: "Compare formulations in Arena", to: "/arena" },
      { label: "Practice falsification", to: "/practice" },
      { label: "Evidence Standards", to: "/evidence" },
    ],
  },
  {
    key: "advanced",
    code: "L3",
    name: "Advanced",
    for: "Research assistants, upper-level students, and graduate students.",
    learn: [
      "Computational interpretations",
      "Symptom-loop models",
      "Mechanism graphs",
      "Evidence standards",
    ],
    start: [
      { label: "Open Graph Explorer", to: "/graph" },
      { label: "Build a symptom loop", to: "/loops" },
      { label: "Follow a Learning Path", to: "/learning-paths" },
    ],
  },
  {
    key: "educator",
    code: "L4",
    name: "Educator / Instructor",
    for: "Instructors and mentors.",
    learn: [
      "Assignment ideas",
      "Rubric templates",
      "Evidence standards",
      "Draft quality checklist",
    ],
    start: [
      { label: "Evidence Standards", to: "/evidence" },
      { label: "Open the local draft tool", to: "/submit" },
      { label: "Read Ethics & Scope", to: "/ethics" },
    ],
  },
];

function LevelsPage() {
  const [selected, setSelected] = useState<LevelKey>("beginner");
  useEffect(() => {
    setSelected(lsGet<LevelKey>(LS_KEYS.workspaceLevel, "beginner"));
  }, []);
  const choose = (k: LevelKey) => {
    setSelected(k);
    lsSet(LS_KEYS.workspaceLevel, k);
  };

  return (
    <article className="space-y-10 max-w-4xl">
      <header className="space-y-3">
        <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground">
          § L · Learning Levels
        </div>
        <h1 className="font-serif text-5xl text-ink leading-[1.05]">
          Learning <span className="italic text-indigo">Levels</span>
        </h1>
        <p className="text-[17px] text-foreground/80 max-w-2xl leading-relaxed">
          Pick the level that matches where you are. Your choice is saved locally on this browser
          and used to personalize your Workspace. No account required.
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-4">
        {levels.map((l) => {
          const active = selected === l.key;
          return (
            <div
              key={l.key}
              className={`border hairline p-5 bg-card transition-colors ${active ? "border-ink" : ""}`}
            >
              <div className="flex items-baseline justify-between font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                <span>{l.code}</span>
                {active && <span className="text-indigo">your level</span>}
              </div>
              <h2 className="mt-2 font-serif text-2xl text-ink">{l.name}</h2>
              <p className="mt-2 text-[15px] text-foreground/80">{l.for}</p>
              <div className="mt-4 text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                What you learn
              </div>
              <ul className="mt-1 list-disc pl-5 text-[15px] text-foreground/85 space-y-1">
                {l.learn.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <div className="mt-4 text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                Start here
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {l.start.map((s) => (
                  <Link
                    key={s.to + s.label}
                    to={s.to}
                    className="text-xs border hairline px-3 py-1.5 hover:border-ink"
                  >
                    {s.label} →
                  </Link>
                ))}
              </div>
              <button
                type="button"
                onClick={() => choose(l.key)}
                className={`mt-4 text-xs uppercase tracking-widest px-4 py-2 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo ${active ? "bg-ink text-paper" : "border hairline hover:border-ink"}`}
              >
                {active ? "Selected" : `Start as ${l.name}`}
              </button>
            </div>
          );
        })}
      </div>

      <p className="text-xs text-muted-foreground italic">
        Saved locally on this browser. No account required.
      </p>
    </article>
  );
}
