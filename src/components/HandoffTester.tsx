import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { MapPin, AlertTriangle, Lightbulb, ArrowRight, Zap } from "lucide-react";
import { StageKey, MechanismKey } from "@/lib/cdfs";
import { simulateHandoff } from "@/lib/handoff";
import { RiskFingerprint } from "@/components/RiskFingerprint";

const STAGE_OPTIONS: { value: StageKey; label: string }[] = [
  { value: "pre_clinical", label: "Pre-care hesitation" },
  { value: "counseling", label: "Counseling engagement" },
  { value: "active_clinical", label: "Active clinical care" },
  { value: "referral_transition", label: "Referral handoff" },
  { value: "post_clinical", label: "Post-discharge follow-up" },
];

const FRICTION_OPTIONS: { value: MechanismKey; label: string }[] = [
  { value: "clarity", label: "Clarity" },
  { value: "fit_alliance", label: "Fit" },
  { value: "emotional_avoidance", label: "Avoidance" },
  { value: "executive_function", label: "Executive" },
  { value: "practical_barrier", label: "Practical" },
  { value: "hope_expectancy", label: "Hope" },
  { value: "relapse_warning", label: "Relapse" },
];

const LMH = [
  { value: 1, label: "Low" },
  { value: 2, label: "Moderate" },
  { value: 3, label: "High" },
];

type Scenario = {
  stage: StageKey;
  primary: MechanismKey;
  barrier: number;
  clarity: number;
  hope: number;
  missedStep: boolean;
};

const PRESETS: { label: string; scenario: Scenario }[] = [
  {
    label: "First appointment",
    scenario: {
      stage: "pre_clinical",
      primary: "clarity",
      barrier: 2,
      clarity: 1,
      hope: 2,
      missedStep: false,
    },
  },
  {
    label: "Return after intake",
    scenario: {
      stage: "counseling",
      primary: "emotional_avoidance",
      barrier: 1,
      clarity: 2,
      hope: 2,
      missedStep: false,
    },
  },
  {
    label: "Referral handoff",
    scenario: {
      stage: "referral_transition",
      primary: "practical_barrier",
      barrier: 3,
      clarity: 1,
      hope: 2,
      missedStep: true,
    },
  },
  {
    label: "Homework follow-through",
    scenario: {
      stage: "active_clinical",
      primary: "executive_function",
      barrier: 2,
      clarity: 2,
      hope: 2,
      missedStep: false,
    },
  },
  {
    label: "Post-discharge check-in",
    scenario: {
      stage: "post_clinical",
      primary: "relapse_warning",
      barrier: 1,
      clarity: 2,
      hope: 1,
      missedStep: true,
    },
  },
];

/**
 * "Test a handoff" — the simulator-first hero interaction for the homepage.
 * Synthetic, prototype rule-based scoring only (shared with /simulator).
 */
