import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { MapPin, AlertTriangle, Lightbulb, ArrowRight, FlaskConical } from "lucide-react";
import { STAGES, StageKey, MechanismKey, MECHANISM_LABEL, riskColor } from "@/lib/cdfs";
import { simulateHandoff, LEVELS } from "@/lib/handoff";

const MECH_KEYS = Object.keys(MECHANISM_LABEL) as MechanismKey[];

/**
 * Compact, above-the-fold "Test a handoff" panel for the homepage.
 * Synthetic, prototype rule-based scoring only — shares logic with /simulator.
 */
export function HandoffTester() {
  const [stage, setStage] = useState<StageKey>("referral_transition");
  const [primary, setPrimary] = useState<MechanismKey>("practical_barrier");
  const [barrier, setBarrier] = useState(3);
  const [clarity, setClarity] = useState(1);
  const [missedStep, setMissedStep] = useState(true);

  const result = useMemo(
    () => simulateHandoff({ stage, primary, barrier, clarity, missedStep }),
    [stage, primary, barrier, clarity, missedStep],
  );

  const scoreColor =
    result.category === "high"
      ? "text-rose-700"
      : result.category === "moderate"
        ? "text-amber-700"
        : "text-emerald-700";
  const barColor =
    result.category === "high"
      ? "bg-rose-500"
      : result.category === "moderate"
        ? "bg-amber-500"
        : "bg-emerald-500";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-[0_1px_0_rgba(15,23,42,0.04),0_24px_60px_-40px_rgba(15,23,42,0.25)]">
      <div className="flex flex-wrap items-end justify-between gap-2 mb-3">
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-sky-700 font-semibold inline-flex items-center gap-1.5">
            <FlaskConical className="h-3.5 w-3.5" /> Test a handoff
          </p>
          <h2 className="text-base sm:text-lg font-semibold text-slate-900 mt-0.5">
            Set a synthetic scenario, see the risk instantly
          </h2>
        </div>
        <span className="text-[10px] uppercase tracking-wider font-mono text-slate-400">
          synthetic · prototype
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Inputs */}
        <div className="space-y-3">
          <Field label="Pathway stage">
            <Select
              value={stage}
              onChange={(v) => setStage(v as StageKey)}
              options={STAGES.map((s) => ({ value: s.key, label: s.label }))}
            />
          </Field>
          <Field label="Main friction mechanism">
            <Select
              value={primary}
              onChange={(v) => setPrimary(v as MechanismKey)}
              options={MECH_KEYS.map((k) => ({ value: k, label: MECHANISM_LABEL[k] }))}
            />
          </Field>
          <Range
            label="Practical barrier level"
            value={barrier}
            onChange={setBarrier}
            hint={LEVELS[barrier].label}
          />
          <Range
            label="Support clarity level"
            value={clarity}
            onChange={setClarity}
            hint={LEVELS[clarity].label}
          />
          <div className="flex items-center justify-between rounded-md border border-slate-200 bg-slate-50/60 px-3 py-2">
            <span className="text-sm text-slate-700">Previous missed step</span>
            <button
              type="button"
              role="switch"
              aria-checked={missedStep}
              aria-label="Previous missed step"
              onClick={() => setMissedStep((v) => !v)}
              className={
                "relative inline-flex h-6 w-11 items-center rounded-full transition-colors " +
                (missedStep ? "bg-rose-500" : "bg-slate-300")
              }
            >
              <span
                className={
                  "inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform " +
                  (missedStep ? "translate-x-5" : "translate-x-0.5")
                }
              />
            </button>
          </div>
        </div>

        {/* Output */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/40 p-3.5 flex flex-col">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-[0.16em] text-slate-500 font-semibold">
              Handoff-failure risk
            </span>
            <span
              className={
                "text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border " +
                riskColor(result.category)
              }
            >
              {result.category}
            </span>
          </div>
          <div className={"mt-1 text-4xl font-semibold tabular-nums " + scoreColor}>
            {result.risk}
            <span className="text-base text-slate-400">/100</span>
          </div>
          <div className="mt-1 h-2 w-full rounded-full bg-slate-200 overflow-hidden">
            <div
              className={"h-full rounded-full " + barColor}
              style={{ width: `${result.risk}%` }}
            />
          </div>

          <Output
            icon={<MapPin className="h-3.5 w-3.5 text-rose-600" />}
            title="Most likely failure point"
          >
            {result.failurePoint}
          </Output>
          <Output
            icon={<AlertTriangle className="h-3.5 w-3.5 text-amber-600" />}
            title="Why this handoff may fail"
          >
            {result.explanation}
          </Output>
          <Output
            icon={<Lightbulb className="h-3.5 w-3.5 text-sky-600" />}
            title="Clinician-reviewed next move"
          >
            {result.nextMove}
          </Output>

          <Link
            to="/simulator"
            className="mt-auto pt-2 text-xs text-sky-700 hover:text-sky-900 inline-flex items-center gap-1"
          >
            Open the full simulator <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>

      <p className="mt-3 text-[11px] text-slate-500 leading-relaxed">
        Prototype rule-based scoring on synthetic data — illustrative only, not a validated clinical
        prediction.
      </p>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1">
      <span className="text-sm text-slate-700">{label}</span>
      {children}
    </label>
  );
}

function Select({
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
      className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

function Range({
  label,
  value,
  onChange,
  hint,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  hint: string;
}) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <span className="text-sm text-slate-700">{label}</span>
        <span className="text-[11px] font-mono text-slate-500">{hint}</span>
      </div>
      <input
        type="range"
        min={0}
        max={4}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
        className="w-full accent-sky-600"
      />
    </div>
  );
}

function Output({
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
      <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-slate-500 font-semibold">
        {icon} {title}
      </div>
      <p className="mt-0.5 text-xs text-slate-700 leading-relaxed">{children}</p>
    </div>
  );
}
