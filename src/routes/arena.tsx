import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { cases, mechanisms } from "@/lib/atlas-data";

export const Route = createFileRoute("/arena")({
  head: () => ({
    meta: [
      { title: "Case Formulation Arena — Open Mechanism Lab" },
      {
        name: "description",
        content:
          "Simulated cases with competing mechanism-based formulations and falsification tests.",
      },
    ],
  }),
  component: ArenaPage,
});

function ArenaPage() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return cases;
    return cases.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.difficulty.toLowerCase().includes(q),
    );
  }, [query]);
  const [activeCase, setActiveCase] = useState(cases[0].id);
  const [activeFormulation, setActiveFormulation] = useState(cases[0].formulations[0].id);
  const c = cases.find((x) => x.id === activeCase)!;
  const f = c.formulations.find((x) => x.id === activeFormulation) ?? c.formulations[0];
  const mechName = (id: string) => mechanisms.find((m) => m.id === id)?.name ?? id;

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground">
          § 02 · Arena
        </div>
        <h1 className="font-serif text-5xl text-ink">Case Formulation Arena</h1>
        <p className="text-foreground/75 max-w-2xl">
          Pick a simulated case. Compare competing mechanism-based formulations. Propose the
          falsifier that would change your mind.
        </p>
        <div className="text-[10px] font-mono uppercase tracking-widest text-amber border-l-2 border-amber pl-3">
          All cases simulated · for educational use only
        </div>
      </header>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search fictional cases by title, code, or difficulty…"
        className="form-input max-w-lg"
      />

      {/* Case selector */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {filtered.map((cc) => (
          <div
            key={cc.id}
            role="button"
            tabIndex={0}
            onClick={() => {
              setActiveCase(cc.id);
              setActiveFormulation(cc.formulations[0].id);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveCase(cc.id);
                setActiveFormulation(cc.formulations[0].id);
              }
            }}
            className={`text-left border p-4 transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo ${cc.id === activeCase ? "border-ink bg-card" : "hairline hover:border-ink/50"}`}
          >
            <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              {cc.code} · simulated
            </div>
            <div className="mt-1 font-serif text-lg text-ink leading-snug">{cc.title}</div>
            <Link
              to="/arena/$id"
              params={{ id: cc.id }}
              onClick={(e) => e.stopPropagation()}
              onKeyDown={(e) => e.stopPropagation()}
              className="mt-2 inline-block text-[10px] font-mono uppercase tracking-widest text-indigo hover:text-ink hover:underline"
            >
              Open full case →
            </Link>
          </div>
        ))}
      </div>

      {/* Active case */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <article className="border hairline bg-card p-6 space-y-4">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              <span>{c.code}</span>
              <span>Simulated educational case — not a real patient</span>
            </div>
            <h2 className="font-serif text-3xl text-ink">{c.title}</h2>
            <blockquote className="border-l-2 border-indigo pl-4 italic text-foreground/85">
              {c.vignette}
            </blockquote>
            <dl className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                  Presenting pattern
                </dt>
                <dd className="mt-1">{c.pattern}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                  Functional impairment
                </dt>
                <dd className="mt-1">{c.impairment}</dd>
              </div>
            </dl>

            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-2">
                Possible mechanisms
              </div>
              <div className="flex flex-wrap gap-2">
                {c.possibleMechanisms.map((id) => (
                  <span key={id} className="text-xs border hairline px-2 py-1 bg-paper">
                    {mechName(id)}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-2">
                Assessment questions
              </div>
              <ol className="space-y-1 text-sm">
                {c.assessmentQuestions.map((q, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="font-mono text-[10px] text-indigo">Q{i + 1}</span>
                    {q}
                  </li>
                ))}
              </ol>
            </div>
          </article>

          {/* Competing formulations */}
          <section className="border hairline bg-card">
            <div className="border-b hairline px-6 py-3 flex items-center justify-between">
              <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground">
                § Competing formulations
              </div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                {c.formulations.length} hypotheses
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 border-b hairline">
              {c.formulations.map((ff) => (
                <button
                  key={ff.id}
                  onClick={() => setActiveFormulation(ff.id)}
                  className={`text-left p-4 border-r hairline last:border-r-0 transition-colors ${ff.id === f.id ? "bg-ink text-paper" : "hover:bg-muted/40"}`}
                >
                  <div
                    className={`font-mono text-[10px] uppercase tracking-widest ${ff.id === f.id ? "text-paper/60" : "text-muted-foreground"}`}
                  >
                    Hypothesis
                  </div>
                  <div className="mt-1 font-serif text-base leading-tight">{ff.name}</div>
                  <div
                    className={`mt-2 text-[10px] font-mono ${ff.id === f.id ? "text-paper/70" : "text-muted-foreground"}`}
                  >
                    Educational formulation weight: {(ff.confidence * 100).toFixed(0)}%
                  </div>
                </button>
              ))}
            </div>
            <div className="p-6 space-y-5">
              <div className="grid md:grid-cols-2 gap-5 text-sm">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-teal mb-2">
                    Supporting evidence
                  </div>
                  <ul className="space-y-1">
                    {f.support.map((s, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="font-mono text-teal">+</span>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-rust mb-2">
                    What would weaken this
                  </div>
                  <ul className="space-y-1">
                    {f.weaken.map((s, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="font-mono text-rust">−</span>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-2">
                  Suggested assessment
                </div>
                <div className="text-sm font-mono bg-ink/[0.03] border-l-2 border-indigo px-4 py-2">
                  {f.assessment}
                </div>
              </div>

              <div>
                <div className="text-[10px] font-mono uppercase tracking-wide text-muted-foreground mb-2">
                  Mechanism map (illustrative)
                </div>
                <MechanismMap ids={f.mechanisms} />
              </div>

              <div className="border-t hairline pt-4">
                <div className="text-[10px] font-mono uppercase tracking-widest text-amber mb-2">
                  Falsification test
                </div>
                <p className="text-sm italic">"{c.falsification}"</p>
              </div>
            </div>
          </section>
        </div>

        {/* Sidebar: fingerprint */}
        <aside className="space-y-6">
          <div className="border hairline bg-card p-5">
            <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground mb-3">
              § Mechanism fingerprint
            </div>
            <div className="space-y-2.5">
              {c.fingerprint.map((fp) => (
                <div key={fp.mechanism}>
                  <div className="flex justify-between text-xs">
                    <span>{mechName(fp.mechanism)}</span>
                    <span className="font-mono text-muted-foreground tabular-nums">
                      {(fp.weight * 100).toFixed(0)}
                    </span>
                  </div>
                  <div className="h-1.5 mt-1 bg-muted/40">
                    <div className="h-full bg-indigo" style={{ width: `${fp.weight * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 text-[10px] font-mono text-muted-foreground">
              Teaching weights only — not clinical prediction.
            </div>
          </div>

          <div className="border hairline bg-amber/5 p-5">
            <div className="text-[10px] font-mono uppercase tracking-wide text-amber mb-2">
              Practice prompt
            </div>
            <p className="text-sm">{c.contributionPrompt}</p>
            <Link
              to="/submit"
              className="mt-3 block text-center w-full bg-ink text-paper text-xs uppercase tracking-widest py-2 hover:bg-indigo"
            >
              Draft a contribution →
            </Link>
            <Link
              to="/arena/$id"
              params={{ id: c.id }}
              className="mt-2 block text-center border hairline text-xs uppercase tracking-widest py-2 hover:border-ink"
            >
              Open full case page →
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

function MechanismMap({ ids }: { ids: string[] }) {
  const nodes = ids.map((id, i) => ({
    id,
    x: 80 + i * 180,
    y: 60 + (i % 2) * 50,
    name: mechanisms.find((m) => m.id === id)?.name ?? id,
  }));
  const w = Math.max(360, nodes.length * 180 + 60);
  return (
    <svg viewBox={`0 0 ${w} 160`} className="w-full h-40 border hairline bg-paper">
      <defs>
        <marker
          id="arr"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M0,0 L10,5 L0,10 z" fill="currentColor" className="text-indigo" />
        </marker>
      </defs>
      {nodes.slice(0, -1).map((n, i) => (
        <line
          key={i}
          x1={n.x + 60}
          y1={n.y}
          x2={nodes[i + 1].x - 60}
          y2={nodes[i + 1].y}
          stroke="currentColor"
          className="text-indigo"
          strokeWidth="1.2"
          markerEnd="url(#arr)"
        />
      ))}
      {nodes.map((n) => (
        <g key={n.id}>
          <rect
            x={n.x - 65}
            y={n.y - 22}
            width={130}
            height={44}
            fill="white"
            stroke="currentColor"
            className="text-ink"
            strokeWidth="1"
          />
          <text
            x={n.x}
            y={n.y + 4}
            textAnchor="middle"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
            className="fill-ink"
          >
            {n.name.length > 22 ? n.name.slice(0, 20) + "…" : n.name}
          </text>
        </g>
      ))}
    </svg>
  );
}
