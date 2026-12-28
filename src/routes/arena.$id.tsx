import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { cases, mechanisms, type CaseEntry } from "@/lib/atlas-data";
import { falsificationTests } from "@/lib/extra-data";
import { FalsificationCard, EducationalOnlyBadge } from "@/components/FalsificationCard";

export const Route = createFileRoute("/arena/$id")({
  loader: ({ params }) => {
    const c = cases.find((x) => x.id === params.id);
    if (!c) throw notFound();
    return { c };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.c.title} — Case Formulation Arena` },
          { name: "description", content: loaderData.c.vignette },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <div className="p-12 font-mono text-sm">
      Case not found.{" "}
      <Link className="text-indigo" to="/arena">
        Return to arena →
      </Link>
    </div>
  ),
  errorComponent: () => (
    <div className="p-12 font-mono text-sm text-rust">Failed to load case.</div>
  ),
  component: CaseDetail,
});

function mechName(id: string) {
  return mechanisms.find((m) => m.id === id)?.name ?? id;
}

function CaseDetail() {
  const { c } = Route.useLoaderData() as { c: CaseEntry };
  const sortedF = [...c.formulations].sort((a, b) => b.confidence - a.confidence);
  const primary = sortedF[0].mechanisms[0];
  const tests = falsificationTests[primary] ?? [];

  return (
    <article className="space-y-10">
      <header className="space-y-3">
        <div className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground">
          <Link to="/arena" className="hover:text-ink">
            ← Arena
          </Link>
          <span>·</span>
          <span>{c.code}</span>
          <EducationalOnlyBadge />
        </div>
        <h1 className="font-serif text-5xl text-ink leading-[1.05]">{c.title}</h1>
        <blockquote className="border-l-2 border-indigo pl-4 italic text-foreground/85 max-w-3xl">
          {c.vignette}
        </blockquote>
      </header>

      {/* Domains */}
      <section className="grid md:grid-cols-2 gap-4">
        <Card title="Presenting pattern">{c.pattern}</Card>
        <Card title="Functional impairment">{c.impairment}</Card>
        <Card title="Cognitive / affective / social / neuropsych domains">
          <div className="flex flex-wrap gap-2">
            {["Cognitive", "Affective", "Social", "Neuropsychological"].map((d) => (
              <span
                key={d}
                className="text-[11px] font-mono uppercase tracking-wider border hairline px-2 py-0.5"
              >
                {d}
              </span>
            ))}
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            Highlight the domains most engaged by competing formulations below.
          </p>
        </Card>
        <Card title="Assessment decision tree">
          <ol className="text-sm space-y-1">
            {c.assessmentQuestions.map((q, i) => (
              <li key={i} className="flex gap-2">
                <span className="font-mono text-[10px] text-indigo">Q{i + 1}</span>
                {q}
              </li>
            ))}
          </ol>
        </Card>
      </section>

      {/* Fingerprint */}
      <section className="space-y-3">
        <SectionHead n="§ A">Mechanism fingerprint (educational weights)</SectionHead>
        <div className="border hairline bg-card p-5 space-y-3">
          {c.fingerprint.map((fp, i) => {
            const label = i === 0 ? "primary" : i === 1 ? "secondary" : "tertiary";
            const tagColor =
              i === 0
                ? "text-indigo border-indigo/40"
                : i === 1
                  ? "text-amber border-amber/40"
                  : "text-muted-foreground border-muted-foreground/40";
            return (
              <div key={fp.mechanism}>
                <div className="flex items-baseline justify-between text-sm">
                  <div className="flex items-baseline gap-2">
                    <span>{mechName(fp.mechanism)}</span>
                    <span
                      className={`text-[9px] font-mono uppercase tracking-widest border px-1.5 py-0.5 ${tagColor}`}
                    >
                      {label}
                    </span>
                  </div>
                  <div className="font-mono text-xs text-muted-foreground tabular-nums">
                    {(fp.weight * 100).toFixed(0)} · ± {Math.round(8 + (i + 1) * 4)}
                  </div>
                </div>
                <div className="h-2 mt-1.5 bg-muted/40 relative">
                  <div className="h-full bg-indigo" style={{ width: `${fp.weight * 100}%` }} />
                  <div
                    className="absolute top-0 h-full border-l border-r border-amber/60"
                    style={{ left: `${fp.weight * 100 - 6}%`, width: `12%` }}
                  />
                </div>
              </div>
            );
          })}
          <div className="text-[10px] font-mono uppercase tracking-widest text-amber border-t hairline pt-3">
            Teaching weights only — not clinical prediction.
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="space-y-3">
        <SectionHead n="§ B">Competing formulation comparison</SectionHead>
        <div className="border hairline bg-card overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="bg-ink text-paper font-mono uppercase tracking-wider">
              <tr>
                {[
                  "Formulation",
                  "Core mechanism",
                  "Supporting clues",
                  "What would weaken it",
                  "Suggested assessment",
                  "Teaching weight",
                ].map((h) => (
                  <th key={h} className="text-left p-3 font-normal text-[10px]">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.formulations.map((f, i) => (
                <tr key={f.id} className={i % 2 ? "bg-paper" : "bg-card"}>
                  <td className="p-3 align-top font-serif text-sm text-ink min-w-[160px]">
                    {f.name}
                  </td>
                  <td className="p-3 align-top min-w-[140px]">
                    {f.mechanisms.map((id) => (
                      <div key={id}>· {mechName(id)}</div>
                    ))}
                  </td>
                  <td className="p-3 align-top min-w-[180px]">
                    <ul>
                      {f.support.map((s, j) => (
                        <li key={j} className="text-teal">
                          + <span className="text-foreground/85">{s}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td className="p-3 align-top min-w-[180px]">
                    <ul>
                      {f.weaken.map((s, j) => (
                        <li key={j} className="text-rust">
                          − <span className="text-foreground/85">{s}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td className="p-3 align-top font-mono min-w-[160px]">{f.assessment}</td>
                  <td className="p-3 align-top font-mono tabular-nums">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-muted/40">
                        <div
                          className="h-full bg-indigo"
                          style={{ width: `${f.confidence * 100}%` }}
                        />
                      </div>
                      <span>{(f.confidence * 100).toFixed(0)}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Falsification tests */}
      <section className="space-y-3">
        <SectionHead n="§ C">Falsification tests</SectionHead>
        <p className="text-sm text-foreground/75">
          What evidence would distinguish these formulations from one another?
        </p>
        <div className="grid md:grid-cols-2 gap-3">
          {tests.map((t, i) => (
            <FalsificationCard key={i} {...t} idx={i} />
          ))}
          <FalsificationCard
            pattern="Case-level falsifier"
            question={c.falsification}
            idx={tests.length}
          />
        </div>
      </section>

      {/* Practice prompts */}
      <section className="space-y-3">
        <SectionHead n="§ D">Practice prompts</SectionHead>
        <ul className="space-y-2 text-sm">
          <li className="border-l-2 border-indigo bg-card p-3">{c.contributionPrompt}</li>
          <li className="border-l-2 border-indigo bg-card p-3">
            Sketch a third competing formulation and the single observation that would distinguish
            it from the two above.
          </li>
          <li className="border-l-2 border-indigo bg-card p-3">
            Choose one assessment from the comparison table and explain, in two sentences, why it
            discriminates between hypotheses (rather than just confirming one).
          </li>
        </ul>
        <Link
          to="/submit"
          className="inline-block mt-2 bg-ink text-paper text-xs uppercase tracking-widest px-4 py-2 hover:bg-indigo"
        >
          Draft alternate formulation →
        </Link>
      </section>

      <div className="border-t hairline pt-6 flex flex-wrap gap-3">
        <Link to="/arena" className="text-sm font-mono text-muted-foreground hover:text-ink">
          ← All cases
        </Link>
        <Link to="/loops" className="ml-auto border hairline px-4 py-2 text-sm hover:border-ink">
          Open in symptom loop builder
        </Link>
      </div>
    </article>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border hairline bg-card p-4">
      <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground mb-2">
        {title}
      </div>
      <div className="text-sm">{children}</div>
    </div>
  );
}
function SectionHead({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between border-b hairline pb-2">
      <h2 className="font-serif text-2xl text-ink">{children}</h2>
      <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground">
        {n}
      </span>
    </div>
  );
}
