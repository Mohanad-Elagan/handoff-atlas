import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/SiteLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Brain,
  Cpu,
  Activity,
  GitBranch,
  TimerReset,
  Layers,
  Eye,
  Scale,
  Workflow,
  CheckCircle2,
  CircleDashed,
  Target,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
  Cell,
} from "recharts";
import { CDFS_ITEMS, MECHANISM_LABEL, MechanismKey, STAGES } from "@/lib/cdfs";

export const Route = createFileRoute("/model")({
  component: ModelPage,
  head: () => ({
    meta: [
      { title: "Computational Model — Handoff Atlas" },
      {
        name: "description",
        content:
          "Transparent prototype algorithm, study outcomes, and planned analyses for modeling handoff-failure risk across the mental-health care pathway.",
      },
    ],
  }),
});

// Simulated demo data
const featureImportance = Object.keys(MECHANISM_LABEL).map((k, i) => ({
  m: MECHANISM_LABEL[k as keyof typeof MECHANISM_LABEL],
  v: +(0.22 - i * 0.025 + (Math.sin(i) + 1) * 0.02).toFixed(3),
}));

const calibration = Array.from({ length: 10 }, (_, i) => {
  const bin = (i + 1) * 10;
  return {
    predicted: bin,
    observed: Math.max(0, Math.min(100, Math.round(bin + (Math.sin(i) * 6 - 2)))),
    ideal: bin,
  };
});

const survival = Array.from({ length: 12 }, (_, i) => {
  const week = i;
  return {
    week,
    low: +Math.max(0.4, 1 - 0.03 * week).toFixed(2),
    moderate: +Math.max(0.25, 1 - 0.06 * week).toFixed(2),
    high: +Math.max(0.1, 1 - 0.1 * week).toFixed(2),
  };
});

// CDFS item -> mechanism mapping (mirrors scoreCDFS in src/lib/cdfs.ts)
const ITEM_MAP: { idx: number; mechanism: MechanismKey; polarity: "low" | "high" }[] = [
  { idx: 0, mechanism: "clarity", polarity: "low" },
  { idx: 1, mechanism: "fit_alliance", polarity: "low" },
  { idx: 2, mechanism: "emotional_avoidance", polarity: "low" },
  { idx: 3, mechanism: "emotional_avoidance", polarity: "high" },
  { idx: 4, mechanism: "executive_function", polarity: "high" },
  { idx: 5, mechanism: "practical_barrier", polarity: "high" },
  { idx: 6, mechanism: "fit_alliance", polarity: "low" },
  { idx: 7, mechanism: "hope_expectancy", polarity: "low" },
  { idx: 8, mechanism: "executive_function", polarity: "high" },
  { idx: 9, mechanism: "relapse_warning", polarity: "high" },
];

const MECH_KEYS = Object.keys(MECHANISM_LABEL) as MechanismKey[];

// Simulated mechanism correlation matrix (symmetric, diag=1).
function corrCell(i: number, j: number) {
  if (i === j) return 1;
  const seed = Math.sin((i + 1) * 11 + (j + 1) * 17);
  return +(0.15 + (seed + 1) * 0.32).toFixed(2); // 0.15..0.79
}
const corr = MECH_KEYS.map((_, i) =>
  MECH_KEYS.map((__, j) => (i === j ? 1 : corrCell(Math.min(i, j), Math.max(i, j)))),
);

const riskByStage = STAGES.map((s, i) => ({
  stage: s.short,
  low: 25 + ((i * 7) % 18),
  moderate: 35 + ((i * 11) % 22),
  high: 18 + ((i * 13) % 28),
}));

