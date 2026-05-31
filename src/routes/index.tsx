import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteFooter } from "@/components/SiteLayout";
import { PathwayCanvas } from "@/components/PathwayCanvas";
import { RiskFingerprint } from "@/components/RiskFingerprint";
import { HandoffTester } from "@/components/HandoffTester";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  AlertTriangle,
  Compass,
  Shuffle,
  Waves,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { MechanismKey } from "@/lib/cdfs";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({
    meta: [
      {
        title: "Handoff Atlas — Mapping where mental-health care breaks",
      },
      {
        name: "description",
        content:
          "A data-driven map of where mental-health care breaks — and how to keep people connected. Handoff Atlas models care-handoff failure across the full pathway: pre-care hesitation, counseling, active clinical care, referral handoff, and post-clinical follow-up.",
      },
      { property: "og:title", content: "Handoff Atlas" },
      {
        property: "og:description",
        content:
          "Disengagement is not a single event. It is a pathway failure. Handoff Atlas models the handoff before it fails.",
      },
    ],
  }),
});

const DEMO_PATHWAY = [
  { key: "pre_clinical" as const, count: 4, risk: 38 },
  { key: "counseling" as const, count: 5, risk: 44 },
  { key: "active_clinical" as const, count: 7, risk: 52, highlight: true },
  { key: "referral_transition" as const, count: 3, risk: 71 },
  { key: "post_clinical" as const, count: 3, risk: 47 },
];

type DemoCase = {
  id: string;
  title: string;
  stage: string;
  stageColor: string;
  risk: number;
  category: "low" | "moderate" | "high";
  mechanisms: Record<MechanismKey, number>;
  primary: MechanismKey;
  secondary: MechanismKey;
  why: string;
  action: string;
};

const DEMO_CASES: DemoCase[] = [
  {
    id: "CASE-A",
    title: "Pre-care hesitation",
    stage: "Pre-clinical · considering support",
    stageColor: "from-sky-50 to-white border-sky-200",
    risk: 48,
    category: "moderate",
    mechanisms: {
      clarity: 2.8,
      hope_expectancy: 2.4,
      fit_alliance: 1.6,
      emotional_avoidance: 1.4,
      executive_function: 1.2,
      practical_barrier: 1.0,
      relapse_warning: 0.6,
    },
    primary: "clarity",
    secondary: "hope_expectancy",
    why: "Self-report suggests the person understands they may need support but cannot picture the next step, and does not yet believe continuing will help.",
    action:
      "Send a simplified next-step plan with normalizing language; offer a brief, low-commitment intake conversation.",
  },
  {
    id: "CASE-B",
    title: "Referral handoff failure",
    stage: "Referral transition",
    stageColor: "from-rose-50 to-white border-rose-200",
    risk: 78,
    category: "high",
    mechanisms: {
      clarity: 1.0,
      hope_expectancy: 1.4,
      fit_alliance: 1.2,
      emotional_avoidance: 1.6,
      executive_function: 3.2,
      practical_barrier: 3.4,
      relapse_warning: 1.0,
    },
    primary: "practical_barrier",
    secondary: "executive_function",
    why: "Scheduling, cost, or insurance friction is colliding with planning/organization load right at the provider handoff — the silent dropout zone.",
    action:
      "Route to care navigator with one-click scheduling and a single reminder cadence; close the loop with the receiving provider.",
  },
  {
    id: "CASE-C",
    title: "Post-discharge relapse warning",
    stage: "Post-clinical follow-up",
    stageColor: "from-amber-50 to-white border-amber-200",
    risk: 62,
    category: "high",
    mechanisms: {
      clarity: 1.2,
      hope_expectancy: 1.8,
      fit_alliance: 1.4,
      emotional_avoidance: 2.6,
      executive_function: 1.4,
      practical_barrier: 1.2,
      relapse_warning: 3.0,
    },
    primary: "relapse_warning",
    secondary: "emotional_avoidance",
    why: "Self-reported sleep, isolation, and rumination signals have re-emerged since discharge, alongside avoidance of re-contact.",
    action:
      "Offer booster-session invitation and a clinician-reviewed follow-up check-in within 7 days.",
  },
];

