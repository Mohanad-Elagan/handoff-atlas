import { createFileRoute, Link } from "@tanstack/react-router";
import { coverageAreas } from "@/lib/content/coverage-map";
import { mechanisms, cases } from "@/lib/atlas-data";
import { assessmentConcepts } from "@/lib/content/assessment-concepts";
import { glossaryEntries } from "@/lib/content/glossary";
import { loopTemplates } from "@/lib/content/loop-templates";
import { learningPaths } from "@/lib/learning-paths-data";
import { LEARNING_LEVEL_COUNT, PRACTICE_MODE_COUNT } from "@/lib/content/platform-meta";

export const Route = createFileRoute("/coverage-map")({
  head: () => ({
    meta: [
      { title: "Coverage Map — Open Mechanism Lab" },
      {
        name: "description",
        content:
          "How Open Mechanism Lab maps onto core psychology curriculum topics for self-contained study.",
      },
    ],
  }),
  component: CoverageMapPage,
});

function CoverageMapPage() {
  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <div className="text-[10px] font-mono uppercase tracking-wide text-muted-foreground">
          § Coverage Map
        </div>
        <h1 className="font-serif text-5xl text-ink">Coverage Map</h1>
        <p className="text-foreground/75 max-w-2xl">
          How built-in mechanisms, cases, assessment concepts, loops, glossary entries, and learning
          paths cover major psychology topics — without requiring an external textbook.
        </p>
      </header>

      <section className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border">
        {[
          { k: "mechanisms", v: mechanisms.length },
          { k: "fictional cases", v: cases.length },
          { k: "assessment concepts", v: assessmentConcepts.length },
          { k: "loop templates", v: loopTemplates.length },
          { k: "glossary terms", v: glossaryEntries.length },
          { k: "learning paths", v: learningPaths.length },
          { k: "practice modes", v: PRACTICE_MODE_COUNT },
          { k: "learning levels", v: LEARNING_LEVEL_COUNT },
        ].map((r) => (
          <div key={r.k} className="bg-paper p-4">
            <div className="font-mono text-[10px] uppercase tracking-wide text-muted-foreground">
              {r.k}
            </div>
            <div className="font-serif text-3xl text-ink tabular-nums">{r.v}</div>
          </div>
        ))}
      </section>

      <section className="space-y-4">
        {coverageAreas.map((a) => (
          <article key={a.topic} className="border hairline bg-card p-5">
            <h2 className="font-serif text-xl text-ink">{a.topic}</h2>
            <p className="mt-2 text-sm text-foreground/85">{a.howCovered}</p>
          </article>
        ))}
      </section>

      <p className="text-xs font-mono text-amber border-l-2 border-amber pl-3 max-w-2xl">
        Treatment-related topics appear as educational background only. Open Mechanism Lab does not
        provide treatment recommendations, clinical protocols, or patient-specific advice.
      </p>

      <div className="flex flex-wrap gap-4 text-sm">
        <Link to="/glossary" className="text-indigo hover:text-ink">
          Open glossary →
        </Link>
        <Link to="/atlas" className="text-indigo hover:text-ink">
          Mechanism Atlas →
        </Link>
        <Link to="/learning-paths" className="text-indigo hover:text-ink">
          Learning paths →
        </Link>
      </div>
    </div>
  );
}