function ModelPage() {
  return (
    <PageShell
      eyebrow="Computational model · prototype"
      title="How Handoff Atlas models handoff-failure risk"
      description="A transparent, mechanism-level prototype today; a research roadmap toward validated, fair, and explainable models tomorrow."
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 space-y-8">
        {/* Study outcomes & planned analyses */}
        <Card className="border-sky-200">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Target className="h-4 w-4 text-sky-600" /> Study outcomes &amp; planned analyses
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-slate-700">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-md border border-emerald-200 bg-emerald-50/50 p-3">
                <div className="text-[10px] uppercase tracking-[0.16em] text-emerald-700 font-semibold">
                  Primary outcome
                </div>
                <p className="mt-1 text-slate-800">
                  <strong>Next-step completion (yes / no)</strong> — did the person complete the
                  next scheduled handoff (booking, return visit, referral, follow-up)?
                </p>
              </div>
              <div className="rounded-md border border-sky-200 bg-sky-50/50 p-3">
                <div className="text-[10px] uppercase tracking-[0.16em] text-sky-700 font-semibold">
                  Secondary outcome
                </div>
                <p className="mt-1 text-slate-800">
                  <strong>Time-to-disengagement</strong> — time from last contact until the care
                  pathway lapses, modeled as a survival outcome.
                </p>
              </div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.16em] text-slate-500 font-semibold">
                Planned analyses
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {[
                  "Logistic regression (next-step completion)",
                  "Survival analysis (time-to-disengagement)",
                  "Bayesian hierarchical modeling",
                  "Calibration curve & Brier score",
                  "Missing-data sensitivity analysis",
                  "Subgroup / fairness validation",
                  "SHAP explainability",
                  "Adaptive intervention engine (future)",
                ].map((p) => (
                  <span
                    key={p}
                    className="text-[11px] rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-slate-700"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Pipeline */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Workflow className="h-4 w-4 text-sky-600" /> Prototype pipeline
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="grid gap-3 md:grid-cols-4 text-sm">
              <Step n={1} title="CDFS check-in" icon={<Brain className="h-4 w-4" />}>
                10-item Care Disengagement Friction Scale + open-ended barrier, stratified by
                pathway stage.
              </Step>
              <Step n={2} title="Mechanism extraction" icon={<Cpu className="h-4 w-4" />}>
                Items map to 7 mechanisms: clarity, fit/alliance, emotional avoidance, executive
                function, practical barrier, hope, relapse warning.
              </Step>
              <Step n={3} title="Risk scoring" icon={<Activity className="h-4 w-4" />}>
                Normalized 0–100 score with categorical bands (low &lt; 35, moderate 35–64, high ≥
                65). Fully rule-based and transparent.
              </Step>
              <Step n={4} title="Mechanism-matched action" icon={<GitBranch className="h-4 w-4" />}>
                Primary mechanism routes a clinician-reviewed suggested action. Clinician judgment
                is required for any follow-up.
              </Step>
            </ol>
          </CardContent>
        </Card>

        {/* CDFS item-to-mechanism mapping */}
        <Card>
          <CardHeader className="flex flex-row items-start justify-between space-y-0">
            <CardTitle className="text-base flex items-center gap-2">
              <Layers className="h-4 w-4 text-sky-600" /> CDFS item → mechanism mapping
            </CardTitle>
            <Badge variant="outline" className="text-[10px]">
              Transparent rule-based
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-left text-[10px] uppercase tracking-[0.16em] text-slate-500 border-b border-slate-200">
                    <th className="py-2 pr-3 w-10">#</th>
                    <th className="py-2 pr-3">CDFS item</th>
                    <th className="py-2 pr-3">Mechanism</th>
                    <th className="py-2 pr-3 w-32">Polarity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {ITEM_MAP.map((m, i) => (
                    <tr key={i} className="align-top">
                      <td className="py-2 pr-3 font-mono text-slate-500">{m.idx + 1}</td>
                      <td className="py-2 pr-3 text-slate-800">{CDFS_ITEMS[m.idx]}</td>
                      <td className="py-2 pr-3">
                        <Badge
                          variant="outline"
                          className="text-[10px] bg-sky-50 text-sky-800 border-sky-200"
                        >
                          {MECHANISM_LABEL[m.mechanism]}
                        </Badge>
                      </td>
                      <td className="py-2 pr-3">
                        <span
                          className={
                            "text-[10px] font-mono px-1.5 py-0.5 rounded border " +
                            (m.polarity === "high"
                              ? "border-rose-200 bg-rose-50 text-rose-700"
                              : "border-emerald-200 bg-emerald-50 text-emerald-700")
                          }
                        >
                          {m.polarity === "high" ? "high = risk ↑" : "low = risk ↑"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-[11px] text-slate-500 leading-relaxed">
              Risk = (Σ low-polarity inverted items + Σ high-polarity items) / 40 × 100. Bands: low
              &lt; 35, moderate 35–64, high ≥ 65. Mechanisms are scored as item averages and ranked
              to expose primary / secondary cognitive-emotional friction.
            </p>
          </CardContent>
        </Card>

        {/* Scoring formula + mechanism selection */}
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Activity className="h-4 w-4 text-sky-600" /> How risk becomes 0–100
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-700 leading-relaxed space-y-3">
              <ol className="list-decimal pl-5 space-y-1.5">
                <li>Each of the 10 CDFS items is answered on a 0–4 Likert scale.</li>
                <li>
                  <strong>Low-polarity</strong> items (clarity, fit/alliance, hope, emotional
                  capacity, felt-understood) are inverted: a low answer increases risk.
                </li>
                <li>
                  <strong>High-polarity</strong> items (avoidance, procrastination, practical
                  barrier, overwhelm, warning signs) increase risk directly.
                </li>
                <li>
                  Summed risk points (max 40) are normalized to{" "}
                  <span className="font-mono text-slate-900">risk = sum / 40 × 100</span>.
                </li>
                <li>
                  Bands: <span className="text-emerald-700 font-semibold">low &lt; 35</span>,{" "}
                  <span className="text-amber-700 font-semibold">moderate 35–64</span>,{" "}
                  <span className="text-rose-700 font-semibold">high ≥ 65</span>.
                </li>
              </ol>
              <pre className="rounded-md bg-slate-950 text-slate-100 text-[11px] p-3 overflow-x-auto leading-relaxed">
                {`risk = round(
  ( Σ (4 - item[i]) for i in low_polarity
  + Σ item[i]       for i in high_polarity ) / 40 * 100
)`}
              </pre>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Brain className="h-4 w-4 text-sky-600" /> Primary &amp; secondary mechanism
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-700 leading-relaxed space-y-2">
              <p>
                Each of the 7 mechanisms is computed as the average of its contributing items (after
                polarity correction), producing a 0–4 mechanism score.
              </p>
              <p>
                Mechanism scores are ranked. The top-scoring mechanism is the{" "}
                <strong>primary mechanism</strong> and routes the clinician-reviewed action; the
                second is the <strong>secondary mechanism</strong> and is surfaced as supporting
                context in the intelligence briefing.
              </p>
              <ul className="text-[11px] text-slate-600 list-disc pl-5 space-y-0.5">
                <li>Ties resolve in fixed mechanism order.</li>
                <li>Scoring is fully deterministic and clinician-auditable.</li>
                <li>
                  Future ML modules will only augment — never replace — this transparent backbone.
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Model cards */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Cpu className="h-4 w-4 text-sky-600" /> Simulated model cards
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-2">
            <ModelCard
              status="now"
              name="Rule-based mechanism scoring"
              inputs="10 CDFS items · pathway stage"
              output="0–100 risk · primary/secondary mechanism · clinician-reviewed action"
              notes="Transparent, deterministic, clinician-auditable. Used in this prototype."
            />
            <ModelCard
              status="planned"
              name="Logistic regression"
              inputs="CDFS items + stage + recent trajectory"
              output="P(next-step completion)"
              notes="Calibrated baseline for predictive validity studies."
            />
            <ModelCard
              status="planned"
              name="Survival model (Cox / discrete-time)"
              inputs="Risk trajectory · stage transitions · gaps"
              output="Time-to-disengagement hazard"
              notes="Quantifies how long continuity holds under different mechanism profiles."
            />
            <ModelCard
              status="planned"
              name="SHAP explanations"
              inputs="Trained predictive model"
              output="Per-client feature attributions"
              notes="Clinician-facing interpretability for individual risk estimates."
            />
            <ModelCard
              status="future"
              name="Contextual bandit"
              inputs="Mechanism profile · context · prior action outcomes"
              output="Adaptive next-step recommendation under clinician supervision"
              notes="Future adaptive intervention module — IRB-supervised pilot required."
            />
            <ModelCard
              status="planned"
              name="Bayesian hierarchical model"
              inputs="CDFS items nested in clinic / clinician / stage"
              output="Partial-pooled risk estimates with uncertainty"
              notes="Robust small-sample inference for multi-site pilots."
            />
          </CardContent>
        </Card>

        {/* Simulated viz */}
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader className="flex flex-row items-start justify-between space-y-0">
              <CardTitle className="text-base">Simulated feature importance</CardTitle>
              <Badge variant="outline" className="text-[10px]">
                Demo only
              </Badge>
            </CardHeader>
            <CardContent className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={featureImportance} layout="vertical">
                  <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                  <XAxis type="number" stroke="#64748b" fontSize={12} />
                  <YAxis type="category" dataKey="m" stroke="#64748b" fontSize={12} width={170} />
                  <Tooltip />
                  <Bar dataKey="v" fill="#0ea5e9" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-start justify-between space-y-0">
              <CardTitle className="text-base">Simulated calibration plot</CardTitle>
              <Badge variant="outline" className="text-[10px]">
                Demo only
              </Badge>
            </CardHeader>
            <CardContent className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={calibration}>
                  <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                  <XAxis
                    dataKey="predicted"
                    stroke="#64748b"
                    fontSize={12}
                    label={{
                      value: "Predicted risk",
                      position: "insideBottom",
                      offset: -2,
                      fontSize: 11,
                    }}
                  />
                  <YAxis stroke="#64748b" fontSize={12} domain={[0, 100]} />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="ideal"
                    stroke="#94a3b8"
                    strokeDasharray="4 4"
                    dot={false}
                    name="Ideal"
                  />
                  <Line
                    type="monotone"
                    dataKey="observed"
                    stroke="#0284c7"
                    strokeWidth={2}
                    dot={{ r: 3 }}
                    name="Observed"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-start justify-between space-y-0">
              <CardTitle className="text-base">
                Simulated survival: time-to-disengagement by risk
              </CardTitle>
              <Badge variant="outline" className="text-[10px]">
                Demo only
              </Badge>
            </CardHeader>
            <CardContent className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={survival}>
                  <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                  <XAxis
                    dataKey="week"
                    stroke="#64748b"
                    fontSize={12}
                    label={{
                      value: "Weeks since last contact",
                      position: "insideBottom",
                      offset: -2,
                      fontSize: 11,
                    }}
                  />
                  <YAxis
                    stroke="#64748b"
                    fontSize={12}
                    domain={[0, 1]}
                    label={{
                      value: "Retention",
                      angle: -90,
                      position: "insideLeft",
                      fontSize: 11,
                    }}
                  />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="low"
                    stroke="#10b981"
                    strokeWidth={2}
                    dot={false}
                    name="Low risk"
                  />
                  <Line
                    type="monotone"
                    dataKey="moderate"
                    stroke="#f59e0b"
                    strokeWidth={2}
                    dot={false}
                    name="Moderate"
                  />
                  <Line
                    type="monotone"
                    dataKey="high"
                    stroke="#e11d48"
                    strokeWidth={2}
                    dot={false}
                    name="High"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Mechanism correlation heatmap */}
          <Card>
            <CardHeader className="flex flex-row items-start justify-between space-y-0">
              <CardTitle className="text-base">Simulated mechanism correlation matrix</CardTitle>
              <Badge variant="outline" className="text-[10px]">
                Demo only
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="text-[10px] border-separate border-spacing-0.5">
                  <thead>
                    <tr>
                      <th />
                      {MECH_KEYS.map((k) => (
                        <th
                          key={k}
                          className="px-1 py-1 text-slate-500 font-medium text-left whitespace-nowrap"
                        >
                          {MECHANISM_LABEL[k].split(" ")[0]}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {MECH_KEYS.map((rk, i) => (
                      <tr key={rk}>
                        <td className="pr-2 text-slate-500 font-medium whitespace-nowrap">
                          {MECHANISM_LABEL[rk].split(" ")[0]}
                        </td>
                        {MECH_KEYS.map((_, j) => {
                          const v = corr[i][j];
                          const alpha = 0.15 + v * 0.7;
                          return (
                            <td
                              key={j}
                              className="w-9 h-7 text-center font-mono text-slate-900"
                              style={{ background: `rgba(14, 165, 233, ${alpha})` }}
                              title={`${MECHANISM_LABEL[rk]} ↔ ${MECHANISM_LABEL[MECH_KEYS[j]]}`}
                            >
                              {v.toFixed(2)}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-[11px] text-slate-500">
                Higher saturation = stronger pairwise correlation. Used to study transdiagnostic
                pathway-failure structure across mechanisms.
              </p>
            </CardContent>
          </Card>

          {/* Risk distribution by pathway stage */}
          <Card>
            <CardHeader className="flex flex-row items-start justify-between space-y-0">
              <CardTitle className="text-base">
                Simulated risk distribution by pathway stage
              </CardTitle>
              <Badge variant="outline" className="text-[10px]">
                Demo only
              </Badge>
            </CardHeader>
            <CardContent className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={riskByStage}>
                  <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                  <XAxis dataKey="stage" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="low" stackId="a" fill="#10b981" name="Low" />
                  <Bar dataKey="moderate" stackId="a" fill="#f59e0b" name="Moderate" />
                  <Bar dataKey="high" stackId="a" fill="#e11d48" name="High">
                    {riskByStage.map((_, i) => (
                      <Cell key={i} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Roadmap */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Research roadmap</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-2">
            <Module
              status="now"
              icon={<Activity className="h-4 w-4" />}
              title="Rule-based mechanism scoring"
              desc="Transparent 0–100 disengagement risk, today."
            />
            <Module
              status="next"
              icon={<Layers className="h-4 w-4" />}
              title="Logistic regression baseline"
              desc="Calibrated probability of next-step failure using CDFS items + stage."
            />
            <Module
              status="next"
              icon={<TimerReset className="h-4 w-4" />}
              title="Survival analysis"
              desc="Cox proportional hazards / discrete-time models for time-to-disengagement."
            />
            <Module
              status="later"
              icon={<Cpu className="h-4 w-4" />}
              title="Bayesian hierarchical model"
              desc="Partial pooling across clinics and pathway stages."
            />
            <Module
              status="later"
              icon={<Eye className="h-4 w-4" />}
              title="SHAP explainability"
              desc="Per-client feature attributions surfaced to the clinician."
            />
            <Module
              status="later"
              icon={<Scale className="h-4 w-4" />}
              title="Fairness & subgroup checks"
              desc="Equalized performance audits across demographic and pathway subgroups."
            />
            <Module
              status="later"
              icon={<GitBranch className="h-4 w-4" />}
              title="Adaptive intervention engine"
              desc="Contextual bandit for matching follow-up actions to mechanisms over time."
            />
            <Module
              status="next"
              icon={<Brain className="h-4 w-4" />}
              title="Psychometric validation"
              desc="Reliability, structural validity, and clinical anchoring of the CDFS."
            />
          </CardContent>
        </Card>

        <Card className="border-sky-200 bg-sky-50/40">
          <CardHeader>
            <CardTitle className="text-base text-sky-900">Model use disclaimer</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-sky-900/90">
            This prototype risk estimate is based on self-reported cognitive-emotional and practical
            friction. It is not a diagnosis and not a clinical decision. All scores are intended to
            support — never replace — clinician judgment. All performance metrics shown on this page
            are simulated demo values for prototype illustration only.
          </CardContent>
        </Card>
      </div>
    </PageShell>
  );
}

function Step({
  n,
  title,
  icon,
  children,
}: {
  n: number;
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <li className="rounded-md border border-slate-200 bg-slate-50/40 p-3">
      <div className="flex items-center gap-2 text-slate-900">
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-sky-600 text-white text-xs font-semibold">
          {n}
        </span>
        <span className="font-medium">{title}</span>
        <span className="ml-auto text-sky-700">{icon}</span>
      </div>
      <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{children}</p>
    </li>
  );
}

function Module({
  status,
  icon,
  title,
  desc,
}: {
  status: "now" | "next" | "later";
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  const cfg =
    status === "now"
      ? {
          label: "Implemented",
          tone: "bg-emerald-50 text-emerald-700 border-emerald-200",
          dot: <CheckCircle2 className="h-3 w-3" />,
        }
      : status === "next"
        ? {
            label: "Next",
            tone: "bg-sky-50 text-sky-700 border-sky-200",
            dot: <CircleDashed className="h-3 w-3" />,
          }
        : {
            label: "Future",
            tone: "bg-slate-50 text-slate-600 border-slate-200",
            dot: <CircleDashed className="h-3 w-3" />,
          };
  return (
    <div className="rounded-md border border-slate-200 bg-white p-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-slate-900 text-sm font-medium">
          <span className="text-sky-700">{icon}</span>
          {title}
        </div>
        <Badge variant="outline" className={cfg.tone}>
          {cfg.dot} {cfg.label}
        </Badge>
      </div>
      <p className="mt-1.5 text-xs text-slate-600">{desc}</p>
    </div>
  );
}

function ModelCard({
  status,
  name,
  inputs,
  output,
  notes,
}: {
  status: "now" | "planned" | "future";
  name: string;
  inputs: string;
  output: string;
  notes: string;
}) {
  const cfg =
    status === "now"
      ? { label: "Implemented", tone: "bg-emerald-50 text-emerald-700 border-emerald-200" }
      : status === "planned"
        ? { label: "Planned", tone: "bg-sky-50 text-sky-700 border-sky-200" }
        : { label: "Future", tone: "bg-slate-50 text-slate-600 border-slate-200" };
  return (
    <div className="rounded-md border border-slate-200 bg-white p-3.5">
      <div className="flex items-start justify-between gap-2">
        <div className="text-sm font-semibold text-slate-900">{name}</div>
        <Badge variant="outline" className={cfg.tone + " text-[10px] shrink-0"}>
          {cfg.label}
        </Badge>
      </div>
      <dl className="mt-2 grid grid-cols-[64px_1fr] gap-x-2 gap-y-1 text-[11px]">
        <dt className="text-slate-500 uppercase tracking-wider">Inputs</dt>
        <dd className="text-slate-700">{inputs}</dd>
        <dt className="text-slate-500 uppercase tracking-wider">Output</dt>
        <dd className="text-slate-700">{output}</dd>
      </dl>
      <p className="mt-2 text-[11px] text-slate-600 leading-relaxed">{notes}</p>
    </div>
  );
}
