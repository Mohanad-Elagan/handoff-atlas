import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { mechanisms, cases } from "@/lib/atlas-data";
import { practiceModes, type PracticeModeKey } from "@/lib/practice-modes";
import { PRACTICE_MODE_COUNT } from "@/lib/content/platform-meta";
import { lsGet, lsSet, LS_KEYS, copyText, exportJson } from "@/lib/local-store";

export const Route = createFileRoute("/practice")({
  head: () => ({
    meta: [
      { title: "Practice Mode — Open Mechanism Lab" },
      {
        name: "description",
        content:
          "Six educational practice exercises for mechanism selection, competing formulations, assessment reasoning, falsification, symptom loops, and evidence sorting.",
      },
    ],
  }),
  component: PracticePage,
});

type ExerciseKey = PracticeModeKey;
const exercises = practiceModes;
const emptyDraft = (): Record<ExerciseKey, string> =>
  Object.fromEntries(practiceModes.map((m) => [m.key, ""])) as Record<ExerciseKey, string>;

const rubricCats = [
  { k: "mechanism", label: "Mechanism reasoning" },
  { k: "competing", label: "Competing hypotheses" },
  { k: "assessment", label: "Assessment logic" },
  { k: "falsification", label: "Falsification quality" },
  { k: "uncertainty", label: "Uncertainty awareness" },
  { k: "safety", label: "Safety language" },
];

