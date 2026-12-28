import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { glossaryEntries } from "@/lib/content/glossary";

export const Route = createFileRoute("/glossary")({
  head: () => ({
    meta: [
      { title: "Glossary — Open Mechanism Lab" },
      {
        name: "description",
        content: "Student-friendly glossary for mechanism-based case formulation practice.",
      },
    ],
  }),
  component: GlossaryPage,
});

function GlossaryPage() {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return glossaryEntries;
    return glossaryEntries.filter(
      (e) => e.term.toLowerCase().includes(s) || e.definition.toLowerCase().includes(s),
    );
  }, [q]);

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <div className="text-[10px] font-mono uppercase tracking-wide text-muted-foreground">
          § Glossary
        </div>
        <h1 className="font-serif text-5xl text-ink">Glossary</h1>
        <p className="text-foreground/75 max-w-2xl">
          {glossaryEntries.length} student-friendly terms for case formulation, mechanisms,
          assessment reasoning, and symptom loops. Educational reference only.
        </p>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search glossary…"
          className="form-input max-w-md"
        />
      </header>

      <div className="grid md:grid-cols-2 gap-3">
        {filtered.map((e) => (
          <article key={e.id} id={e.id} className="border hairline bg-card p-4 scroll-mt-6">
            <h2 className="font-serif text-lg text-ink">{e.term}</h2>
            <p className="mt-2 text-sm text-foreground/85">{e.definition}</p>
          </article>
        ))}
      </div>

      <p className="text-xs font-mono text-amber border-l-2 border-amber pl-3">
        Educational only · Definitions support classroom practice, not clinical decision-making.
      </p>
      <Link to="/coverage-map" className="text-sm text-indigo hover:text-ink">
        See coverage map →
      </Link>
    </div>
  );
}
