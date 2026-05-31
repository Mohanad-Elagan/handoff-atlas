import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/SiteLayout";
import { PathwayCanvas } from "@/components/PathwayCanvas";
import { RiskFingerprint } from "@/components/RiskFingerprint";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ClipboardList,
  LayoutDashboard,
  ArrowRight,
  Activity,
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

const DEMO_FINGERPRINT = {
  clarity: 1.2,
  fit_alliance: 1.6,
  emotional_avoidance: 2.4,
  executive_function: 3.1,
  practical_barrier: 1.8,
  hope_expectancy: 2.0,
  relapse_warning: 1.4,
};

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
    <PageShell>
      {/* === HERO === */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-[#f5f7fb] to-white" />
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-[360px] w-[720px] rounded-full bg-sky-200/30 blur-3xl -z-10" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-8 sm:pt-10 pb-6">
          <div className="grid gap-6 lg:gap-8 lg:grid-cols-[1.05fr_1fr] items-center">
            <div>
              <Badge
                variant="outline"
                className="rounded-full bg-white border-slate-200 text-slate-700 text-[10px] tracking-wider uppercase"
              >
                <span className="inline-flex h-1.5 w-1.5 rounded-full bg-sky-500 mr-1.5" />
                Handoff Atlas · care-handoff intelligence · v0.5
              </Badge>

              <h1 className="mt-3 text-[26px] sm:text-[34px] lg:text-[38px] font-semibold tracking-tight text-slate-950 leading-[1.12] text-balance">
                Disengagement is not a single event.{" "}
                <span className="inline-block">
                  <span className="text-slate-500">It is a </span>
                  <span className="bg-gradient-to-r from-sky-700 to-indigo-700 bg-clip-text text-transparent">
                    pathway&nbsp;failure
                  </span>
                  .
                </span>
              </h1>

              <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
                <span className="text-slate-900 font-medium">Handoff Atlas</span> is a data-driven
                map of where mental-health care breaks — and how to keep people connected. It models{" "}
                <span className="text-slate-900 font-medium">care-handoff failure</span> across the
                pathway and surfaces the{" "}
                <span className="text-slate-900 font-medium">cognitive-emotional friction</span>{" "}
                forming before the person disappears from the chart.
              </p>
              <p className="mt-3 text-sm text-slate-700 max-w-xl leading-relaxed border-l-2 border-sky-500 pl-3">
                Most systems record the missed appointment <em>after</em> it happens. Handoff Atlas
                models the handoff <strong>before</strong> it fails.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <Button asChild size="sm" className="bg-slate-950 hover:bg-slate-800 text-white">
                  <Link to="/dashboard">
                    <LayoutDashboard className="h-4 w-4" /> Open command center
                  </Link>
                </Button>
                <Button asChild size="sm" variant="outline" className="border-slate-300">
                  <Link to="/checkin">
                    <ClipboardList className="h-4 w-4" /> Run a check-in
                  </Link>
                </Button>
                <Button asChild size="sm" variant="ghost" className="text-slate-700">
                  <Link to="/research">
                    Research protocol <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              </div>

              <div className="mt-6 grid grid-cols-3 max-w-md gap-3 text-xs">
                <Metric k="5" v="pathway stages" />
                <Metric k="7" v="friction mechanisms" />
                <Metric k="60–90s" v="check-in" />
              </div>
            </div>

            {/* Hero fingerprint card — closer to hero text */}
            <div className="relative">
              <div className="absolute -inset-4 -z-10 bg-gradient-to-tr from-sky-100/40 via-transparent to-indigo-100/40 rounded-3xl blur-2xl" />
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_1px_0_rgba(15,23,42,0.04),0_20px_50px_-30px_rgba(15,23,42,0.25)]">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <Activity className="h-3 w-3 text-sky-600" /> Risk fingerprint · demo
                  </span>
                  <span className="font-mono">CLIENT-DEMO-04</span>
                </div>
                <div className="mt-1">
                  <RiskFingerprint
                    mechanisms={DEMO_FINGERPRINT}
                    primary="executive_function"
                    secondary="emotional_avoidance"
                    size={260}
                  />
                </div>
                <div className="mt-1 rounded-lg border border-sky-100 bg-sky-50/60 px-3 py-2 text-[11px] text-slate-700 leading-snug">
                  Executive-function friction is the dominant signal — clinician-reviewed
                  suggestion: reminder + one-click scheduling.
                </div>
              </div>
            </div>
          </div>

          {/* === Pathway Intelligence Canvas (signature visual) === */}
          <div className="mt-8 rounded-2xl border border-[var(--line-hairline)] bg-white p-4 sm:p-5 relative">
            <div className="flex flex-wrap items-end justify-between gap-2 mb-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-sky-700 font-semibold">
                  Care Pathway Intelligence Canvas
                </p>
                <h2 className="text-base font-semibold text-slate-900 mt-0.5">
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
            <div className="mt-3 grid sm:grid-cols-3 gap-2">
              <GuidedStep
                n="01"
                title="A care transition"
                body="A person reaches a step in the pathway — first appointment, referral, post-discharge."
              />
              <GuidedStep
                n="02"
                title="Cognitive-emotional friction"
                body="Clarity, fit, avoidance, executive load, practical barriers, hope, or relapse signals emerge."
              />
              <GuidedStep
                n="03"
                title="Clinician-reviewed next move"
                body="The system surfaces a mechanism-matched action a clinician can approve, never auto-execute."
              />
            </div>
          </div>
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
    </PageShell>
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

function Metric({ k, v }: { k: string; v: string }) {
  return (
    <div className="border-l-2 border-sky-500 pl-3">
      <div className="text-xl font-semibold text-slate-900 tabular-nums">{k}</div>
      <div className="text-[10px] uppercase tracking-widest text-slate-500">{v}</div>
    </div>
  );
}

function GuidedStep({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <div className="rounded-lg border border-[var(--line-hairline)] bg-[var(--surface-canvas)] p-3">
      <div className="flex items-baseline gap-2">
        <span className="font-mono text-[10px] text-[var(--ink-slate)] tracking-[0.18em]">
          §{n}
        </span>
        <span className="text-[13px] font-semibold text-[var(--ink-navy)]">{title}</span>
      </div>
      <p className="mt-1 text-[12px] leading-snug text-slate-600">{body}</p>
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