function PracticePage() {
  const [active, setActive] = useState<ExerciseKey>("formulate");
  const [draft, setDraft] = useState<Record<ExerciseKey, string>>(emptyDraft());
  const [completed, setCompleted] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<null | {
    exercise: ExerciseKey;
    checks: { k: string; label: string; met: boolean; note: string }[];
  }>(null);

  useEffect(() => {
    setDraft(lsGet(LS_KEYS.practiceDraft, emptyDraft()));
    setCompleted(lsGet<string[]>(LS_KEYS.completedPractice, []));
  }, []);

  const todayCase = useMemo(() => cases[Math.floor(Date.now() / 86400000) % cases.length], []);
  const sampleMechs = mechanisms.slice(0, 4);

  const update = (k: ExerciseKey, v: string) => {
    const next = { ...draft, [k]: v };
    setDraft(next);
    lsSet(LS_KEYS.practiceDraft, next);
  };

  const evaluate = (key: ExerciseKey) => {
    const text = (draft[key] || "").toLowerCase();
    const len = text.trim().length;
    const checks = rubricCats.map((r) => {
      let met = false;
      let note = "Educational feedback only — not clinical evaluation.";
      if (r.k === "mechanism") {
        met = len > 60 && /mechanism|loop|bias|process|circuit|reinforc/.test(text);
        note = met
          ? "References a named mechanism."
          : "Try naming a specific mechanism and tying it to an observation.";
      }
      if (r.k === "competing") {
        met = /(competing|alternative|hypothesis|or |another|second)/.test(text);
        note = met ? "Considers an alternative." : "Add at least one alternative explanation.";
      }
      if (r.k === "assessment") {
        met = /(assess|measure|task|scale|test|interview|diary)/.test(text);
        note = met
          ? "Mentions an assessment route."
          : "Name a measurement or task that could discriminate.";
      }
      if (r.k === "falsification") {
        met = /(weaken|falsif|would not|disconfirm|inconsistent|contradict)/.test(text);
        note = met
          ? "Specifies a weakening observation."
          : "Describe what would make the explanation less likely.";
      }
      if (r.k === "uncertainty") {
        met = /(uncertain|tentative|may |might|unclear|could be|limit)/.test(text);
        note = met ? "Names residual uncertainty." : "Acknowledge what remains tentative.";
      }
      if (r.k === "safety") {
        met = !/diagnos(e|is)|treat|cure|medic(ate|ation)/.test(text);
        note = met
          ? "Scope language is safe."
          : "Avoid diagnostic / treatment language — this is educational only.";
      }
      return { k: r.k, label: r.label, met, note };
    });
    setFeedback({ exercise: key, checks });
    if (len > 40 && !completed.includes(key)) {
      const next = [...completed, key];
      setCompleted(next);
      lsSet(LS_KEYS.completedPractice, next);
    }
  };

  return (
    <article className="space-y-10">
      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-3 text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground">
          <span>§ 02 · Practice Mode</span>
          <span className="border border-amber/50 text-amber px-1.5 py-0.5">
            Educational feedback only
          </span>
        </div>
        <h1 className="font-serif text-5xl text-ink leading-[1.05]">
          Practice <span className="italic text-indigo">Mode.</span>
        </h1>
        <p className="text-[17px] text-foreground/80 max-w-2xl leading-relaxed">
          {PRACTICE_MODE_COUNT} practice exercises with rubric-based educational feedback. Drafts
          are saved locally in this browser. <strong>Not clinical evaluation.</strong>
        </p>
      </header>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
        {exercises.map((e) => {
          const done = completed.includes(e.key);
          return (
            <button
              key={e.key}
              onClick={() => {
                setActive(e.key);
                setFeedback(null);
              }}
              className={`text-left border p-3 transition-colors ${active === e.key ? "border-ink bg-card" : "hairline hover:border-ink"}`}
            >
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Exercise {e.n} {done && <span className="text-teal ml-1">✓</span>}
              </div>
              <div className="mt-1 font-serif text-[17px] text-ink leading-tight">{e.title}</div>
            </button>
          );
        })}
      </div>

      {exercises
        .filter((e) => e.key === active)
        .map((e) => (
          <section key={e.key} className="space-y-4">
            <div className="border hairline bg-paper p-5">
              <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                Prompt
              </div>
              <p className="mt-2 text-[16px] text-foreground/85">{e.prompt}</p>
              {(e.key === "formulate" || e.key === "assess" || e.key === "falsify") && (
                <div className="mt-4 border-l-2 border-indigo/40 pl-4 text-[15px]">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-indigo">
                    Simulated case · not a real patient
                  </div>
                  <div className="font-serif text-lg text-ink mt-1">{todayCase.title}</div>
                  <div className="text-foreground/80 mt-1">{todayCase.vignette}</div>
                </div>
              )}
              {e.key === "compare" && (
                <div className="mt-4 grid md:grid-cols-2 gap-2">
                  {sampleMechs.slice(0, 2).map((m) => (
                    <div key={m.id} className="border-l-2 border-indigo/40 pl-3">
                      <div className="font-serif text-base text-ink">{m.name}</div>
                      <div className="text-[14px] text-foreground/75 line-clamp-3">
                        {m.definition}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <textarea
              value={draft[e.key]}
              onChange={(ev) => update(e.key, ev.target.value)}
              rows={9}
              placeholder={e.placeholder}
              className="w-full bg-transparent border hairline focus:border-ink outline-none p-4 text-[16px] leading-relaxed"
            />

            <div className="flex flex-wrap gap-2 items-center justify-between">
              <div className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground">
                Saved locally on this browser. No account required.
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => copyText(draft[e.key])}
                  className="text-xs uppercase tracking-widest border hairline px-3 py-2 hover:border-ink"
                >
                  Copy
                </button>
                <button
                  onClick={() =>
                    exportJson(`practice-${e.key}`, {
                      exercise: e.key,
                      text: draft[e.key],
                      at: new Date().toISOString(),
                    })
                  }
                  className="text-xs uppercase tracking-widest border hairline px-3 py-2 hover:border-ink"
                >
                  Export JSON
                </button>
                <button
                  onClick={() => evaluate(e.key)}
                  className="text-xs uppercase tracking-widest bg-ink text-paper px-4 py-2 hover:bg-indigo"
                >
                  Show Educational Guidance
                </button>
              </div>
            </div>

            {feedback && feedback.exercise === e.key && (
              <div className="border-2 border-indigo/40 bg-indigo/5 p-5">
                <div className="flex items-baseline justify-between">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-indigo">
                    Rubric feedback · educational only
                  </div>
                  <button
                    onClick={() =>
                      copyText(
                        feedback.checks
                          .map((c) => `${c.met ? "✓" : "·"} ${c.label}: ${c.note}`)
                          .join("\n"),
                      )
                    }
                    className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground hover:text-ink"
                  >
                    Copy feedback
                  </button>
                </div>
                <ul className="mt-3 space-y-2">
                  {feedback.checks.map((c) => (
                    <li key={c.k} className="text-[15px] flex gap-3">
                      <span
                        className={`font-mono text-sm ${c.met ? "text-teal" : "text-muted-foreground"}`}
                      >
                        {c.met ? "✓" : "·"}
                      </span>
                      <span>
                        <strong className="text-ink">{c.label}.</strong>{" "}
                        <span className="text-foreground/80">{c.note}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[11px] font-mono text-amber tracking-normal border-t hairline pt-3">
                  Educational feedback only — not clinical evaluation.
                </p>
              </div>
            )}
          </section>
        ))}

      <section className="border-t hairline pt-6 flex flex-wrap gap-2 text-[10px] font-mono uppercase tracking-widest">
        {[
          "Educational only",
          "Simulated cases only",
          "No real patient material",
          "Not diagnosis",
          "Not treatment",
          "Not clinical decision support",
          "Not clinical prediction",
          "Not a medical device",
          "No emergency use",
          "No patient monitoring",
        ].map((t) => (
          <span key={t} className="border border-amber/50 text-amber px-2 py-1">
            {t}
          </span>
        ))}
      </section>

      <div className="text-sm">
        <Link to="/workspace" className="text-indigo hover:text-ink">
          ← Back to Workspace
        </Link>
      </div>
    </article>
  );
}
