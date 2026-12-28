import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { mechanisms, cases } from "@/lib/atlas-data";
import { learningPaths } from "@/lib/learning-paths-data";
import { lsGet, LS_KEYS } from "@/lib/local-store";

export const Route = createFileRoute("/workspace")({
  head: () => ({
    meta: [
      { title: "Workspace — Open Mechanism Lab" },
      {
        name: "description",
        content:
          "Your local student workspace: today's case, recent mechanisms, saved drafts, and recommended next steps.",
      },
    ],
  }),
  component: WorkspacePage,
});

function pickOfDay<T>(arr: T[]): T {
  const day = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
  return arr[day % arr.length];
}

function WorkspacePage() {
  const [level, setLevel] = useState<string>("beginner");
  const [recent, setRecent] = useState<string[]>([]);
  const [completed, setCompleted] = useState<string[]>([]);
  const [hasArenaDraft, setHasArenaDraft] = useState(false);
  const [hasLoopDraft, setHasLoopDraft] = useState(false);
  const [hasSubmitDraft, setHasSubmitDraft] = useState(false);

  useEffect(() => {
    setLevel(lsGet<string>(LS_KEYS.workspaceLevel, "beginner"));
    setRecent(lsGet<string[]>(LS_KEYS.recentMechanisms, []));
    setCompleted(lsGet<string[]>(LS_KEYS.completedPractice, []));
    setHasArenaDraft(!!lsGet<unknown>(LS_KEYS.arenaDraft, null));
    setHasLoopDraft(!!lsGet<unknown>(LS_KEYS.loopDraft, null));
    try {
      setHasSubmitDraft(
        typeof window !== "undefined" && !!window.localStorage.getItem(LS_KEYS.submitDraft),
      );
    } catch {
      setHasSubmitDraft(false);
    }
  }, []);

  const [randomCase, setRandomCase] = useState(() => pickOfDay(cases));
  const todayCase = pickOfDay(cases);
  const reviewMech = pickOfDay(mechanisms);
  const pickRandomCase = () => setRandomCase(cases[Math.floor(Math.random() * cases.length)]);
  const recentMechs = recent
    .map((id) => mechanisms.find((m) => m.id === id))
    .filter(Boolean)
    .slice(0, 4) as typeof mechanisms;

  const recommended =
    level === "beginner"
      ? { label: "Try Practice Mode: formulate a fictional case", to: "/practice" }
      : level === "intermediate"
        ? { label: "Compare two mechanisms in Practice Mode", to: "/practice" }
        : level === "advanced"
          ? { label: "Build a symptom loop in the Loop Builder", to: "/loops" }
          : { label: "Evidence Standards & rubric", to: "/evidence" };

  return (
    <article className="space-y-10">
      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-3 text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground">
          <span>§ 01 · Workspace</span>
          <span className="border border-indigo/40 text-indigo px-1.5 py-0.5">Level · {level}</span>
          <Link to="/levels" className="hover:text-ink underline">
            change level
          </Link>
        </div>
        <h1 className="font-serif text-5xl text-ink leading-[1.05]">
          Your <span className="italic text-indigo">Workspace.</span>
        </h1>
        <p className="text-[17px] text-foreground/80 max-w-2xl leading-relaxed">
          Your workspace for practicing fictional case formulation. Drafts and progress are saved in
          this browser only — no account required.
        </p>
      </header>

      <section className="border hairline bg-card p-5 space-y-3">
        <div className="text-[10px] font-mono uppercase tracking-wide text-muted-foreground">
          § Study tools
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <Link to="/glossary" className="border hairline px-3 py-1.5 hover:border-ink">
            Glossary search
          </Link>
          <Link to="/atlas" className="border hairline px-3 py-1.5 hover:border-ink">
            Mechanism search
          </Link>
          <Link to="/arena" className="border hairline px-3 py-1.5 hover:border-ink">
            Case search
          </Link>
          <Link to="/compare" className="border hairline px-3 py-1.5 hover:border-ink">
            Compare two mechanisms
          </Link>
          <Link to="/coverage-map" className="border hairline px-3 py-1.5 hover:border-ink">
            Coverage map
          </Link>
          <Link to="/submit" className="border hairline px-3 py-1.5 hover:border-ink">
            Export formulation JSON
          </Link>
        </div>
        <div className="flex flex-wrap items-center gap-3 pt-2 border-t hairline">
          <span className="text-sm text-foreground/85">
            Random practice case: <strong>{randomCase.title}</strong>
          </span>
          <button
            type="button"
            onClick={pickRandomCase}
            className="text-xs uppercase tracking-wide border hairline px-3 py-1.5 hover:border-ink cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo"
          >
            Pick another
          </button>
          <Link
            to="/arena/$id"
            params={{ id: randomCase.id }}
            className="text-xs text-indigo hover:text-ink"
          >
            Open case →
          </Link>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-4">
        <Card title="Today's simulated case" badge="updated daily">
          <div className="font-serif text-xl text-ink leading-tight">{todayCase.title}</div>
          <div className="text-[13px] text-muted-foreground mt-1">{todayCase.code}</div>
          <Link
            to="/arena/$id"
            params={{ id: todayCase.id }}
            className="mt-3 inline-block text-xs uppercase tracking-widest bg-ink text-paper px-3 py-2 hover:bg-indigo"
          >
            Open case →
          </Link>
        </Card>
        <Card title="Mechanism of the day" badge="rotates daily">
          <div className="font-serif text-xl text-ink leading-tight">{reviewMech.name}</div>
          <div className="text-[14px] text-foreground/75 mt-1 line-clamp-3">
            {reviewMech.definition}
          </div>
          <Link
            to="/atlas/$id"
            params={{ id: reviewMech.id }}
            className="mt-3 inline-block text-xs uppercase tracking-widest border hairline px-3 py-2 hover:border-ink"
          >
            Read entry →
          </Link>
        </Card>
        <Card title="Recommended next step" badge={`for ${level}`}>
          <div className="font-serif text-xl text-ink leading-tight">{recommended.label}</div>
          <Link
            to={recommended.to}
            className="mt-3 inline-block text-xs uppercase tracking-widest border hairline px-3 py-2 hover:border-ink"
          >
            Open →
          </Link>
        </Card>
      </section>

      <section className="grid md:grid-cols-2 gap-4">
        <Card title="Continue saved draft">
          <ul className="text-[15px] space-y-2">
            <DraftRow has={hasArenaDraft} label="Formulation draft (Arena)" to="/arena" />
            <DraftRow has={hasLoopDraft} label="Symptom loop draft" to="/loops" />
            <DraftRow has={hasSubmitDraft} label="Contribution draft" to="/submit" />
          </ul>
        </Card>
        <Card title="Practice progress">
          <div className="text-[15px] text-foreground/85">
            <div>
              Completed practice items:{" "}
              <span className="font-mono text-ink">{completed.length}</span>
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              Tracked locally only. No clinical scoring.
            </div>
          </div>
          <Link
            to="/practice"
            className="mt-3 inline-block text-xs uppercase tracking-widest bg-ink text-paper px-3 py-2 hover:bg-indigo"
          >
            Open Practice Mode →
          </Link>
        </Card>
      </section>

      <section className="space-y-3">
        <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground">
          § Recently viewed mechanisms
        </div>
        {recentMechs.length === 0 ? (
          <div className="border hairline bg-paper p-5 text-[15px] text-muted-foreground">
            No mechanisms viewed yet.{" "}
            <Link to="/atlas" className="text-indigo hover:text-ink">
              Open the Atlas
            </Link>{" "}
            to start browsing.
          </div>
        ) : (
          <div className="grid md:grid-cols-4 gap-2">
            {recentMechs.map((m) => (
              <Link
                key={m.id}
                to="/atlas/$id"
                params={{ id: m.id }}
                className="border hairline p-3 bg-card hover:border-ink"
              >
                <div className="font-mono text-[10px] text-muted-foreground">{m.code}</div>
                <div className="font-serif text-base text-ink mt-1 leading-tight">{m.name}</div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="space-y-3">
        <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground">
          § Start a learning path
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-2">
          {learningPaths.map((p) => (
            <Link
              key={p.id}
              to="/learning-paths"
              className="border hairline p-3 bg-card hover:border-ink text-[15px] text-ink"
            >
              {p.name} →
            </Link>
          ))}
        </div>
      </section>

      <p className="text-xs text-muted-foreground italic">
        Saved locally on this browser. No account required. Educational only — not a clinical tool.
      </p>
    </article>
  );
}

function Card({
  title,
  badge,
  children,
}: {
  title: string;
  badge?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border hairline bg-paper p-5">
      <div className="flex items-baseline justify-between text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
        <span>{title}</span>
        {badge && <span className="text-indigo">{badge}</span>}
      </div>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function DraftRow({ has, label, to }: { has: boolean; label: string; to: string }) {
  return (
    <li className="flex items-center justify-between gap-3 border-b border-dashed hairline pb-2">
      <span className="text-foreground/85">{label}</span>
      {has ? (
        <Link to={to} className="text-xs uppercase tracking-widest text-indigo hover:text-ink">
          Resume →
        </Link>
      ) : (
        <span className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground">
          no draft
        </span>
      )}
    </li>
  );
}
