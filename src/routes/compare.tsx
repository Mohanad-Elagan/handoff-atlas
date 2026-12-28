import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { mechanisms } from "@/lib/atlas-data";
import { exportJson } from "@/lib/local-store";

export const Route = createFileRoute("/compare")({
  head: () => ({
    meta: [
      { title: "Compare Mechanisms — Open Mechanism Lab" },
      {
        name: "description",
        content: "Side-by-side mechanism comparison for educational formulation practice.",
      },
    ],
  }),
  component: ComparePage,
});

function ComparePage() {
  const [a, setA] = useState(mechanisms[0]?.id ?? "");
  const [b, setB] = useState(mechanisms[1]?.id ?? "");
  const ma = mechanisms.find((m) => m.id === a)!;
  const mb = mechanisms.find((m) => m.id === b)!;

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <div className="text-[10px] font-mono uppercase tracking-wide text-muted-foreground">
          § Study tool
        </div>
        <h1 className="font-serif text-5xl text-ink">Compare Two Mechanisms</h1>
        <p className="text-foreground/75 max-w-2xl">
          Educational side-by-side comparison for distinguishing mechanisms in formulation practice.
        </p>
      </header>

      <div className="flex flex-wrap gap-3">
        <select className="form-input max-w-xs" value={a} onChange={(e) => setA(e.target.value)}>
          {mechanisms.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>
        <select className="form-input max-w-xs" value={b} onChange={(e) => setB(e.target.value)}>
          {mechanisms.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() =>
            exportJson("oml-mechanism-comparison.json", {
              a: { id: ma.id, name: ma.name, definition: ma.definition },
              b: { id: mb.id, name: mb.name, definition: mb.definition },
              confusionA: ma.commonConfusion,
              confusionB: mb.commonConfusion,
            })
          }
          className="text-xs uppercase tracking-wide border hairline px-3 py-2 hover:border-ink"
        >
          Export comparison JSON
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {[ma, mb].map((m) => (
          <article key={m.id} className="border hairline bg-card p-5 space-y-3">
            <h2 className="font-serif text-2xl text-ink">{m.name}</h2>
            <p className="text-sm">{m.definition}</p>
            <p className="text-sm text-foreground/80">{m.studentExplanation}</p>
            <p className="text-xs font-mono text-muted-foreground">{m.commonConfusion}</p>
            <p className="text-[10px] font-mono text-amber">{m.safetyNote}</p>
            <Link
              to="/atlas/$id"
              params={{ id: m.id }}
              className="text-xs text-indigo hover:text-ink"
            >
              Open atlas entry →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