export function HandoffTester() {
  const [stage, setStage] = useState<StageKey>("referral_transition");
  const [primary, setPrimary] = useState<MechanismKey>("practical_barrier");
  const [barrier, setBarrier] = useState(3);
  const [clarity, setClarity] = useState(1);
  const [hope, setHope] = useState(2);
  const [missedStep, setMissedStep] = useState(true);
  const [activePreset, setActivePreset] = useState<string | null>("Referral handoff");

  const result = useMemo(
    () => simulateHandoff({ stage, primary, barrier, clarity, hope, missedStep }),
    [stage, primary, barrier, clarity, hope, missedStep],
  );

  // Pick the strongest non-primary mechanism so the fingerprint reads well.
  const secondary = useMemo(() => {
    const entries = (Object.entries(result.mechanisms) as [MechanismKey, number][])
      .filter(([k]) => k !== primary)
      .sort((a, b) => b[1] - a[1]);
    return entries.length ? entries[0][0] : undefined;
  }, [result.mechanisms, primary]);

  function clearPreset() {
    setActivePreset(null);
  }

  function applyPreset(label: string, s: Scenario) {
    setStage(s.stage);
    setPrimary(s.primary);
    setBarrier(s.barrier);
    setClarity(s.clarity);
    setHope(s.hope);
    setMissedStep(s.missedStep);
    setActivePreset(label);
  }

  const scoreColor =
    result.category === "high"
      ? "text-rose-400"
      : result.category === "moderate"
        ? "text-amber-300"
        : "text-emerald-300";
  const barColor =
    result.category === "high"
      ? "bg-rose-500"
      : result.category === "moderate"
        ? "bg-amber-400"
        : "bg-emerald-400";

  return (
    <div
      id="test-a-handoff"
      className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm p-4 sm:p-5 text-left shadow-[0_30px_80px_-40px_rgba(2,132,199,0.6)]"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] uppercase tracking-[0.18em] text-sky-300 font-semibold inline-flex items-center gap-1.5">
          <Zap className="h-3.5 w-3.5" /> Test a handoff
        </span>
        <span className="text-[10px] uppercase tracking-wider font-mono text-slate-400">
          synthetic · prototype
        </span>
      </div>

      <div className="mt-4 grid gap-5 md:grid-cols-2">
        {/* === Inputs === */}
        <div className="space-y-3.5">
          <DarkField label="Pathway stage">
            <DarkSelect
              value={stage}
              onChange={(v) => {
                setStage(v as StageKey);
                clearPreset();
              }}
              options={STAGE_OPTIONS}
            />
          </DarkField>

          <DarkField label="Main friction mechanism">
            <DarkSelect
              value={primary}
              onChange={(v) => {
                setPrimary(v as MechanismKey);
                clearPreset();
              }}
              options={FRICTION_OPTIONS}
            />
          </DarkField>

          <DarkField label="Barrier level">
            <Segmented
              value={barrier}
              onChange={(v) => {
                setBarrier(v);
                clearPreset();
              }}
              options={LMH}
            />
          </DarkField>

          <DarkField label="Support clarity">
            <Segmented
              value={clarity}
              onChange={(v) => {
                setClarity(v);
                clearPreset();
              }}
              options={LMH}
            />
          </DarkField>

          <DarkField label="Hope / expectancy">
            <Segmented
              value={hope}
              onChange={(v) => {
                setHope(v);
                clearPreset();
              }}
              options={LMH}
            />
          </DarkField>

          <DarkField label="Previous missed step">
            <Segmented
              value={missedStep ? 1 : 0}
              onChange={(v) => {
                setMissedStep(v === 1);
                clearPreset();
              }}
              options={[
                { value: 0, label: "No" },
                { value: 1, label: "Yes" },
              ]}
            />
          </DarkField>

          <button
            type="button"
            className="mt-1 w-full rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm py-2.5 transition-colors inline-flex items-center justify-center gap-2 shadow-[0_8px_30px_-10px_rgba(14,165,233,0.8)]"
          >
            <Zap className="h-4 w-4" /> Analyze handoff
          </button>
        </div>

        {/* === Output === */}
        <div className="rounded-xl border border-white/10 bg-slate-950/40 p-4 flex flex-col">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-[10px] uppercase tracking-[0.16em] text-slate-400 font-semibold">
                Handoff-failure risk
              </div>
              <div
                className={"text-5xl font-semibold tabular-nums leading-none mt-1 " + scoreColor}
              >
                {result.risk}
                <span className="text-lg text-slate-500">/100</span>
              </div>
              <span
                className={
                  "mt-1 inline-block text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full " +
                  (result.category === "high"
                    ? "bg-rose-500/15 text-rose-300"
                    : result.category === "moderate"
                      ? "bg-amber-400/15 text-amber-200"
                      : "bg-emerald-400/15 text-emerald-200")
                }
              >
                {result.category} risk
              </span>
            </div>
            {/* Small Risk Fingerprint preview on a light chip for contrast */}
            <div className="shrink-0 rounded-lg bg-white p-1.5 w-[128px]">
              <RiskFingerprint
                mechanisms={result.mechanisms}
                primary={primary}
                secondary={secondary}
                size={120}
                showLegend={false}
                compact
              />
            </div>
          </div>

          <div className="mt-2 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
            <div
              className={"h-full rounded-full " + barColor}
              style={{ width: `${result.risk}%` }}
            />
          </div>

          <DarkOutput
            icon={<MapPin className="h-3.5 w-3.5 text-rose-400" />}
            title="Most likely failure point"
          >
            {result.failurePoint}
          </DarkOutput>
          <DarkOutput
            icon={<AlertTriangle className="h-3.5 w-3.5 text-amber-300" />}
            title="Why it may fail"
          >
            {result.explanation}
          </DarkOutput>
          <DarkOutput
            icon={<Lightbulb className="h-3.5 w-3.5 text-sky-300" />}
            title="Clinician-reviewed next move"
          >
            {result.nextMove}
          </DarkOutput>

          <div className="mt-3 rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-[10px] text-slate-400 leading-relaxed">
            Demo-only · simulated confidence:{" "}
            <span className="text-slate-200 font-medium">{result.confidence}</span>. Rule-based and
            uncalibrated — not validated against real handoff outcomes.
          </div>
        </div>
      </div>

      {/* === Preset examples === */}
      <div className="mt-4">
        <div className="text-[10px] uppercase tracking-[0.16em] text-slate-400 font-semibold mb-1.5">
          Try a preset
        </div>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => {
            const active = activePreset === p.label;
            return (
              <button
                key={p.label}
                type="button"
                onClick={() => applyPreset(p.label, p.scenario)}
                className={
                  "rounded-full px-3 py-1 text-xs font-medium transition-colors border " +
                  (active
                    ? "bg-sky-500 border-sky-400 text-white"
                    : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10")
                }
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-[11px] text-slate-400 leading-relaxed">
          Prototype rule-based estimate using synthetic data. Not a diagnosis.
        </p>
        <Link
          to="/simulator"
          className="text-xs text-sky-300 hover:text-sky-200 inline-flex items-center gap-1"
        >
          Open the full simulator <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
    </div>
  );
}

function DarkField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1">
      <span className="text-xs uppercase tracking-[0.12em] text-slate-400 font-medium">
        {label}
      </span>
      {children}
    </label>
  );
}

function DarkSelect({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-2 text-sm text-slate-100 focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400"
    >
      {options.map((o) => (
        <option key={o.value} value={o.value} className="bg-slate-900 text-slate-100">
          {o.label}
        </option>
      ))}
    </select>
  );
}

function Segmented({
  value,
  onChange,
  options,
}: {
  value: number;
  onChange: (v: number) => void;
  options: { value: number; label: string }[];
}) {
  return (
    <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${options.length}, 1fr)` }}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            onClick={() => onChange(o.value)}
            aria-pressed={active}
            className={
              "rounded-lg px-2 py-2 text-xs font-medium transition-colors border " +
              (active
                ? "bg-sky-500 border-sky-400 text-white"
                : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10")
            }
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

function DarkOutput({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-2.5">
      <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-slate-400 font-semibold">
        {icon} {title}
      </div>
      <p className="mt-0.5 text-xs text-slate-200 leading-relaxed">{children}</p>
    </div>
  );
}
