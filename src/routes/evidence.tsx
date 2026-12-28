import { createFileRoute, Link } from "@tanstack/react-router";
import { assessmentConcepts } from "@/lib/content/assessment-concepts";
import { evidenceBadges } from "@/lib/extra-data";

export const Route = createFileRoute("/evidence")({
  head: () => ({
    meta: [
      { title: "Evidence Standards — Open Mechanism Lab" },
      {
        name: "description",
        content:
          "How Open Mechanism Lab rates evidence, tags local drafts, and represents uncertainty — academically, not medically.",
      },
    ],
  }),
  component: EvidencePage,
});

function EvidencePage() {
  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground">
          § 09 · Evidence Standards
        </div>
        <h1 className="font-serif text-5xl text-ink">Evidence Standards</h1>
        <p className="text-foreground/75 max-w-2xl">
          An <em>academic</em> evidence system — not a medical one. Mechanism entries are tagged by
          how well each one is grounded in peer-reviewed literature, validated measurement, and
          computational structure.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl text-ink border-b hairline pb-2">Badges</h2>
        <div className="grid md:grid-cols-2 gap-3">
          {evidenceBadges.map((b) => (
            <div key={b.id} className="border hairline bg-card p-4">
              <span
                className={`text-[10px] font-mono uppercase tracking-wider border px-2 py-0.5 ${b.color}`}
              >
                {b.label}
              </span>
              <p className="mt-2 text-sm text-foreground/85">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl text-ink border-b hairline pb-2">
          What counts as a strong contribution
        </h2>
        <ul className="space-y-2 text-foreground/85">
          {[
            "States the mechanism in falsifiable form — predictions, not adjectives.",
            "Connects to at least one validated assessment instrument or research paradigm.",
            "Distinguishes itself from at least one competing mechanism.",
            "Cites peer-reviewed literature, preferring registered reports and replications.",
            "Is written so a 2nd-year student can read it without prior exposure.",
          ].map((p) => (
            <li key={p} className="flex gap-2">
              <span className="font-mono text-teal">+</span>
              {p}
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl text-ink border-b hairline pb-2">
          Assessment reasoning concepts ({assessmentConcepts.length})
        </h2>
        <p className="text-foreground/85 text-sm">
          Educational concepts for distinguishing mechanisms in fictional cases — not clinical test
          recommendations.
        </p>
        <div className="grid md:grid-cols-2 gap-3">
          {assessmentConcepts.map((a) => (
            <div key={a.id} className="border hairline bg-card p-4">
              <div className="font-serif text-lg text-ink">{a.name}</div>
              <p className="mt-1 text-sm text-foreground/85">{a.definition}</p>
              <p className="mt-2 text-sm text-foreground/75">{a.whyItHelps}</p>
              <p className="mt-2 text-xs text-muted-foreground italic">{a.exampleQuestion}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl text-ink border-b hairline pb-2">
          How citations should be used
        </h2>
        <p className="text-foreground/85">
          When a mechanism entry cites a paper, students should check that the cited work actually
          supports the specific claim. Where the literature has moved, the entry should be edited
          locally and the citation replaced. Treat all in-app citations as starting points, not as
          fully audited references.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl text-ink border-b hairline pb-2">
          How simulated cases are handled
        </h2>
        <p className="text-foreground/85">
          All cases are <strong>fully synthetic</strong>. They are designed to expose
          mechanism-level reasoning challenges, not to resemble any real patient. Cases never inform
          diagnosis, prognosis, or treatment. Every case carries a visible "simulated" badge.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl text-ink border-b hairline pb-2">
          How uncertainty is displayed
        </h2>
        <ul className="space-y-2 text-foreground/85">
          <li className="flex gap-2">
            <span className="font-mono text-indigo">·</span>Formulation weights are labeled as{" "}
            <em>educational</em> teaching weights, not clinical probabilities.
          </li>
          <li className="flex gap-2">
            <span className="font-mono text-indigo">·</span>Mechanism fingerprints carry explicit
            uncertainty markers, not a single point estimate.
          </li>
          <li className="flex gap-2">
            <span className="font-mono text-indigo">·</span>Open questions and entries that need
            stronger evidence are flagged in atlas entry headers.
          </li>
          <li className="flex gap-2">
            <span className="font-mono text-indigo">·</span>Each entry surfaces its open questions
            alongside its answers.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl text-ink border-b hairline pb-2">
          Why we avoid diagnosis and treatment advice
        </h2>
        <p className="text-foreground/85">
          Open Mechanism Lab is an academic infrastructure for clinical reasoning, not a clinical
          service. We deliberately keep the platform mechanism-first because diagnosis-first
          thinking obscures the very inferential moves we are trying to teach. Treatment
          recommendations belong in clinical settings with appropriately trained professionals.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl text-ink border-b hairline pb-2">Learning workflow</h2>
        <div className="border hairline bg-card p-4">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            {["Read", "Formulate", "Compare", "Test", "Model", "Export"].map((s, i, arr) => (
              <span key={s} className="flex items-center gap-2">
                <span className="px-2.5 py-1 border hairline uppercase tracking-wider">
                  {String(i + 1).padStart(2, "0")} · {s}
                </span>
                {i < arr.length - 1 && <span className="text-muted-foreground">→</span>}
              </span>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Read a fictional case → formulate by mechanism → compare competing formulations → write
            a falsification test → build a symptom loop → export the draft.
          </p>
        </div>
      </section>

      <div className="border-t hairline pt-6 flex gap-3">
        <Link to="/submit" className="bg-ink text-paper px-4 py-2 text-sm hover:bg-indigo">
          Draft a contribution →
        </Link>
        <Link to="/ethics" className="border hairline px-4 py-2 text-sm hover:border-ink">
          Read ethics & scope
        </Link>
      </div>
    </div>
  );
}
