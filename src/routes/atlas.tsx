import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { mechanisms, categories, evidenceColor, type Mechanism } from "@/lib/atlas-data";
import { mechanismBadges, evidenceBadges } from "@/lib/extra-data";
import { copyText } from "@/lib/local-store";

export const Route = createFileRoute("/atlas")({
  head: () => ({
    meta: [
      { title: "Mechanism Atlas — Open Mechanism Lab" },
      {
        name: "description",
        content:
          "Searchable atlas of cognitive, affective, social, and neuropsychological mechanisms.",
      },
    ],
  }),
  component: AtlasPage,
});

function AtlasPage() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<string[]>([]);
  const [selected, setSelected] = useState<Mechanism | null>(null);

  const filtered = useMemo(
    () =>
      mechanisms.filter((m) => {
        const q = query.toLowerCase();
        const matchesQ =
          !q || m.name.toLowerCase().includes(q) || m.definition.toLowerCase().includes(q);
        const matchesC = active.length === 0 || m.categories.some((c) => active.includes(c));
        return matchesQ && matchesC;
      }),
    [query, active],
  );

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground">
          § 01 · Atlas
        </div>
        <h1 className="font-serif text-5xl text-ink">Mechanism Atlas</h1>
        <p className="text-foreground/75 max-w-2xl">
          An evolving index of the processes that produce, maintain, and resolve clinically relevant
          patterns. Every entry is provisional; use the local draft tool to export revisions.
        </p>
      </header>

      {/* Search + filters */}
      <div className="border hairline bg-card p-5 space-y-4">
        <div className="flex items-center gap-3 border-b hairline pb-3">
          <span className="font-mono text-xs text-muted-foreground">⌕</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search mechanisms, symptoms, assessments…"
            className="flex-1 bg-transparent outline-none text-sm placeholder:text-muted-foreground/60"
          />
          <span className="font-mono text-[10px] text-muted-foreground">
            {filtered.length}/{mechanisms.length}
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => {
            const on = active.includes(c);
            return (
              <button
                key={c}
                onClick={() => setActive(on ? active.filter((x) => x !== c) : [...active, c])}
                className={`text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 border transition-colors ${on ? "bg-ink text-paper border-ink" : "hairline hover:border-ink"}`}
              >
                {c}
              </button>
            );
          })}
          {active.length > 0 && (
            <button
              onClick={() => setActive([])}
              className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 text-rust hover:text-ink"
            >
              clear ×
            </button>
          )}
        </div>
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((m) => (
          <div key={m.id} className="text-left border hairline bg-card p-5 transition-colors group">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              <span>{m.code}</span>
              <span className={`px-1.5 py-0.5 border ${evidenceColor[m.evidence]}`}>
                {m.evidence}
              </span>
            </div>
            <Link to="/atlas/$id" params={{ id: m.id }} className="block">
              <h3 className="mt-3 font-serif text-2xl text-ink group-hover:text-indigo transition-colors">
                {m.name}
              </h3>
            </Link>
            <p className="mt-2 text-sm text-foreground/75 line-clamp-2">{m.definition}</p>
            <p className="mt-1 text-xs text-muted-foreground line-clamp-1 italic">
              {m.studentExplanation}
            </p>
            <div className="mt-4 flex flex-wrap gap-1">
              {m.categories.map((c) => (
                <span
                  key={c}
                  className="text-[10px] font-mono uppercase tracking-wider border hairline px-1.5 py-0.5 text-muted-foreground"
                >
                  {c}
                </span>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-1">
              {(mechanismBadges[m.id] ?? []).slice(0, 3).map((b) => {
                const def = evidenceBadges.find((x) => x.id === b)!;
                return (
                  <span
                    key={b}
                    className={`text-[9px] font-mono uppercase tracking-wider border px-1.5 py-0.5 ${def.color}`}
                  >
                    {def.label}
                  </span>
                );
              })}
            </div>
            <dl className="mt-4 grid grid-cols-4 gap-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground border-t hairline pt-3">
              <div>
                <dt>Symptoms</dt>
                <dd className="text-ink text-sm font-sans normal-case tracking-normal">
                  {m.symptoms.length}
                </dd>
              </div>
              <div>
                <dt>Assessments</dt>
                <dd className="text-ink text-sm font-sans normal-case tracking-normal">
                  {m.assessments.length}
                </dd>
              </div>
              <div>
                <dt>Open Q</dt>
                <dd className="text-ink text-sm font-sans normal-case tracking-normal">
                  {m.openQuestions}
                </dd>
              </div>
              <div>
                <dt>Notes</dt>
                <dd className="text-ink text-sm font-sans normal-case tracking-normal">
                  {m.notes.length}
                </dd>
              </div>
            </dl>
            <div className="mt-3 flex gap-2">
              <Link
                to="/atlas/$id"
                params={{ id: m.id }}
                className="text-[11px] font-mono uppercase tracking-widest text-indigo hover:text-ink"
              >
                Open full entry →
              </Link>
              <button
                type="button"
                onClick={() => setSelected(m)}
                className="ml-auto text-[11px] font-mono uppercase tracking-wide text-muted-foreground hover:text-ink cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo"
              >
                Quick look
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Detail modal */}
      {selected && <MechanismDetail m={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}

function MechanismDetail({ m, onClose }: { m: Mechanism; onClose: () => void }) {
  const citation = `Open Mechanism Lab. (2026). "${m.name}." Open Mechanism Lab Atlas, Entry ${m.code}. Educational use only.`;
  return (
    <div
      className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-sm flex items-start justify-center p-4 md:p-10 overflow-y-auto"
      onClick={onClose}
    >
      <article
        className="relative w-full max-w-4xl bg-paper border hairline shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 flex justify-between items-center border-b hairline px-6 py-3 bg-paper/95 backdrop-blur">
          <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            Entry {m.code} · Mechanism Atlas
          </div>
          <button onClick={onClose} className="font-mono text-xs hover:text-rust">
            close ×
          </button>
        </div>
        <div className="p-8 space-y-8">
          <header className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {m.categories.map((c) => (
                <span
                  key={c}
                  className="text-[10px] font-mono uppercase tracking-wider border hairline px-1.5 py-0.5 text-muted-foreground"
                >
                  {c}
                </span>
              ))}
              <span
                className={`text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 border ${evidenceColor[m.evidence]}`}
              >
                Evidence · {m.evidence}
              </span>
            </div>
            <h2 className="font-serif text-4xl text-ink">{m.name}</h2>
            <p className="text-lg text-foreground/85 leading-relaxed">{m.definition}</p>
            <p className="text-sm text-foreground/70 italic">{m.studentExplanation}</p>
          </header>

          <Section title="In fictional student cases">{m.fictionalCaseExample}</Section>

          <Section title="Common confusion">{m.commonConfusion}</Section>

          <Section title="Falsification question">{m.falsificationQuestion}</Section>

          <div className="grid md:grid-cols-2 gap-6">
            <Section title="Clinical relevance">{m.clinicalRelevance}</Section>
            <Section title="Neuropsychological relevance">{m.neuropsychRelevance}</Section>
          </div>

          <Section title="Associated symptom patterns">
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {m.symptoms.map((s) => (
                <li key={s} className="flex items-baseline gap-2">
                  <span className="font-mono text-[10px] text-indigo">◇</span>
                  {s}
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Assessment tools">
            <div className="flex flex-wrap gap-2">
              {m.assessments.map((a) => (
                <span key={a} className="text-xs font-mono border hairline px-2 py-1">
                  {a}
                </span>
              ))}
            </div>
          </Section>

          <Section title="Computational model idea">
            <div className="bg-ink/[0.03] border-l-2 border-indigo px-4 py-3 font-mono text-sm leading-relaxed text-foreground/85">
              {m.computational}
            </div>
          </Section>

          <Section title="Linked fictional case">
            <div className="text-sm">
              {m.exampleCase}
              <span className="block mt-1 text-[10px] font-mono text-amber tracking-normal">
                Fictional educational case — not a real patient
              </span>
            </div>
          </Section>

          <Section title={`Open questions · ${m.openQuestions}`}>
            <ol className="space-y-1 text-sm">
              <li>
                1. What measurement most cleanly isolates this mechanism from neighboring
                constructs?
              </li>
              <li>2. How does it interact with sleep, stress, and developmental stage?</li>
              <li>3. What is the minimal computational formulation that captures its dynamics?</li>
              {m.openQuestions > 3 && (
                <li>
                  4. Which model parameters would shift this mechanism in an educational simulation?
                </li>
              )}
            </ol>
          </Section>

          {m.notes.length > 0 && (
            <Section title="Editorial notes">
              <div className="space-y-2">
                {m.notes.map((n, i) => (
                  <div key={i} className="border-l-2 border-teal pl-3">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      {n.author}
                    </div>
                    <div className="text-sm">{n.text}</div>
                  </div>
                ))}
              </div>
            </Section>
          )}

          <div className="flex gap-3 border-t hairline pt-6">
            <Link to="/submit" className="bg-ink text-paper px-4 py-2 text-sm hover:bg-indigo">
              Suggest an improvement →
            </Link>
            <button
              type="button"
              onClick={() => copyText(citation)}
              className="border hairline px-4 py-2 text-sm hover:border-ink"
            >
              Cite this entry
            </button>
            <button
              onClick={onClose}
              className="ml-auto text-sm font-mono text-muted-foreground hover:text-ink"
            >
              close
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-2">
      <h4 className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground border-b hairline pb-1">
        {title}
      </h4>
      <div>{children}</div>
    </section>
  );
}
