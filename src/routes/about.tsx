import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About, FAQ & Privacy — Open Mechanism Lab" },
      {
        name: "description",
        content:
          "About the mission, frequently asked questions, privacy and data notice, and feedback channels for Open Mechanism Lab.",
      },
      { property: "og:title", content: "About — Open Mechanism Lab" },
      {
        property: "og:description",
        content: "Educational platform for mechanism-based clinical reasoning.",
      },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <article className="space-y-14 max-w-3xl">
      <header className="space-y-3">
        <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.3em] text-muted-foreground">
          <span>§ About</span>
          <span className="border border-amber/50 text-amber px-1.5 py-0.5">
            Educational Platform · Simulated Cases Only
          </span>
        </div>
        <h1 className="font-serif text-5xl text-ink leading-[1.05]">
          About <span className="italic text-indigo">Open Mechanism Lab</span>
        </h1>
        <p className="text-[16px] text-foreground/80 leading-relaxed">
          Open Mechanism Lab is an educational platform for practicing mechanism-based clinical
          psychology and neuropsychology reasoning through simulated cases, mechanism graphs,
          competing formulations, falsification tests, and local educational drafting and export.
        </p>
      </header>

      <Section title="Mission" n="01">
        <p>
          Students in clinical psychology, neuropsychology, cognitive neuroscience, and
          computational psychopathology lack open, structured tools for practicing mechanism-based
          case formulation. Open Mechanism Lab fills that gap with a structured atlas of mechanisms,
          simulated cases, and competing formulations.
        </p>
        <p className="mt-2">
          The platform is academic infrastructure — not a clinical tool. It is built to help
          students learn the structure of mechanistic reasoning before they ever encounter a real
          patient, and to give educators a shared, citable reference for teaching formulation.
        </p>
      </Section>

      <Section title="FAQ" n="02">
        <Faq
          q="Is this therapy?"
          a="No. Open Mechanism Lab does not deliver therapy, counseling, or any clinical intervention."
        />
        <Faq
          q="Is this diagnosis?"
          a="No. Nothing in this platform diagnoses, screens, or assesses any individual. Mechanism labels are educational concepts, not diagnostic categories."
        />
        <Faq
          q="Are the cases real?"
          a="No. Every case is fictional and synthetic. No real patient material is included."
        />
        <Faq
          q="Can I submit real patient information?"
          a="No. Never enter identifiable, clinical, or real patient material. The local draft tool accepts fictional and synthetic educational content only."
        />
        <Faq
          q="Is there a review or submission system?"
          a="No. The draft form is a local educational drafting tool — work is saved in your browser only and can be copied or exported as JSON. There are no accounts, no server, and no submission queue. Drafts can be used in class, supervision, or independent study, or shared manually if needed."
        />
        <Faq
          q="Can I use this for class?"
          a="Yes — as a teaching aid for mechanism-based formulation, competing hypotheses, and falsification reasoning. It is not a substitute for supervised clinical training."
        />
        <Faq
          q='What does "mechanism-based formulation" mean?'
          a="It is the practice of explaining a clinical pattern in terms of specific cognitive, affective, social, or neuropsychological processes that generate the symptoms — and then specifying observations that would weaken that explanation."
        />
      </Section>

      <Section title="Privacy & Data Notice" n="03">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>No real patient data should be entered into this platform.</li>
          <li>No clinical, identifiable, or protected health information should be submitted.</li>
          <li>All cases on the platform are fictional and synthetic only.</li>
          <li>
            Local drafts live only in your browser's{" "}
            <code className="font-mono text-xs">localStorage</code> and are never sent to a server.
          </li>
          <li>No accounts, analytics tracking, or persistent server-side storage are in use.</li>
        </ul>
      </Section>

      <Section title="Feedback & classroom use" n="04" sectionId="feedback">
        <p>
          Open Mechanism Lab is a local educational practice platform. Feedback and classroom use
          can be handled manually after deployment; there is no account system, server, or
          submission queue. Classroom collaboration happens outside the app — through assignments,
          discussion, or manual review of exported JSON drafts.
        </p>
        <ul className="list-disc pl-5 space-y-1.5 mt-2">
          <li>
            Use the Atlas, Arena, Practice Mode, Loop Builder, and Learning Paths directly in class
            or independent study.
          </li>
          <li>
            Export your local drafts as JSON to share with peers, instructors, or supervisors.
          </li>
          <li>
            Instructors can assign cases, mechanisms, and rubric items from the Evidence Standards
            page.
          </li>
        </ul>
      </Section>

      <Section title="License" n="05">
        <p>
          Content licensed <strong>CC BY-SA 4.0</strong>. Code license: <strong>MIT</strong>.
        </p>
      </Section>

      <div className="text-sm border-t hairline pt-6">
        <Link to="/ethics" className="text-indigo hover:text-ink">
          Read the full ethics & scope statement →
        </Link>
      </div>
    </article>
  );
}

function Section({
  n,
  title,
  children,
  sectionId,
}: {
  n: string;
  title: string;
  children: React.ReactNode;
  sectionId?: string;
}) {
  return (
    <section id={sectionId ?? n} className="space-y-3 scroll-mt-8">
      <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground">
        § {n} · {title}
      </div>
      <h2 className="font-serif text-3xl text-ink leading-snug">{title}</h2>
      <div className="text-foreground/80 leading-relaxed space-y-2">{children}</div>
    </section>
  );
}

function Faq({ q, a }: { q: string; a: string }) {
  return (
    <details className="border-l-2 border-indigo/40 pl-4 py-1 group">
      <summary className="cursor-pointer font-serif text-lg text-ink list-none flex items-baseline justify-between gap-3">
        <span>{q}</span>
        <span className="font-mono text-[10px] text-indigo group-open:rotate-90 transition-transform">
          ▸
        </span>
      </summary>
      <p className="mt-2 text-sm text-foreground/80">{a}</p>
    </details>
  );
}