function Landing() {
  return (
    <div className="min-h-screen bg-white">
      {/* ===== SIMULATOR-FIRST HERO (dark) ===== */}
      <header className="relative overflow-hidden bg-slate-950 text-slate-100">
        {/* electric-blue glow accents */}
        <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[460px] w-[820px] rounded-full bg-sky-500/20 blur-[120px]" />
        <div className="pointer-events-none absolute top-24 right-0 h-[300px] w-[300px] rounded-full bg-indigo-500/10 blur-[100px]" />

        <TopNav />

        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 pt-10 sm:pt-12 pb-12 text-center">
          <p className="text-[11px] uppercase tracking-[0.22em] text-sky-300/90 font-semibold">
            Disengagement is not a single event. It is a pathway failure.
          </p>

          <h1 className="mt-3 text-[32px] sm:text-[44px] lg:text-[52px] font-semibold tracking-tight text-white leading-[1.05] text-balance">
            Simulate a care handoff{" "}
            <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">
              before it fails
            </span>
            .
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-base sm:text-lg text-slate-200 font-medium">
            Find where mental-health care breaks before the person disappears.
          </p>

          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 leading-relaxed">
            Choose a pathway stage and friction pattern. Handoff Atlas estimates synthetic
            handoff-failure risk, explains why the next step may fail, and surfaces a
            clinician-reviewed next move.
          </p>

          {/* Simulator */}
          <div className="mt-7">
            <HandoffTester />
          </div>

          {/* Status badges */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <StatusBadge tone="amber" label="Synthetic demo mode" />
            <StatusBadge tone="sky" label="CDFS friction scale ready" />
            <StatusBadge tone="emerald" label="Pathway model online" />
            <StatusBadge tone="slate" label="No real client data" />
            <StatusBadge tone="sky" label="Research prototype" />
          </div>

          {/* Try it safely */}
          <p className="mx-auto mt-4 max-w-2xl text-[11px] text-slate-400 leading-relaxed">
            Public demo uses synthetic data only. This is not a diagnostic tool, treatment tool,
            emergency service, or replacement for licensed clinical care.
          </p>
        </div>
      </header>

      {/* === Three explanation blocks === */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
        <div className="grid gap-3 md:grid-cols-3">
          <Pillar icon={<Compass className="h-4 w-4" />} title="Where care breaks">
            Every step — first appointment, return visit, referral, post-discharge — is a handoff
            where people quietly fall out of care.
          </Pillar>
          <Pillar icon={<AlertTriangle className="h-4 w-4" />} title="Why the handoff may fail">
            A short check-in surfaces the friction behind a stalled step: an unclear next move,
            avoidance, planning overload, practical barriers, or fading hope.
          </Pillar>
          <Pillar
            icon={<CheckCircle2 className="h-4 w-4" />}
            title="What clinician-reviewed action comes next"
          >
            Handoff Atlas suggests a matched next move a clinician reviews and approves — it never
            acts on its own.
          </Pillar>
        </div>
      </section>

      {/* === HOW TO USE THIS DEMO === */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-2">
        <p className="text-[10px] uppercase tracking-[0.18em] text-sky-700 font-semibold">
          How to use this demo
        </p>
        <h2 className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight text-slate-950">
          Three steps to a synthetic handoff estimate
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <Step
            n="01"
            title="Select a care pathway stage"
            body="Pick where the person is — from pre-care hesitation to post-discharge follow-up."
          />
          <Step
            n="02"
            title="Choose the friction pattern"
            body="Set the main friction, barriers, clarity, and hope that may block the next step."
          />
          <Step
            n="03"
            title="Review the estimate"
            body="Read the synthetic risk, why it may fail, and the clinician-reviewed next move."
          />
        </div>
      </section>

      {/* === PATHWAY CANVAS (signature visual, below the fold) === */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-4">
        <div className="rounded-2xl border border-[var(--line-hairline)] bg-white p-4 sm:p-5 relative shadow-[0_1px_0_rgba(15,23,42,0.04),0_24px_60px_-40px_rgba(15,23,42,0.25)]">
          <div className="flex flex-wrap items-end justify-between gap-2 mb-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-sky-700 font-semibold">
                Care Pathway Intelligence Canvas
              </p>
              <h2 className="text-base sm:text-lg font-semibold text-slate-900 mt-0.5">
                Where is care continuity breaking right now?
              </h2>
            </div>
            <Link
              to="/dashboard"
              className="text-xs text-sky-700 hover:text-sky-900 inline-flex items-center gap-1"
            >
              Open dashboard <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <PathwayCanvas data={DEMO_PATHWAY} />
        </div>
      </section>

      {/* === THE PROBLEM IN 30 SECONDS === */}
      <section className="bg-slate-950 text-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
          <p className="text-[10px] uppercase tracking-[0.18em] text-sky-400 font-semibold">
            The problem in 30 seconds
          </p>
          <h2 className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight text-white max-w-3xl">
            People rarely fail care because they stopped caring. They fail at the handoffs.
          </h2>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            <ProblemCard n="01" title="It is not a motivation problem">
              People often do not fail care because they do not care. The intent to get better is
              usually there — the connection to the next step is what breaks.
            </ProblemCard>
            <ProblemCard n="02" title="Care breaks at the handoffs">
              Disengagement happens at booking, intake, the return visit, the referral, the
              between-session homework, and post-discharge follow-up — the seams between steps.
            </ProblemCard>
            <ProblemCard n="03" title="Handoff Atlas maps the break">
              Handoff Atlas maps where the pathway is breaking, why it is breaking, and what
              clinician-reviewed next move may help — before the appointment is missed.
            </ProblemCard>
          </div>
          <div className="mt-5 rounded-xl border border-sky-900/60 bg-sky-950/40 px-4 py-3 text-sm text-sky-100 leading-relaxed">
            <span className="font-semibold text-white">
              Disengagement is not a single event. It is a pathway failure.
            </span>{" "}
            Pre-care hesitation → counseling engagement → active clinical care → referral handoff →
            post-clinical follow-up.
          </div>
        </div>
      </section>

      {/* === DEMO CASE WALKTHROUGH === */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
        <div className="flex items-end justify-between flex-wrap gap-2 mb-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-sky-700 font-semibold">
              Demo case walkthrough
            </p>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-950">
              Three pathway failure modes — end-to-end
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Each synthetic case shows pathway stage, prototype risk score, risk fingerprint,
              mechanism rationale, and a clinician-reviewed recommended action.
            </p>
          </div>
          <Button asChild size="sm" variant="outline" className="border-slate-300">
            <Link to="/dashboard">
              Open in clinician dashboard <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {DEMO_CASES.map((c) => (
            <DemoCaseCard key={c.id} c={c} />
          ))}
        </div>
      </section>

      {/* === USE CASES (kept) === */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-10">
        <div className="flex items-end justify-between flex-wrap gap-2 mb-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-sky-700 font-semibold">
              Where continuity breaks
            </p>
            <h2 className="text-xl font-semibold tracking-tight text-slate-950">
              Pathway failure modes the system watches for
            </h2>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          <UseCase
            icon={<Compass className="h-4 w-4" />}
            tag="Pre-care hesitation"
            stage="Pre-clinical → Counseling"
            body="Clarity and hope mechanisms suggest a person considering support but unable to take the first step."
            mechs={["Clarity", "Hope / expectancy"]}
          />
          <UseCase
            icon={<Shuffle className="h-4 w-4" />}
            tag="Referral handoff failure"
            stage="Active clinical → Referral"
            body="Practical-barrier and executive-function friction spike during provider transitions — the silent dropout zone."
            mechs={["Practical barrier", "Executive function"]}
            accent
          />
          <UseCase
            icon={<Waves className="h-4 w-4" />}
            tag="Post-discharge relapse warning"
            stage="Post-clinical"
            body="Self-reported warning signs (sleep, isolation, rumination) trigger booster-session recommendations."
            mechs={["Relapse warning", "Emotional avoidance"]}
          />
        </div>
      </section>

      {/* === WHY THIS IS DIFFERENT === */}
      <section className="bg-gradient-to-b from-white to-slate-50 border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
          <div className="grid lg:grid-cols-[1fr_1.4fr] gap-8 items-start">
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-sky-700 font-semibold">
                Why this is different
              </p>
              <h2 className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight text-slate-950">
                A care-handoff intelligence system — not another mental-health app.
              </h2>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Handoff Atlas focuses on the missing layer between needing help and actually staying
                connected to help. It uses cognitive-emotional friction plus pathway-stage data to
                explain why the next step may fail.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <DiffRow no>Not a therapy chatbot</DiffRow>
              <DiffRow no>Not a mood tracker</DiffRow>
              <DiffRow no>Not a diagnostic screener</DiffRow>
              <DiffRow no>Not an EHR</DiffRow>
              <DiffRow>A care-handoff intelligence system</DiffRow>
              <DiffRow>The missing layer between needing help and staying connected</DiffRow>
              <DiffRow>Cognitive-emotional friction + pathway-stage data</DiffRow>
              <DiffRow>Explains why the next step may fail</DiffRow>
            </div>
          </div>
        </div>
      </section>

      {/* === HOW IT WORKS === */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <p className="text-[10px] uppercase tracking-[0.18em] text-sky-700 font-semibold">
              Method
            </p>
            <h2 className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight text-slate-950">
              Rule-based today.
              <br />
              Mechanistic-statistical tomorrow.
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              A brief Care Disengagement Friction Scale (CDFS) check-in maps onto seven
              theory-driven mechanisms. Transparent scoring routes a mechanism-matched,
              clinician-reviewed next step — without ever replacing clinician judgment.
            </p>
            <div className="mt-3">
              <Link
                to="/model"
                className="text-xs text-sky-700 hover:text-sky-900 inline-flex items-center gap-1"
              >
                See the computational model <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-2 grid sm:grid-cols-3 gap-3">
            <Step
              n="01"
              title="Capture"
              body="60–90s CDFS check-in within the pathway stage the client is in."
            />
            <Step
              n="02"
              title="Map"
              body="Items resolve into seven cognitive-emotional and practical friction mechanisms."
            />
            <Step
              n="03"
              title="Route"
              body="Mechanism-matched, clinician-reviewed follow-up suggestion. Logged for research."
            />
          </div>
        </div>
      </section>

      {/* === WHO THIS IS FOR / WHAT THIS IS NOT === */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-sky-700 font-semibold">
              Who this is for
            </p>
            <h2 className="mt-1 text-xl font-semibold tracking-tight text-slate-950">
              Built for people studying and supporting care continuity
            </h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {[
                "Clinical psychology researchers",
                "Counseling centers",
                "Care navigators",
                "Digital mental-health builders",
                "Biostatistics / public-health researchers",
                "Students exploring clinical-science tools",
              ].map((w) => (
                <li
                  key={w}
                  className="flex items-start gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700"
                >
                  <CheckCircle2 className="h-4 w-4 text-sky-600 shrink-0 mt-0.5" />
                  <span className="leading-snug">{w}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-sky-700 font-semibold">
              What this is not
            </p>
            <h2 className="mt-1 text-xl font-semibold tracking-tight text-slate-950">
              Clear boundaries, by design
            </h2>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <DiffRow no>Not a therapy chatbot</DiffRow>
              <DiffRow no>Not a mood tracker</DiffRow>
              <DiffRow no>Not an emergency triage tool</DiffRow>
              <DiffRow no>Not a diagnostic screener</DiffRow>
              <DiffRow no>Not an EHR</DiffRow>
              <DiffRow no>Not for real patient data in the public demo</DiffRow>
            </div>
          </div>
        </div>
      </section>

      {/* === FEEDBACK / CONTACT === */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-10">
        <div className="rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 to-white p-5 sm:p-6 text-center">
          <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-950">
            Interested in piloting or giving feedback?
          </h2>
          <p className="mt-2 text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Handoff Atlas is a research prototype shared as a synthetic public demo. We would love
            to hear from researchers, clinics, and builders exploring care-continuity work. Please
            do not send any real patient or health information.
          </p>
          <div className="mt-4">
            <Button asChild size="sm" className="bg-slate-950 hover:bg-slate-800 text-white">
              <a href="mailto:hello@example.com?subject=Handoff%20Atlas%20feedback">
                Share feedback <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </Button>
            <p className="mt-2 text-[11px] text-slate-500">
              Placeholder contact — replace with your address before publishing. No data is
              collected on this site.
            </p>
          </div>
        </div>
      </section>

      {/* === Safety === */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-10">
        <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 sm:p-5 flex gap-3">
          <AlertTriangle className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
          <div className="text-sm text-amber-950 space-y-1.5 leading-relaxed">
            <p className="font-medium text-amber-900">Ethical prototype boundary</p>
            <p>
              This MVP is for research and educational use only. It does not diagnose, treat, triage
              emergencies, or replace licensed clinicians. All data shown is synthetic.
            </p>
            <p>
              If you are in immediate danger or crisis, contact emergency services or a local crisis
              hotline.
            </p>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

function TopNav() {
  const navClass =
    "hidden sm:inline-block rounded-md px-3 py-1.5 text-slate-300 hover:text-white hover:bg-white/5 transition-colors";
  return (
    <nav className="relative z-10 border-b border-white/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 font-semibold tracking-tight text-white">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-sky-500/20 ring-1 ring-sky-400/30">
            <span className="h-2 w-2 rounded-full bg-sky-400" />
          </span>
          Handoff Atlas
        </Link>
        <div className="flex items-center gap-1 text-sm">
          <a href="#test-a-handoff" className={navClass}>
            Simulator
          </a>
          <Link to="/dashboard" className={navClass}>
            Handoff Map
          </Link>
          <Link to="/analytics" className={navClass}>
            Risk Pattern
          </Link>
          <Link to="/model" className={navClass}>
            Research Model
          </Link>
          <Link to="/research" className={navClass}>
            Protocol
          </Link>
        </div>
      </div>
    </nav>
  );
}

function StatusBadge({
  tone,
  label,
}: {
  tone: "amber" | "sky" | "emerald" | "slate";
  label: string;
}) {
  const dot =
    tone === "amber"
      ? "bg-amber-400"
      : tone === "sky"
        ? "bg-sky-400"
        : tone === "emerald"
          ? "bg-emerald-400"
          : "bg-slate-400";
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-slate-300">
      <span className={"h-1.5 w-1.5 rounded-full " + dot} />
      {label}
    </span>
  );
}

function ProblemCard({
  n,
  title,
  children,
}: {
  n: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
      <div className="font-mono text-[10px] tracking-[0.18em] text-sky-400">§{n}</div>
      <div className="mt-1 text-sm font-semibold text-white">{title}</div>
      <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">{children}</p>
    </div>
  );
}

function Pillar({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-center gap-2">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-slate-100 text-sky-700">
          {icon}
        </span>
        <span className="text-sm font-semibold text-slate-900 leading-tight">{title}</span>
      </div>
      <p className="mt-2 text-xs text-slate-600 leading-relaxed">{children}</p>
    </div>
  );
}

function DemoCaseCard({ c }: { c: DemoCase }) {
  const toneRing =
    c.category === "high"
      ? "ring-rose-100"
      : c.category === "moderate"
        ? "ring-amber-100"
        : "ring-emerald-100";
  const scoreColor =
    c.category === "high"
      ? "text-rose-700"
      : c.category === "moderate"
        ? "text-amber-700"
        : "text-emerald-700";
  return (
    <div
      className={
        "rounded-2xl border bg-gradient-to-b " +
        c.stageColor +
        " p-4 shadow-sm ring-1 " +
        toneRing +
        " flex flex-col"
      }
    >
      <div className="flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-[0.18em] text-slate-500 font-mono">
          {c.id}
        </span>
        <span
          className={
            "text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full border " +
            (c.category === "high"
              ? "bg-rose-50 text-rose-800 border-rose-200"
              : c.category === "moderate"
                ? "bg-amber-50 text-amber-800 border-amber-200"
                : "bg-emerald-50 text-emerald-800 border-emerald-200")
          }
        >
          {c.category} · {c.risk}
        </span>
      </div>

      <h3 className="mt-1.5 text-base font-semibold text-slate-950">{c.title}</h3>
      <p className="text-[11px] text-slate-600 font-mono">{c.stage}</p>

      <div className="mt-2 -mx-1">
        <RiskFingerprint
          mechanisms={c.mechanisms}
          primary={c.primary}
          secondary={c.secondary}
          size={220}
        />
      </div>

      <div className="mt-1 text-[11px] text-slate-600">
        <span className="text-slate-500">Pathway-stage risk:</span>{" "}
        <span className={"font-semibold tabular-nums " + scoreColor}>{c.risk}/100</span>
      </div>

      <div className="mt-3 rounded-lg border border-slate-200 bg-white/80 p-2.5">
        <div className="text-[10px] uppercase tracking-[0.16em] text-slate-500 font-semibold">
          Why flagged
        </div>
        <p className="mt-0.5 text-xs text-slate-700 leading-relaxed">{c.why}</p>
      </div>

      <div className="mt-2 rounded-lg border border-sky-200 bg-sky-50/70 p-2.5">
        <div className="text-[10px] uppercase tracking-[0.16em] text-sky-800 font-semibold">
          Clinician-reviewed action
        </div>
        <p className="mt-0.5 text-xs text-slate-800 leading-relaxed">{c.action}</p>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <Button asChild size="sm" variant="outline" className="border-slate-300 h-8 text-xs">
          <Link to="/dashboard">
            Open in dashboard <ArrowRight className="h-3 w-3" />
          </Link>
        </Button>
        <span className="text-[10px] text-slate-500 font-mono">synthetic · prototype</span>
      </div>
    </div>
  );
}

function UseCase({
  icon,
  tag,
  stage,
  body,
  mechs,
  accent,
}: {
  icon: React.ReactNode;
  tag: string;
  stage: string;
  body: string;
  mechs: string[];
  accent?: boolean;
}) {
  return (
    <div
      className={
        "relative rounded-xl border p-4 bg-white transition hover:-translate-y-0.5 hover:shadow-md " +
        (accent ? "border-sky-300 ring-1 ring-sky-100" : "border-slate-200")
      }
    >
      <div className="flex items-center gap-2">
        <span
          className={
            "inline-flex h-7 w-7 items-center justify-center rounded-md " +
            (accent ? "bg-slate-950 text-sky-300" : "bg-slate-100 text-slate-700")
          }
        >
          {icon}
        </span>
        <span className="text-[10px] uppercase tracking-[0.18em] text-slate-500 font-mono">
          {stage}
        </span>
      </div>
      <h3 className="mt-2.5 text-sm font-semibold text-slate-950">{tag}</h3>
      <p className="mt-1 text-xs text-slate-600 leading-relaxed">{body}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {mechs.map((m) => (
          <span
            key={m}
            className="text-[10px] rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-slate-700"
          >
            {m}
          </span>
        ))}
      </div>
    </div>
  );
}

function DiffRow({ children, no }: { children: React.ReactNode; no?: boolean }) {
  return (
    <div
      className={
        "flex items-start gap-2 rounded-lg border bg-white px-3 py-2 text-sm " +
        (no ? "border-slate-200 text-slate-500" : "border-sky-200 text-slate-900")
      }
    >
      {no ? (
        <XCircle className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
      ) : (
        <CheckCircle2 className="h-4 w-4 text-sky-600 shrink-0 mt-0.5" />
      )}
      <span className="leading-snug">{children}</span>
    </div>
  );
}

function Step({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="text-[10px] font-mono text-sky-700 tracking-widest">{n}</div>
      <div className="mt-1 text-sm font-semibold text-slate-900">{title}</div>
      <p className="mt-1 text-xs text-slate-600 leading-relaxed">{body}</p>
    </div>
  );
}
