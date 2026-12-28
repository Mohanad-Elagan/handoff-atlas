import { createFileRoute, Link } from "@tanstack/react-router";
import { learningPaths, learningPathsScope } from "@/lib/learning-paths-data";
import { mechanisms, cases } from "@/lib/atlas-data";

export const Route = createFileRoute("/learning-paths")({
  head: () => ({
    meta: [
      { title: "Learning Paths — Open Mechanism Lab" },
      {
        name: "description",
        content:
          "Six educational learning paths for mechanism-based formulation across clinical, cognitive, social, health, and computational topics.",
      },
    ],
  }),
  component: LearningPathsPage,
});

function LearningPathsPage() {
  const mechName = (id: string) => mechanisms.find((m) => m.id === id)?.name ?? id;
  const caseTitle = (id: string) => cases.find((c) => c.id === id)?.title ?? id;

  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground">
          § 07 · Learning Paths
        </div>
        <h1 className="font-serif text-5xl text-ink leading-[1.05]">Learning Paths</h1>
        <p className="text-foreground/75 max-w-2xl">
          Six paths for students working through Open Mechanism Lab. Each path is a structured
          reading and practice order — not a certification and not clinical training.
        </p>
        <div className="max-w-3xl border-l-2 border-amber bg-amber/5 px-4 py-3 text-sm text-foreground/85">
          {learningPathsScope}
        </div>
      </header>

      <section className="grid md:grid-cols-2 gap-px bg-border">
        {learningPaths.map((p) => (
          <article key={p.id} className="bg-paper p-6 space-y-4">
            <div className="flex items-baseline justify-between">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {p.code} · track
                </div>
                <h2 className="font-serif text-2xl text-ink mt-1">{p.name}</h2>
              </div>
              <span className="text-[9px] font-mono uppercase tracking-[0.25em] border border-amber/50 text-amber px-1.5 py-0.5">
                Educational only
              </span>
            </div>

            <Block label="Who it is for">{p.audience}</Block>

            <Block label="What students learn">
              <ul className="list-disc pl-5 space-y-1 text-sm">
                {p.learn.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </Block>

            <Block label="Recommended mechanisms">
              <div className="flex flex-wrap gap-1.5">
                {p.mechanisms.map((id) => (
                  <Link
                    key={id}
                    to="/atlas/$id"
                    params={{ id }}
                    className="text-[11px] font-mono border hairline bg-card px-2 py-0.5 hover:border-ink"
                  >
                    {mechName(id)}
                  </Link>
                ))}
              </div>
            </Block>

            <Block label="Recommended simulated cases">
              <ul className="space-y-1 text-sm">
                {p.cases.map((id) => (
                  <li key={id}>
                    <Link to="/arena/$id" params={{ id }} className="text-indigo hover:underline">
                      {caseTitle(id)}
                    </Link>{" "}
                    <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
                      simulated educational case
                    </span>
                  </li>
                ))}
              </ul>
            </Block>

            <Block label="Recommended practice modes">
              <ul className="list-disc pl-5 space-y-1 text-sm">
                {p.practiceModes.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
              <Link to="/practice" className="mt-2 inline-block text-xs text-indigo hover:text-ink">
                Open Practice Mode →
              </Link>
            </Block>

            <Block label="Draft ideas">
              <ul className="list-disc pl-5 space-y-1 text-sm">
                {p.contributionIdeas.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <Link
                to="/submit"
                className="mt-3 inline-block bg-ink text-paper px-3 py-1.5 text-xs hover:bg-indigo"
              >
                Draft a contribution →
              </Link>
            </Block>

            <Block label="Safety reminder">
              <p className="text-sm text-amber/90">{p.safety}</p>
            </Block>
          </article>
        ))}
      </section>

      <section className="border-t hairline pt-6 text-[10px] font-mono uppercase tracking-widest flex flex-wrap gap-2">
        {[
          "Educational only",
          "Fictional and synthetic cases only",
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
    </div>
  );
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground border-b hairline pb-1">
        {label}
      </div>
      <div className="text-sm text-foreground/85">{children}</div>
    </div>
  );
}
