import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/ethics")({
  head: () => ({
    meta: [
      { title: "Ethics & Scope — Open Mechanism Lab" },
      {
        name: "description",
        content:
          "Scope, ethical commitments, and draft author standards for the Open Mechanism Lab.",
      },
    ],
  }),
  component: EthicsPage,
});

const sections = [
  {
    t: "Educational purpose",
    b: "Open Mechanism Lab exists to help students learn clinical psychology and neuropsychology through mechanism-explicit reasoning, simulated cases, and local educational drafting and export.",
  },
  {
    t: "No diagnosis or treatment",
    b: "Nothing on this platform should be used to assign a diagnosis, plan treatment, or guide care for a real person.",
  },
  {
    t: "Fictional and synthetic cases only",
    b: "Every case on the platform is fictional and synthetic. No real patient material is included or accepted.",
  },
  {
    t: "No emergency use",
    b: "This platform must not be used in any situation involving risk of harm. People in crisis should contact local emergency services or recognized crisis lines.",
  },
  {
    t: "No patient monitoring",
    b: "Open Mechanism Lab does not collect, store, or process information about identifiable individuals receiving care.",
  },
  {
    t: "No clinical decision support",
    b: "Mechanism fingerprints, confidence scores, and formulation summaries are educational artifacts. They are not validated decision-support outputs.",
  },
  {
    t: "Draft author standards",
    b: "Anyone drafting locally must cite sources, declare uncertainty, distinguish established findings from speculative interpretations, and treat all entries as provisional study material.",
  },
  {
    t: "Local drafting and study tool",
    b: "This is a local educational practice platform. Drafts are saved in the user's browser only — there is no server, account system, or community review queue. Sharing happens through JSON export, not a submission pipeline.",
  },
  {
    t: "Citation and evidence standards",
    b: "Empirical claims must be linked to peer-reviewed literature, registered reports, or well-documented preprints. Strength of evidence is labeled on every mechanism.",
  },
];

function EthicsPage() {
  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground">
          § 07 · Ethics & Scope
        </div>
        <h1 className="font-serif text-5xl text-ink">Ethics & Scope</h1>
        <p className="text-foreground/75 max-w-2xl">
          Open science deserves explicit limits. These commitments define what Open Mechanism Lab
          is, and what it is not.
        </p>
      </header>

      <div className="border-2 border-rust bg-rust/5 p-6 max-w-3xl">
        <div className="text-[10px] font-mono uppercase tracking-widest text-rust">
          Principal disclaimer
        </div>
        <p className="mt-2 font-serif text-xl text-ink leading-snug">
          Open Mechanism Lab is not a medical device, therapy platform, diagnostic system, or
          clinical decision-support tool. It is an educational atlas platform for simulated clinical
          psychology and neuropsychology learning.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {sections.map((s, i) => (
          <section key={s.t} className="border-t-2 border-ink pt-4">
            <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              § {String(i + 1).padStart(2, "0")}
            </div>
            <h2 className="font-serif text-2xl text-ink mt-1">{s.t}</h2>
            <p className="mt-2 text-foreground/85 leading-relaxed">{s.b}</p>
          </section>
        ))}
      </div>

      <div className="border hairline bg-card p-6">
        <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground">
          § A note on confidence scores
        </div>
        <p className="mt-2 text-sm text-foreground/85">
          Throughout the atlas you will see numbers labeled{" "}
          <span className="font-mono">educational formulation weight</span> or{" "}
          <span className="font-mono">mechanism weight</span>. These are teaching weights chosen for
          educational purposes. They are not validated probabilities, not Bayesian posteriors over
          real cases, and not clinical recommendations.
        </p>
      </div>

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
          <p className="mt-3 text-sm text-foreground/85 tracking-normal">
            Read a fictional case → formulate by mechanism → compare competing formulations → write
            a falsification test → build a symptom loop → export the draft locally.
          </p>
        </div>
      </section>

      <section className="flex flex-wrap gap-2 text-[10px] font-mono">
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
          <span key={t} className="border border-amber/50 text-amber px-2 py-1 tracking-normal">
            {t}
          </span>
        ))}
      </section>
    </div>
  );
}
