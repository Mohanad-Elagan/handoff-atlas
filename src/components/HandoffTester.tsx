import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  MapPin,
  AlertTriangle,
  Lightbulb,
  ArrowRight,
  Zap,
  Copy,
  Download,
  Save,
} from "lucide-react";
import { toast } from "sonner";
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
  { value: 2, label: "Mod" },
  { value: 3, label: "High" },
];

// Each preset reads as a care scenario tied to a specific pathway stage.
const STAGE_DOT: Record<StageKey, string> = {
  pre_clinical: "bg-sky-400",
  counseling: "bg-indigo-400",
  active_clinical: "bg-emerald-400",
  referral_transition: "bg-rose-400",
  post_clinical: "bg-amber-400",
};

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

const DRAFT_KEY = "handoff-atlas-handoff-draft";

type DraftPayload = {
  saved_at: string;
  inputs: Scenario;
  activePreset: string | null;
  result: ReturnType<typeof simulateHandoff>;
};

/**
 * "Test a handoff" — the compact simulator that anchors the Handoff Studio hero.
 * Synthetic, prototype rule-based scoring only (shared with /simulator).
 * Result updates live; the panel keeps inputs and output visible together.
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

  function buildPayload(): DraftPayload {
    return {
      saved_at: new Date().toISOString(),
      inputs: { stage, primary, barrier, clarity, hope, missedStep },
      activePreset,
      result,
    };
  }

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(DRAFT_KEY);
      if (!raw) return;
      const draft = JSON.parse(raw) as DraftPayload;
      if (!draft.inputs) return;
      setStage(draft.inputs.stage);
      setPrimary(draft.inputs.primary);
      setBarrier(draft.inputs.barrier);
      setClarity(draft.inputs.clarity);
      setHope(draft.inputs.hope);
      setMissedStep(draft.inputs.missedStep);
      setActivePreset(draft.activePreset);
    } catch {
      sessionStorage.removeItem(DRAFT_KEY);
    }
  }, []);

  function saveDraft() {
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(buildPayload()));
      toast.success("Draft saved for this browser session");
    } catch {
      toast.error("Could not save draft in this browser.");
    }
  }

  async function copyJson() {
    try {
      await navigator.clipboard.writeText(JSON.stringify(buildPayload(), null, 2));
      toast.success("Copied JSON to clipboard");
    } catch {
      toast.error("Could not copy JSON — try Export JSON instead.");
    }
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(buildPayload(), null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "handoff_atlas_handoff_draft.json";
    a.click();
    URL.revokeObjectURL(url);
  }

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
      className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm p-4 text-left shadow-[0_30px_80px_-40px_rgba(2,132,199,0.6)]"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] uppercase tracking-wide text-sky-300 font-semibold inline-flex items-center gap-1.5">
          <Zap className="h-3.5 w-3.5" /> Test a handoff
        </span>
        <span className="text-[10px] uppercase tracking-wider font-mono text-slate-400">
          synthetic · prototype
        </span>
      </div>

      {/* Scenario rail — pathway-stage presets, not search examples */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {PRESETS.map((p) => {
          const active = activePreset === p.label;
          return (
            <button
              key={p.label}
              type="button"
              onClick={() => applyPreset(p.label, p.scenario)}
              className={
                "shrink-0 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors border " +
                (active
                  ? "bg-sky-500 border-sky-400 text-white"
                  : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10")
              }
            >
              <span className={"h-1.5 w-1.5 rounded-full " + STAGE_DOT[p.scenario.stage]} />
              {p.label}
            </button>
          );
        })}
      </div>

      <div className="mt-3 grid gap-4 md:grid-cols-2">
        {/* === Inputs === */}
        <div className="space-y-2.5">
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

          <DarkField label="Main friction">
            <div className="flex flex-wrap gap-1.5">
              {FRICTION_OPTIONS.map((o) => {
                const active = o.value === primary;
                return (
                  <button
                    key={o.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setPrimary(o.value);
                      clearPreset();
                    }}
                    className={
                      "rounded-full px-2.5 py-1 text-[11px] font-medium border transition-colors " +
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
          </DarkField>

          <div className="grid grid-cols-2 gap-2">
            <DarkField label="Barrier">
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
            <DarkField label="Missed step">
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
          </div>

          <button
            type="button"
            className="mt-0.5 w-full rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm py-2 transition-colors inline-flex items-center justify-center gap-2 shadow-[0_8px_30px_-10px_rgba(14,165,233,0.8)]"
          >
            <Zap className="h-4 w-4" /> Analyze handoff
          </button>
        </div>

        {/* === Output === */}
        <div className="rounded-xl border border-white/10 bg-slate-950/40 p-3.5 flex flex-col">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-[10px] uppercase tracking-[0.16em] text-slate-400 font-semibold">
                Handoff-failure risk · estimate
              </div>
              <div
                className={"text-4xl font-semibold tabular-nums leading-none mt-1 " + scoreColor}
              >
                {result.risk}
                <span className="text-base text-slate-500">/100</span>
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
            {/* Compact friction pattern / Risk Fingerprint preview */}
            <div className="shrink-0 rounded-lg bg-white p-1.5 w-[112px]">
              <RiskFingerprint
                mechanisms={result.mechanisms}
                primary={primary}
                secondary={secondary}
                size={104}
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
            title="Continuity action for review"
          >
            {result.nextMove}
          </DarkOutput>
        </div>
      </div>

      <div className="mt-3 space-y-1.5">
        <p className="text-[11px] text-slate-300 leading-relaxed">
          Handoff Atlas identifies a care-continuity action for clinician review. It does not
          diagnose, treat, triage, or act on its own.
        </p>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Your inputs stay in memory for this session only and are not saved to a server. Do not
            enter personal health information. Simulated confidence:{" "}
            <span className="text-slate-200 font-medium">{result.confidence}</span> (uncalibrated).
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={saveDraft}
              className="text-[11px] text-slate-300 hover:text-white inline-flex items-center gap-1 border border-white/10 rounded-md px-2 py-1"
            >
              <Save className="h-3 w-3" /> Save draft
            </button>
            <button
              type="button"
              onClick={copyJson}
              className="text-[11px] text-slate-300 hover:text-white inline-flex items-center gap-1 border border-white/10 rounded-md px-2 py-1"
            >
              <Copy className="h-3 w-3" /> Copy JSON
            </button>
            <button
              type="button"
              onClick={exportJson}
              className="text-[11px] text-slate-300 hover:text-white inline-flex items-center gap-1 border border-white/10 rounded-md px-2 py-1"
            >
              <Download className="h-3 w-3" /> Export JSON
            </button>
            <Link
              to="/simulator"
              className="text-xs text-sky-300 hover:text-sky-200 inline-flex items-center gap-1"
            >
              Full simulator <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function DarkField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1">
      <span className="text-[11px] uppercase tracking-[0.1em] text-slate-400 font-medium">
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
      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-sm text-slate-100 focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400"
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
    <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${options.length}, 1fr)` }}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            onClick={() => onChange(o.value)}
            aria-pressed={active}
            className={
              "rounded-md px-1 py-1.5 text-[11px] font-medium transition-colors border " +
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
    <div className="mt-2">
      <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-slate-400 font-semibold">
        {icon} {title}
      </div>
      <p className="mt-0.5 text-xs text-slate-200 leading-relaxed">{children}</p>
    </div>
  );
}
