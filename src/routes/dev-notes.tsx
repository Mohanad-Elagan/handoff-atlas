import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/dev-notes")({
  head: () => ({
    meta: [
      { title: "Developer Notes — Open Mechanism Lab" },
      {
        name: "description",
        content:
          "Handoff README: project structure, data model, and local-storage behavior for Open Mechanism Lab.",
      },
    ],
  }),
  component: DevNotesPage,
});

function DevNotesPage() {
  return (
    <article className="space-y-10 max-w-3xl">
      <header className="space-y-3">
        <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground">
          § 13 · Developer Notes
        </div>
        <h1 className="font-serif text-5xl text-ink leading-[1.05]">
          Developer Notes <span className="italic text-indigo">/ README</span>
        </h1>
        <p className="text-foreground/75">
          Handoff README for anyone forking, extending, or continuing Open Mechanism Lab in Cursor,
          Codex, or any other editor.
        </p>
        <p className="text-[14px] text-foreground/75 italic">
          Current V1 is a static / local educational practice platform. It uses structured
          TypeScript data, browser localStorage for drafts and progress, and JSON export for manual
          sharing.
        </p>
      </header>

      <Section n="01" title="Project purpose">
        <p>
          Open Mechanism Lab is a student-first educational platform for practicing{" "}
          <em>mechanism-based</em> case formulation in clinical psychology, neuropsychology, and
          related cognitive-neuroscience courses, using fictional cases.
        </p>
        <p className="mt-2">
          It is <strong>not</strong> a therapy app, diagnosis tool, clinician dashboard, clinical
          decision support system, medical device, or patient-facing product.
        </p>
      </Section>

      <Section n="02" title="Current V1 scope">
        <ul className="list-disc pl-5 space-y-1">
          <li>
            Mechanism Atlas, Graph Explorer, Formulation Arena, Symptom Loop Builder, Practice Mode,
            Learning Paths, Learning Levels, Evidence Standards, local Draft tool, Ethics &amp;
            Scope, About &amp; FAQ.
          </li>
          <li>
            All cases are <strong>fictional and synthetic</strong>. No real patient data.
          </li>
          <li>
            Formulation weights are <strong>educational teaching weights</strong>, not clinical
            probabilities.
          </li>
          <li>
            Citations are starting points — students should verify them against primary literature.
          </li>
          <li>No accounts, no server, no analytics, no community review queue.</li>
        </ul>
      </Section>

      <Section n="03" title="Route map">
        <pre className="font-mono text-xs bg-ink text-paper p-4 whitespace-pre-wrap">{`/                home
/workspace       local student workspace
/practice        four practice exercises with educational feedback
/arena           case index
/arena/:id       individual fictional case
/atlas           mechanism index
/atlas/:id       mechanism entry
/graph           interactive mechanism network
/loops           symptom loop builder
/learning-paths  four educational tracks
/levels          beginner / intermediate / advanced / educator
/evidence        evidence standards and learning workflow
/submit          local draft tool (Draft a Contribution)
/ethics          ethics & scope
/about           about, FAQ, privacy, feedback
/dev-notes       this page`}</pre>
      </Section>

      <Section n="04" title="Component map">
        <pre className="font-mono text-xs bg-ink text-paper p-4 whitespace-pre-wrap">{`src/components/
  Layout.tsx              // sidebar + top/bottom safety strips
  FalsificationCard.tsx   // reusable falsification + EducationalOnlyBadge
  ui/                     // shadcn-style primitives`}</pre>
      </Section>

      <Section n="05" title="Data file structure">
        <p>All content lives in typed TypeScript modules — no database, no fetch.</p>
        <pre className="font-mono text-xs bg-ink text-paper p-4 mt-2 whitespace-pre-wrap">{`src/lib/
  atlas-data.ts           // mechanisms, cases, formulations
  extra-data.ts           // mechEdges, graphLayout, falsificationTests,
                          // evidenceBadges, mechanismBadges, loopTimeSeries
  learning-paths-data.ts  // four learning tracks + scope sentence
  benchmark-data.ts       // rubric + practice cases
  local-store.ts          // localStorage helpers + copy/export utilities`}</pre>
        <p className="mt-2">
          Each data array is strongly typed. Adding a new mechanism only requires appending an
          object to <code className="font-mono text-xs">mechanisms[]</code>.
        </p>
      </Section>

      <Section n="06" title="Local storage and export behavior">
        <p>
          All persistence is local. Drafts and progress live in{" "}
          <code className="font-mono text-xs">window.localStorage</code> under the{" "}
          <code className="font-mono text-xs">oml:*</code> namespace (see{" "}
          <code className="font-mono text-xs">LS_KEYS</code> in{" "}
          <code className="font-mono text-xs">local-store.ts</code>).
        </p>
        <ul className="list-disc pl-5 space-y-1 mt-2">
          <li>
            <code className="font-mono text-xs">oml:workspace:level:v1</code> — selected learning
            level
          </li>
          <li>
            <code className="font-mono text-xs">oml:practice-draft:v1</code> — Practice Mode draft
            text
          </li>
          <li>
            <code className="font-mono text-xs">oml:completed-practice:v1</code> — completed
            practice keys
          </li>
          <li>
            <code className="font-mono text-xs">oml:loop-draft:v1</code>,{" "}
            <code className="font-mono text-xs">oml:arena-draft:v1</code>,{" "}
            <code className="font-mono text-xs">oml:submit-draft:v1</code> — local drafts
          </li>
        </ul>
        <p className="mt-2">
          Export is handled by <code className="font-mono text-xs">exportJson()</code> and{" "}
          <code className="font-mono text-xs">copyText()</code>. No data leaves the browser.
        </p>
      </Section>

      <Section n="07" title="Safety language contract">
        <p>
          Every page must carry visible safety language. Use the labels from{" "}
          <code className="font-mono">Layout.tsx</code> and{" "}
          <code className="font-mono">FalsificationCard.tsx</code>'s{" "}
          <code className="font-mono">EducationalOnlyBadge</code>. Required globally:
        </p>
        <div className="flex flex-wrap gap-2 text-[10px] font-mono uppercase tracking-widest mt-2">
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
          ].map((l) => (
            <span key={l} className="border border-amber/50 text-amber px-2 py-1">
              {l}
            </span>
          ))}
        </div>
      </Section>

      <Section n="08" title="Content editing guide">
        <ol className="list-decimal pl-5 space-y-1">
          <li>
            To add a mechanism: append to <code className="font-mono text-xs">mechanisms[]</code> in{" "}
            <code className="font-mono text-xs">atlas-data.ts</code> and add an entry in{" "}
            <code className="font-mono text-xs">mechanismBadges</code> +{" "}
            <code className="font-mono text-xs">graphLayout</code> in{" "}
            <code className="font-mono text-xs">extra-data.ts</code>.
          </li>
          <li>
            To add a case: append to <code className="font-mono text-xs">cases[]</code> in{" "}
            <code className="font-mono text-xs">atlas-data.ts</code>. Keep all cases fictional and
            synthetic.
          </li>
          <li>
            To edit a learning track: update{" "}
            <code className="font-mono text-xs">learning-paths-data.ts</code>.
          </li>
          <li>
            To revise safety labels: edit <code className="font-mono text-xs">Layout.tsx</code>,{" "}
            <code className="font-mono text-xs">FalsificationCard.tsx</code>, and the safety strips
            in each route.
          </li>
        </ol>
      </Section>

      <Section n="09" title="Cursor handoff checklist">
        <ul className="list-disc pl-5 space-y-1">
          <li>
            Clone the repo and run <code className="font-mono text-xs">bun install</code> (or{" "}
            <code className="font-mono text-xs">npm install</code>).
          </li>
          <li>
            Open in Cursor; the project uses TanStack Start v1 with file-based routing under{" "}
            <code className="font-mono text-xs">src/routes/</code>.
          </li>
          <li>
            Do not edit <code className="font-mono text-xs">src/routeTree.gen.ts</code> by hand — it
            is auto-generated.
          </li>
          <li>Keep all safety labels visible on every page.</li>
          <li>
            Preserve the academic atlas identity (serif typography, ivory background, charcoal text,
            indigo accents, amber safety tags).
          </li>
        </ul>
      </Section>

      <Section n="10" title="License & attribution">
        <p>
          Content licensed <strong>CC BY-SA 4.0</strong>. Code licensed <strong>MIT</strong>. See{" "}
          <Link to="/about" className="text-indigo hover:underline">
            About
          </Link>{" "}
          for the public-facing summary.
        </p>
      </Section>
    </article>
  );
}

function Section({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <div className="flex items-baseline justify-between border-b hairline pb-2">
        <h2 className="font-serif text-2xl text-ink">
          § {n} — {title}
        </h2>
      </div>
      <div className="text-sm text-foreground/85 leading-relaxed space-y-2">{children}</div>
    </section>
  );
}
