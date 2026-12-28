import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageShell } from "@/components/SiteLayout";
import { RiskFingerprint } from "@/components/RiskFingerprint";
import { CrisisNote } from "@/components/CrisisNote";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Gauge, MapPin, Lightbulb, ArrowRight, AlertTriangle } from "lucide-react";
import { STAGES, StageKey, MechanismKey, MECHANISM_LABEL, riskColor } from "@/lib/cdfs";
import { simulateHandoff, LEVELS } from "@/lib/handoff";

export const Route = createFileRoute("/simulator")({
  component: SimulatorPage,
  head: () => ({
    meta: [
      { title: "Handoff Failure Simulator — Handoff Atlas" },
      {
        name: "description",
        content:
          "A synthetic, rule-based prototype that simulates handoff-failure risk across the mental-health care pathway from cognitive-emotional friction inputs.",
      },
    ],
  }),
});

const MECH_KEYS = Object.keys(MECHANISM_LABEL) as MechanismKey[];

function SimulatorPage() {
  const [stage, setStage] = useState<StageKey>("referral_transition");
  const [primary, setPrimary] = useState<MechanismKey>("practical_barrier");
  const [secondary, setSecondary] = useState<MechanismKey>("executive_function");
  const [barrier, setBarrier] = useState(3);
  const [missedStep, setMissedStep] = useState(true);
  const [clarity, setClarity] = useState(1); // higher = clearer support (reduces risk)
  const [hope, setHope] = useState(2); // higher = more hope (reduces risk)

  const result = useMemo(
    () => simulateHandoff({ stage, primary, secondary, barrier, clarity, hope, missedStep }),
    [stage, primary, secondary, barrier, missedStep, clarity, hope],
  );

  const scoreColor =
    result.category === "high"
      ? "text-rose-700"
      : result.category === "moderate"
        ? "text-amber-700"
        : "text-emerald-700";

  return (
    <PageShell
      eyebrow="Handoff Failure Simulator · prototype"
      title="Simulate where and why a handoff may fail"
      description="Adjust the synthetic inputs to see a prototype, rule-based handoff-failure estimate. This is illustrative scoring on synthetic data — not validated clinical prediction."
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 space-y-6">
        <div className="rounded-lg border border-amber-200 bg-amber-50/60 px-4 py-3 text-sm text-amber-950 flex items-start gap-2">
          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-amber-700" />
          <p>
            Prototype <strong>rule-based</strong> scoring on <strong>synthetic data only</strong>.
            It is not a validated clinical prediction, not a diagnosis, and not a treatment
            recommendation. Outputs are illustrative and clinician-reviewed in concept only.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          {/* === INPUTS === */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Gauge className="h-4 w-4 text-sky-600" /> Synthetic inputs
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <Field label="Pathway stage">
                <Select
                  value={stage}
                  onChange={(v) => setStage(v as StageKey)}
                  options={STAGES.map((s) => ({ value: s.key, label: s.label }))}
                />
              </Field>

              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Primary friction mechanism">
                  <Select
                    value={primary}
                    onChange={(v) => setPrimary(v as MechanismKey)}
                    options={MECH_KEYS.map((k) => ({ value: k, label: MECHANISM_LABEL[k] }))}
                  />
                </Field>
                <Field label="Secondary friction mechanism">
                  <Select
                    value={secondary}
                    onChange={(v) => setSecondary(v as MechanismKey)}
                    options={MECH_KEYS.map((k) => ({ value: k, label: MECHANISM_LABEL[k] }))}
                  />
                </Field>
              </div>

              <RangeField
                label="Practical barrier level"
                value={barrier}
                onChange={setBarrier}
                hint={LEVELS[barrier].label}
              />

              <RangeField
                label="Support clarity level"
                value={clarity}
                onChange={setClarity}
                hint={LEVELS[clarity].label + " clarity"}
              />

              <RangeField
                label="Hope / expectancy level"
                value={hope}
                onChange={setHope}
                hint={LEVELS[hope].label + " hope"}
              />

              <div className="flex items-center justify-between rounded-md border border-slate-200 bg-slate-50/60 px-3 py-2.5">
                <div>
                  <Label className="text-sm text-slate-800">Previous missed step</Label>
                  <p className="text-[11px] text-slate-500">
                    Has this person missed or delayed a prior step?
                  </p>
                </div>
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
            </CardContent>
          </Card>

          {/* === OUTPUT === */}
          <div className="space-y-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <CardTitle className="text-base">Predicted handoff-failure risk</CardTitle>
                <Badge variant="outline" className={"text-[11px] " + riskColor(result.category)}>
                  {result.category}
                </Badge>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-[200px_1fr] gap-4 items-center">
                  <div className="-mx-1">
                    <RiskFingerprint
                      mechanisms={result.mechanisms}
                      primary={primary}
                      secondary={secondary}
                      size={200}
                    />
                  </div>
                  <div>
                    <div className={"text-5xl font-semibold tabular-nums " + scoreColor}>
                      {result.risk}
                      <span className="text-lg text-slate-400">/100</span>
                    </div>
                    <div className="mt-2 h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className={
                          "h-full rounded-full " +
                          (result.category === "high"
                            ? "bg-rose-500"
                            : result.category === "moderate"
                              ? "bg-amber-500"
                              : "bg-emerald-500")
                        }
                        style={{ width: `${result.risk}%` }}
                      />
                    </div>
                    <p className="mt-2 text-[11px] text-slate-500">
                      Bands: low &lt; 35 · moderate 35–64 · high ≥ 65.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <OutputRow
              icon={<MapPin className="h-4 w-4 text-rose-600" />}
              title="Most likely failure point"
            >
              {result.failurePoint}
            </OutputRow>

            <OutputRow
              icon={<AlertTriangle className="h-4 w-4 text-amber-600" />}
              title="Mechanism explanation"
            >
              <span className="font-medium text-slate-900">{MECHANISM_LABEL[primary]}</span> is the
              dominant signal. {result.explanation} Secondary friction —{" "}
              <span className="font-medium text-slate-900">{MECHANISM_LABEL[secondary]}</span> —
              compounds the risk at this stage.
            </OutputRow>

            <OutputRow
              icon={<Lightbulb className="h-4 w-4 text-sky-600" />}
              title="Recommended clinician-reviewed next move"
            >
              {result.nextMove} A clinician reviews and approves any follow-up — the system never
              auto-executes.
            </OutputRow>

            <Card className="border-slate-200 bg-slate-50/60">
              <CardContent className="py-3 text-[12px] text-slate-600 leading-relaxed">
                <span className="font-semibold text-slate-700">
                  Simulated confidence: {result.confidence}.
                </span>{" "}
                This prototype estimate is rule-based and uncalibrated. In a real deployment, a
                calibration curve and Brier score would quantify how well predicted risk matches
                observed handoff-failure rates. No such validation exists yet.
              </CardContent>
            </Card>

            <CrisisNote />
          </div>
        </div>

        <div className="text-center">
          <Link
            to="/model"
            className="text-xs text-sky-700 hover:text-sky-900 inline-flex items-center gap-1"
          >
            See how the underlying scoring works <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </PageShell>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-sm text-slate-700">{label}</Label>
      {children}
    </div>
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

function RangeField({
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
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <Label className="text-sm text-slate-700">{label}</Label>
        <span className="text-[11px] font-mono text-slate-500">
          {value} · {hint}
        </span>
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

function OutputRow({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3.5">
      <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-slate-500 font-semibold">
        {icon} {title}
      </div>
      <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">{children}</p>
    </div>
  );
}
