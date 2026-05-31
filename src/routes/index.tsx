import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteFooter } from "@/components/SiteLayout";
import { PathwayCanvas } from "@/components/PathwayCanvas";
import { RiskFingerprint } from "@/components/RiskFingerprint";
import { HandoffTester } from "@/components/HandoffTester";
import { Button } from "@/components/ui/button";
import { ArrowRight, AlertTriangle, Compass, CheckCircle2, XCircle } from "lucide-react";
import { MechanismKey } from "@/lib/cdfs";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({
    meta: [
      {
        title: "Handoff Atlas — Find the break before the handoff fails",
      },
      {
        name: "description",
        content:
          "Handoff Atlas maps where mental-health care continuity breaks — from first appointment to referral to post-discharge follow-up — using synthetic cognitive-emotional friction data.",
      },
      { property: "og:title", content: "Handoff Atlas" },
      {
        property: "og:description",
        content:
          "Disengagement is not a single event. It is a pathway failure. Handoff Atlas finds the break before the handoff fails.",
      },
    ],
  }),
});

const DEMO_PATHWAY = [
  { key: "pre_clinical" as const, label: "Pre-care hesitation", count: 4, risk: 38 },
  { key: "counseling" as const, label: "Counseling engagement", count: 5, risk: 44 },
  {
    key: "active_clinical" as const,
    label: "Active clinical care",
    count: 7,
    risk: 52,
    highlight: true,
  },
  { key: "referral_transition" as const, label: "Referral handoff", count: 3, risk: 71 },
  { key: "post_clinical" as const, label: "Post-discharge follow-up", count: 3, risk: 47 },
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
      {/* ===== HANDOFF STUDIO — split-screen workspace hero (dark) ===== */}
      <header className="relative overflow-hidden bg-slate-950 text-slate-100">
        {/* electric-blue glow accents */}
        <div className="pointer-events-none absolute -top-40 left-1/3 h-[460px] w-[820px] rounded-full bg-sky-500/20 blur-[120px]" />
        <div className="pointer-events-none absolute top-24 right-0 h-[300px] w-[300px] rounded-full bg-indigo-500/10 blur-[100px]" />

        <TopNav />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-6 pb-8">
          <div className="grid items-start gap-6 lg:grid-cols-[0.92fr_1.08fr]">
            {/* LEFT — problem statement + pathway mini-map */}
            <div className="pt-1">
              <p className="text-[11px] uppercase tracking-[0.2em] text-sky-300/90 font-semibold">
                Disengagement is not a single event. It is a pathway failure.
              </p>
              <h1 className="mt-2.5 text-[30px] sm:text-[38px] lg:text-[44px] font-semibold tracking-tight text-white leading-[1.06] text-balance">
                Find the{" "}
                <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">
                  break
                </span>{" "}
                before the handoff fails.
              </h1>
              <p className="mt-3 max-w-xl text-sm text-slate-300 leading-relaxed">
                Choose a care stage and friction pattern. Handoff Atlas estimates synthetic
                handoff-failure risk, explains why the next step may break, and surfaces a
                clinician-reviewed next move.
              </p>

              {/* Pathway mini-map */}
              <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-[10px] uppercase tracking-[0.16em] text-slate-400 font-semibold">
                    Care pathway · where it breaks
                  </span>
                  <Link
                    to="/dashboard"
                    className="text-[11px] text-sky-300 hover:text-sky-200 inline-flex items-center gap-1"
                  >
                    Pathway map <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
                <ol className="space-y-1.5">
                  {DEMO_PATHWAY.map((s) => (
                    <PathwayRow
                      key={s.key}
                      label={s.label}
                      risk={s.risk}
                      highlight={"highlight" in s && Boolean(s.highlight)}
                    />
                  ))}
                </ol>
              </div>

              {/* Status badges */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <StatusBadge tone="sky" label="Public research preview" />
                <StatusBadge tone="emerald" label="Synthetic data only" />
                <StatusBadge tone="slate" label="No login · no real client data" />
              </div>
              <div className="mt-2 flex items-start gap-1.5 rounded-md border border-amber-400/30 bg-amber-400/10 px-2.5 py-1.5 text-[11px] text-amber-100 leading-relaxed">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-amber-400 shrink-0" />
                <span>
                  <span className="font-semibold">
                    Accuracy status: not clinically validated yet.
                  </span>{" "}
                  Designed for future validation against real next-step completion outcomes.
                </span>
              </div>
            </div>

            {/* RIGHT — compact simulator with output visible */}
            <div className="lg:pt-1">
              <HandoffTester />
              <p className="mt-3 text-[11px] text-slate-400 leading-relaxed">
                Public research preview — synthetic data only. Your simulator inputs are not stored.
                Do not enter personal health information. Not a diagnostic tool, treatment tool,
                emergency service, or replacement for licensed clinical care.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* === Three explanation blocks === */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
        <div className="grid gap-3 md:grid-cols-3">
          <Pillar icon={<Compass className="h-4 w-4" />} title="Where care breaks">
            Every step — first appointment, return visit, referral, post-discharge — is a handoff
            where people quietly fall out of care.
          </Pillar>
          <Pillar icon={<AlertTriangle className="h-4 w-4" />} title="Why the next step may fail">
            A short check-in surfaces the friction behind a stalled step: an unclear next move,
            avoidance, planning overload, practical barriers, or fading hope.
          </Pillar>
          <Pillar
            icon={<CheckCircle2 className="h-4 w-4" />}
            title="What a clinician can review next"
          >
            Handoff Atlas suggests a matched next move a clinician reviews and approves — it never
            acts on its own.
          </Pillar>
        </div>
      </section>

      {/* === PATHWAY CANVAS (signature visual) === */}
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

      {/* === DEMO CASES === */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
        <div className="flex items-end justify-between flex-wrap gap-2 mb-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-sky-700 font-semibold">
              Demo cases
            </p>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-950">
              Three pathway failure modes — end-to-end
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Each synthetic case shows pathway stage, prototype risk score, friction pattern,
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

      {/* === WHY THIS IS DIFFERENT === */}
      <section className="bg-gradient-to-b from-white to-slate-50 border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
          <div className="grid lg:grid-cols-[1fr_1.4fr] gap-8 items-start">
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-sky-700 font-semibold">
                Why this is different
              </p>
              <h2 className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight text-slate-950">
                A care-handoff intelligence surface — not another mental-health app.
              </h2>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Handoff Atlas focuses on the missing layer between needing help and staying
                connected to help. It uses cognitive-emotional friction plus pathway-stage data to
                explain why the next step may break.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <DiffRow>Maps the handoff between care steps</DiffRow>
              <DiffRow>Explains why the next step may break</DiffRow>
              <DiffRow>Cognitive-emotional friction + pathway stage</DiffRow>
              <DiffRow>Routes a clinician-reviewed next move</DiffRow>
              <DiffRow no>Not a therapy chatbot or mood tracker</DiffRow>
              <DiffRow no>Not an EHR or diagnostic screener</DiffRow>
            </div>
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
              <DiffRow no>Not for real patient data</DiffRow>
            </div>
          </div>
        </div>
      </section>

      {/* === HOW ACCURACY WILL BE VALIDATED === */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-10 border-t border-slate-200">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-sky-700 font-semibold">
              How accuracy will be validated
            </p>
            <h2 className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight text-slate-950">
              Honest about what this is — and is not — yet
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-[11px] font-medium text-amber-800">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            Accuracy status: not clinically validated yet
          </span>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-[10px] uppercase tracking-[0.16em] text-slate-500 font-semibold">
              Current status
            </div>
            <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
              Today Handoff Atlas is a transparent, rule-based research preview. The risk number is
              an <span className="font-medium">estimate</span>, not a clinically validated
              prediction. Real accuracy requires future validation against observed outcomes.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-[10px] uppercase tracking-[0.16em] text-slate-500 font-semibold">
              Outcomes to validate against
            </div>
            <ul className="mt-1.5 space-y-1.5 text-sm text-slate-700">
              <li className="flex gap-2">
                <CheckCircle2 className="h-4 w-4 text-sky-600 shrink-0 mt-0.5" />
                <span>
                  <span className="font-medium">Primary:</span> next-step completion (yes / no)
                </span>
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="h-4 w-4 text-sky-600 shrink-0 mt-0.5" />
                <span>
                  <span className="font-medium">Secondary:</span> time-to-disengagement
                </span>
              </li>
            </ul>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-[10px] uppercase tracking-[0.16em] text-slate-500 font-semibold">
              Planned validation
            </div>
            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
              Logistic-regression baseline, survival analysis, calibration curve, Brier score,
              cross-validation, missing-data sensitivity analysis, subgroup/fairness validation,
              Bayesian hierarchical modeling, and SHAP explainability.
            </p>
            <Link
              to="/model"
              className="mt-2 inline-flex items-center gap-1 text-xs text-sky-700 hover:text-sky-900"
            >
              See the computational model <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </section>

      {/* === FEEDBACK / CONTACT === */}
      <section id="feedback" className="mx-auto max-w-7xl px-4 sm:px-6 pb-10">
        <div className="rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 to-white p-5 sm:p-6 text-center">
          <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-950">
            Interested in piloting or giving feedback?
          </h2>
          <p className="mt-2 text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Handoff Atlas is a research prototype shared as a synthetic public demo. We would love
            to hear from researchers, clinics, and builders exploring care-continuity work.
          </p>
          <div className="mt-4">
            <Button asChild size="sm" className="bg-slate-950 hover:bg-slate-800 text-white">
              <a href="mailto:mohanad.elagan1@gmail.com?subject=Handoff%20Atlas%20feedback">
                Share feedback <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </Button>
            <p className="mt-2 text-[11px] text-slate-500">
              Please do not send personal health information. No data is collected on this site.
            </p>
          </div>
        </div>
      </section>

      {/* === SAFETY & LIMITS === */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-10">
        <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 sm:p-5">
          <div className="flex items-center gap-2 mb-2.5">
            <AlertTriangle className="h-5 w-5 text-amber-700 shrink-0" />
            <p className="font-semibold text-amber-900">Safety &amp; limits</p>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 text-sm text-amber-950">
            <SafetyLimit>Not for emergencies</SafetyLimit>
            <SafetyLimit>Not for diagnosis</SafetyLimit>
            <SafetyLimit>Not for treatment decisions</SafetyLimit>
            <SafetyLimit>Not for real patient data</SafetyLimit>
            <SafetyLimit>Not a replacement for a clinician</SafetyLimit>
            <SafetyLimit>Synthetic data only · inputs are not stored</SafetyLimit>
          </div>
          <div className="mt-3 rounded-lg border border-amber-300 bg-amber-100/60 px-3 py-2.5 text-sm text-amber-950 leading-relaxed">
            If you are in immediate danger or crisis, contact emergency services or a local crisis
            hotline. In the U.S., you can call or text <span className="font-semibold">988</span> or
            chat at{" "}
            <a
              href="https://988lifeline.org"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline underline-offset-2"
            >
              988lifeline.org
            </a>{" "}
            for mental-health crisis support.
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
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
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
            Pathway Map
          </Link>
          <Link to="/model" className={navClass}>
            Model
          </Link>
          <Link to="/research" className={navClass}>
            Protocol
          </Link>
          <a href="#feedback" className={navClass}>
            Feedback
          </a>
          <span className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 text-[11px] font-medium text-amber-200">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            Synthetic demo
          </span>
        </div>
      </div>
    </nav>
  );
}

function PathwayRow({
  label,
  risk,
  highlight,
}: {
  label: string;
  risk: number;
  highlight?: boolean;
}) {
  const tone =
    risk >= 65
      ? { dot: "bg-rose-400", bar: "bg-rose-500", text: "text-rose-300" }
      : risk >= 45
        ? { dot: "bg-amber-400", bar: "bg-amber-400", text: "text-amber-200" }
        : { dot: "bg-emerald-400", bar: "bg-emerald-400", text: "text-emerald-200" };
  return (
    <li className="flex items-center gap-2.5">
      <span className={"h-1.5 w-1.5 rounded-full shrink-0 " + tone.dot} />
      <span
        className={
          "text-xs w-36 shrink-0 truncate " +
          (highlight ? "text-white font-medium" : "text-slate-300")
        }
      >
        {label}
      </span>
      <span className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
        <span className={"block h-full rounded-full " + tone.bar} style={{ width: `${risk}%` }} />
      </span>
      <span className={"text-[11px] tabular-nums w-7 text-right " + tone.text}>{risk}</span>
    </li>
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

function SafetyLimit({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2">
      <XCircle className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
      <span className="leading-snug">{children}</span>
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
