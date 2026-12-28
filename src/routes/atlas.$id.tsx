import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect } from "react";
import { mechanisms, evidenceColor, type Mechanism } from "@/lib/atlas-data";
import {
  mechEdges,
  competingExplanations,
  falsificationTests,
  versionHistory,
  evidenceBadges,
  mechanismBadges,
  edgeTextColor,
} from "@/lib/extra-data";
import { FalsificationCard, EducationalOnlyBadge } from "@/components/FalsificationCard";
import { trackRecentMechanism } from "@/lib/local-store";

export const Route = createFileRoute("/atlas/$id")({
  loader: ({ params }) => {
    const m = mechanisms.find((x) => x.id === params.id);
    if (!m) throw notFound();
    return { m };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.m.name} — Mechanism Atlas — Open Mechanism Lab` },
          { name: "description", content: loaderData.m.definition },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <div className="p-12 font-mono text-sm">
      Mechanism not found.{" "}
      <Link className="text-indigo" to="/atlas">
        Return to atlas →
      </Link>
    </div>
  ),
  errorComponent: () => (
    <div className="p-12 font-mono text-sm text-rust">Failed to load mechanism.</div>
  ),
  component: MechanismDetail,
});

function MechanismDetail() {
  const { m } = Route.useLoaderData() as { m: Mechanism };
  const incident = mechEdges.filter((e) => e.from === m.id || e.to === m.id);
  const competing = competingExplanations[m.id] ?? [];
  const tests = falsificationTests[m.id] ?? [];
  const versions = versionHistory[m.id] ?? [];
  const badges = mechanismBadges[m.id] ?? [];
  const citation = `Open Mechanism Lab. (2026). "${m.name}." Open Mechanism Lab Atlas, Entry ${m.code}. Educational use only.`;

  useEffect(() => {
    trackRecentMechanism(m.id);
  }, [m.id]);

  return (
    <article className="space-y-10">
      <header className="space-y-3">
        <div className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground">
          <Link to="/atlas" className="hover:text-ink">
            ← Atlas
          </Link>
          <span>·</span>
          <span>{m.code}</span>
          <EducationalOnlyBadge />
        </div>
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
        <h1 className="font-serif text-5xl text-ink leading-[1.05]">{m.name}</h1>
      </header>

      <Section title="§ 01 — Mechanism summary">
        <p className="text-lg text-foreground/85 leading-relaxed">{m.definition}</p>
        <p className="mt-3 text-[15px] text-foreground/75 italic border-l-2 border-indigo/40 pl-3">
          {m.studentExplanation}
        </p>
        <p className="mt-3 text-[10px] font-mono text-amber tracking-normal">{m.safetyNote}</p>
      </Section>

      <Section title="§ 01b — In fictional student cases">
        <p className="text-foreground/85">{m.fictionalCaseExample}</p>
      </Section>

      <Section title="§ 01c — Common confusion">
        <p className="text-foreground/85">{m.commonConfusion}</p>
      </Section>

      <Section title="§ 01d — Falsification question">
        <p className="text-foreground/85">{m.falsificationQuestion}</p>
      </Section>

      <Section title="§ 02 — Why it matters clinically (educational)">
        <p className="text-foreground/85">{m.clinicalRelevance}</p>
        <p className="mt-2 text-[10px] font-mono text-amber tracking-normal">
          Educational framing — not a diagnostic claim, not treatment guidance.
        </p>
      </Section>

      <Section title="§ 03 — Neuropsychological relevance">
        <p className="text-foreground/85">{m.neuropsychRelevance}</p>
      </Section>

      <Section title="§ 04 — Common symptom patterns">
        <ul className="grid sm:grid-cols-2 gap-2 text-sm">
          {m.symptoms.map((s) => (
            <li key={s} className="flex items-baseline gap-2">
              <span className="font-mono text-[10px] text-indigo">◇</span>
              {s}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="§ 05 — Assessment links">
        <div className="flex flex-wrap gap-2">
          {m.assessments.map((a) => (
            <span key={a} className="text-xs font-mono border hairline px-2 py-1 bg-card">
              {a}
            </span>
          ))}
        </div>
      </Section>

      <Section title="§ 06 — Computational interpretation">
        <div className="bg-ink/[0.03] border-l-2 border-indigo px-4 py-3 font-mono text-sm leading-relaxed text-foreground/85">
          {m.computational}
        </div>
      </Section>

      <Section title="§ 07 — Competing explanations">
        <div className="grid sm:grid-cols-2 gap-2">
          {competing.map((c) => (
            <div key={c} className="border hairline bg-card p-3 text-sm flex items-baseline gap-2">
              <span className="font-mono text-[10px] text-rust">≠</span>
              {c}
            </div>
          ))}
        </div>
      </Section>

      <Section title="§ 08 — Falsification tests">
        <div className="grid md:grid-cols-2 gap-3">
          {tests.map((t, i) => (
            <FalsificationCard key={i} {...t} idx={i} />
          ))}
        </div>
      </Section>

      <Section title="§ 09 — Related mechanisms (atlas edges)">
        <ul className="text-sm space-y-1">
          {incident.map((e, i) => {
            const other = e.from === m.id ? e.to : e.from;
            const dir = e.from === m.id ? "→" : "←";
            const name = mechanisms.find((x) => x.id === other)?.name ?? other;
            return (
              <li key={i} className="flex items-baseline gap-2">
                <span className={`font-mono text-xs ${edgeTextColor[e.kind]}`}>
                  {dir} {e.kind}
                </span>
                <Link
                  to="/atlas/$id"
                  params={{ id: other }}
                  className="hover:text-indigo underline-offset-2 hover:underline"
                >
                  {name}
                </Link>
                {e.note && <span className="text-xs text-muted-foreground italic">— {e.note}</span>}
              </li>
            );
          })}
        </ul>
      </Section>

      <Section title="§ 10 — Linked fictional case">
        <div className="border hairline bg-card p-4 text-sm">
          <div className="font-serif text-lg text-ink">{m.exampleCase}</div>
          <div className="text-[10px] font-mono uppercase tracking-widest text-amber mt-1">
            Fictional educational case — not a real patient
          </div>
          {m.linkedCaseId ? (
            <Link
              to="/arena/$id"
              params={{ id: m.linkedCaseId }}
              className="text-xs font-mono uppercase tracking-widest text-indigo hover:text-ink mt-2 inline-block"
            >
              Open case in Formulation Arena →
            </Link>
          ) : (
            <Link
              to="/arena"
              className="text-xs font-mono uppercase tracking-widest text-indigo hover:text-ink mt-2 inline-block"
            >
              Browse fictional case library →
            </Link>
          )}
        </div>
      </Section>

      <Section title="§ 11 — Open questions">
        <ol className="space-y-1 text-sm">
          <li>1. What measurement most cleanly isolates this mechanism from neighbors?</li>
          <li>2. How does it interact with sleep, stress, and development?</li>
          <li>3. What is the minimal computational formulation that captures its dynamics?</li>
          <li>
            4. Which model parameters would shift this mechanism in an educational simulation?
          </li>
        </ol>
      </Section>

      <Section title="§ 12 — Evidence badges">
        <div className="flex flex-wrap gap-1.5">
          {badges.map((b) => {
            const def = evidenceBadges.find((x) => x.id === b)!;
            return (
              <span
                key={b}
                className={`text-[10px] font-mono uppercase tracking-wider border px-2 py-0.5 ${def.color}`}
              >
                {def.label}
              </span>
            );
          })}
        </div>
      </Section>

      <Section title="§ 13 — Revision notes">
        <p className="text-[11px] font-mono text-muted-foreground mb-2">
          Illustrative editorial milestones for this seed entry — not a live version-control system.
        </p>
        <ol className="space-y-1 text-sm">
          {versions.map((v) => (
            <li
              key={v.v}
              className="grid grid-cols-1 sm:grid-cols-[64px_96px_140px_1fr] gap-1 sm:gap-3 border-b border-dashed hairline pb-1.5"
            >
              <span className="font-mono text-xs text-indigo">{v.v}</span>
              <span className="font-mono text-xs text-muted-foreground">{v.date}</span>
              <span className="text-xs">{v.author}</span>
              <span className="text-sm">{v.change}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="§ 14 — Suggested citation">
        <pre className="font-mono text-xs bg-ink text-paper p-4 whitespace-pre-wrap leading-relaxed">
          {citation}
        </pre>
      </Section>

      <div className="border-t hairline pt-6 flex flex-wrap gap-3">
        <Link to="/submit" className="bg-ink text-paper px-4 py-2 text-sm hover:bg-indigo">
          Suggest an improvement →
        </Link>
        <Link to="/graph" className="border hairline px-4 py-2 text-sm hover:border-ink">
          View in mechanism graph
        </Link>
        <Link
          to="/atlas"
          className="ml-auto text-sm font-mono text-muted-foreground hover:text-ink"
        >
          ← Back to atlas
        </Link>
      </div>
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground border-b hairline pb-1">
        {title}
      </h2>
      <div>{children}</div>
    </section>
  );
}
