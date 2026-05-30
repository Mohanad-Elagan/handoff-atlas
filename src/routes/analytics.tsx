import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { PageShell } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";
import { MECHANISM_LABEL, MechanismKey, STAGES, stageLabel } from "@/lib/cdfs";
import { PathwayMap } from "@/components/PathwayMap";
import { Download, FlaskConical, Beaker, Microscope } from "lucide-react";

export const Route = createFileRoute("/analytics")({
  component: Analytics,
});

const RISK_COLORS: Record<string, string> = {
  low: "#10b981",
  moderate: "#f59e0b",
  high: "#e11d48",
};

function Analytics() {
  const [checkins, setCheckins] = useState<Tables<"checkins">[]>([]);
  const [clients, setClients] = useState<Tables<"clients">[]>([]);
  const [followups, setFollowups] = useState<Tables<"followups">[]>([]);

  useEffect(() => {
    (async () => {
      const [c, ck, fu] = await Promise.all([
        supabase.from("clients").select("*"),
        supabase.from("checkins").select("*").not("client_id", "is", null),
        supabase.from("followups").select("*"),
      ]);
      setClients(c.data ?? []);
      setCheckins(ck.data ?? []);
      setFollowups(fu.data ?? []);
    })();
  }, []);

  // latest checkin per client
  const latestArr = useMemo(() => {
    const latest = new Map<string, Tables<"checkins">>();
    for (const c of [...checkins].sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    )) {
      if (!c.client_id) continue;
      if (!latest.has(c.client_id)) latest.set(c.client_id, c);
    }
    return Array.from(latest.values());
  }, [checkins]);

  const total = clients.length;
  const avg = latestArr.length
    ? Math.round(latestArr.reduce((s, c) => s + c.risk_score, 0) / latestArr.length)
    : 0;

  const riskCounts = { low: 0, moderate: 0, high: 0 } as Record<string, number>;
  latestArr.forEach((c) => (riskCounts[c.risk_category] += 1));
  const riskPct = (k: string) =>
    latestArr.length ? Math.round((riskCounts[k] / latestArr.length) * 100) : 0;

  // pathway risk map
  const pathwayData = STAGES.map((s) => {
    const arr = latestArr.filter((c) => c.stage === s.key);
    return {
      key: s.key,
      count: arr.length,
      risk: arr.length
        ? Math.round(arr.reduce((a, c) => a + c.risk_score, 0) / arr.length)
        : undefined,
    };
  });

  // mechanism distribution
  const mechCounts: Record<string, number> = {};
  latestArr.forEach((c) => {
    mechCounts[c.primary_mechanism] = (mechCounts[c.primary_mechanism] || 0) + 1;
  });
  const mechData = Object.entries(mechCounts)
    .map(([k, v]) => ({
      m: MECHANISM_LABEL[k as MechanismKey] ?? k,
      v,
    }))
    .sort((a, b) => b.v - a.v);

  const completion = followups.length
    ? Math.round((followups.filter((f) => f.completed).length / followups.length) * 100)
    : 0;

  const clientToCat = new Map<string, string>();
  latestArr.forEach((c) => {
    if (c.client_id) clientToCat.set(c.client_id, c.risk_category);
  });
  const compByRisk: Record<string, { done: number; total: number }> = {
    low: { done: 0, total: 0 },
    moderate: { done: 0, total: 0 },
    high: { done: 0, total: 0 },
  };
  followups.forEach((f) => {
    const cat = clientToCat.get(f.client_id);
    if (!cat) return;
    compByRisk[cat].total += 1;
    if (f.completed) compByRisk[cat].done += 1;
  });
  const completionByRisk = (["low", "moderate", "high"] as const).map((k) => ({
    cat: k[0].toUpperCase() + k.slice(1),
    pct: compByRisk[k].total > 0 ? Math.round((compByRisk[k].done / compByRisk[k].total) * 100) : 0,
  }));

  function exportCSV() {
    const headers = [
      "checkin_id",
      "client_id",
      "stage",
      "risk_score",
      "risk_category",
      "primary_mechanism",
      "secondary_mechanism",
      "created_at",
    ];
    const rows = checkins.map((c) => [
      c.id,
      c.client_id ?? "",
      c.stage,
      c.risk_score,
      c.risk_category,
      c.primary_mechanism,
      c.secondary_mechanism ?? "",
      c.created_at,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "continuityiq_analytics_export.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <PageShell
      eyebrow="Research lab · synthetic cohort"
      title="Aggregate disengagement signal"
      description="Cohort-level mechanism distribution, pathway-stage risk map, and simulated model performance — for prototype research use only."
      actions={
        <Button onClick={exportCSV} variant="outline" className="border-slate-300">
          <Download className="h-4 w-4" /> Export CSV
        </Button>
      }
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 space-y-5">
        {/* Top KPIs */}
        <div className="grid gap-2 grid-cols-2 md:grid-cols-4">
          <Kpi label="Synthetic participants" value={total} />
          <Kpi label="Avg disengagement risk" value={avg} />
          <Kpi label="High-risk share" value={`${riskPct("high")}%`} tone="rose" />
          <Kpi label="Next-step completion" value={`${completion}%`} tone="emerald" />
        </div>

        {/* Pathway-stage risk map */}
        <Panel
          eyebrow="Pathway-stage risk map"
          title="Where in the pathway is friction concentrating?"
        >
          <PathwayMap data={pathwayData} showLegend />
        </Panel>

        {/* Two-column distributions */}
        <div className="grid gap-4 lg:grid-cols-2">
          <Panel eyebrow="Mechanism distribution" title="Primary mechanism across the cohort">
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mechData} layout="vertical" margin={{ left: 8 }}>
                  <CartesianGrid stroke="#eef2f7" strokeDasharray="3 3" />
                  <XAxis type="number" stroke="#94a3b8" fontSize={11} />
                  <YAxis type="category" dataKey="m" stroke="#475569" fontSize={11} width={170} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 8,
                      border: "1px solid #e2e8f0",
                      fontSize: 12,
                    }}
                  />
                  <Bar dataKey="v" fill="#0ea5e9" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Panel>

          <Panel eyebrow="Completion by risk" title="Next-step completion by latest risk category">
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={completionByRisk}>
                  <CartesianGrid stroke="#eef2f7" strokeDasharray="3 3" />
                  <XAxis dataKey="cat" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 8,
                      border: "1px solid #e2e8f0",
                      fontSize: 12,
                    }}
                  />
                  <Bar dataKey="pct" radius={[6, 6, 0, 0]}>
                    {completionByRisk.map((d) => (
                      <Cell key={d.cat} fill={RISK_COLORS[d.cat.toLowerCase()]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Panel>
        </div>

        {/* Stage-by-risk strip */}
        <Panel eyebrow="Synthetic cohort overview" title="Average risk and population by stage">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
            {pathwayData.map((d) => (
              <div
                key={d.key}
                className="rounded-lg border border-slate-200 bg-slate-50/40 px-3 py-3"
              >
                <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500">
                  {stageLabel(d.key)}
                </div>
                <div className="mt-1 text-xl font-semibold text-slate-900 tabular-nums">
                  {d.risk ?? "—"}
                </div>
                <div className="text-[11px] text-slate-500 font-mono">n={d.count}</div>
              </div>
            ))}
          </div>
        </Panel>

        {/* Simulated model performance */}
        <Panel
          eyebrow="Simulated model performance"
          title="Demo metrics — not the result of a fitted model"
          tag="simulated"
        >
          <div className="grid gap-2 sm:grid-cols-4">
            <Lab label="AUC" value="0.78" />
            <Lab label="Sensitivity" value="0.74" />
            <Lab label="Specificity" value="0.71" />
            <Lab label="Calibration" value="In tolerance" />
          </div>
          <p className="mt-3 text-[11px] text-slate-500 leading-relaxed">
            These values are illustrative for the prototype only. The roadmap includes psychometric
            validation, logistic-regression and survival-analysis baselines, Bayesian hierarchical
            modelling, SHAP explanations, and fairness-aware subgroup evaluation.
          </p>
        </Panel>

        <div className="grid gap-4 lg:grid-cols-2">
          <Panel
            eyebrow="Research questions"
            title="Pre-registered targets"
            icon={<Microscope className="h-3.5 w-3.5" />}
          >
            <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-700">
              <li>
                Do cognitive-emotional friction trajectories predict next-step care failure beyond
                symptom severity?
              </li>
              <li>
                Which mechanism best predicts disengagement: avoidance, executive-function friction,
                practical barriers, alliance/fit, or low hope?
              </li>
              <li>Can mechanism-matched clinician follow-up improve next-step completion?</li>
            </ol>
          </Panel>
          <Panel
            eyebrow="Roadmap"
            title="Future quantitative modules"
            icon={<Beaker className="h-3.5 w-3.5" />}
          >
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700">
              <li>Psychometric validation of the CDFS</li>
              <li>Logistic-regression and survival-analysis baselines</li>
              <li>Bayesian hierarchical modelling</li>
              <li>SHAP explanations and counterfactuals</li>
              <li>Fairness and subgroup performance checks</li>
              <li>Adaptive intervention engine / contextual bandit</li>
            </ul>
            <Link to="/model" className="mt-3 inline-flex text-xs text-sky-700 hover:underline">
              See the computational model lab →
            </Link>
          </Panel>
        </div>
      </div>
    </PageShell>
  );
}

function Kpi({
  label,
  value,
  tone,
}: {
  label: string;
  value: number | string;
  tone?: "rose" | "emerald";
}) {
  const t =
    tone === "rose" ? "text-rose-700" : tone === "emerald" ? "text-emerald-700" : "text-slate-900";
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3.5">
      <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500">{label}</div>
      <div className={"mt-1 text-2xl font-semibold tabular-nums " + t}>{value}</div>
    </div>
  );
}

function Panel({
  eyebrow,
  title,
  children,
  tag,
  icon,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
  tag?: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
        <div>
          <div className="text-[10px] uppercase tracking-[0.18em] text-sky-700 font-semibold flex items-center gap-1.5">
            {icon ?? <FlaskConical className="h-3.5 w-3.5" />} {eyebrow}
          </div>
          <div className="text-sm font-semibold text-slate-900 mt-0.5">{title}</div>
        </div>
        {tag && (
          <span className="text-[10px] uppercase tracking-[0.18em] font-mono px-2 py-0.5 rounded-full border border-amber-200 bg-amber-50 text-amber-800">
            {tag}
          </span>
        )}
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

function Lab({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50/60 px-3 py-3">
      <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500">{label}</div>
      <div className="mt-1 text-lg font-semibold text-slate-900 tabular-nums">{value}</div>
    </div>
  );
}
