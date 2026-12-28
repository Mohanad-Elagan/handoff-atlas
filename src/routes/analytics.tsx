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
import { toast } from "sonner";
import { Download, FlaskConical, Beaker, Microscope, Copy } from "lucide-react";

export const Route = createFileRoute("/analytics")({
  component: Analytics,
  head: () => ({
    meta: [
      { title: "Handoff Intelligence — Handoff Atlas" },
      {
        name: "description",
        content:
          "Cohort-level handoff-failure risk by pathway stage, completion rates across handoffs, top friction mechanisms, and simulated model calibration. Synthetic data only.",
      },
    ],
  }),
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
  const clientToStage = new Map<string, string>();
  latestArr.forEach((c) => {
    if (c.client_id) {
      clientToCat.set(c.client_id, c.risk_category);
      clientToStage.set(c.client_id, c.stage);
    }
  });

  // Completion rate across the key handoffs, by the stage the client is in.
  function completionForStage(stageKey: string) {
    const rel = followups.filter((f) => clientToStage.get(f.client_id) === stageKey);
    return rel.length ? Math.round((rel.filter((f) => f.completed).length / rel.length) * 100) : 0;
  }
  const referralCompletion = completionForStage("referral_transition");
  const postDischargeCompletion = completionForStage("post_clinical");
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

  function buildExportPayload() {
    return {
      exported_at: new Date().toISOString(),
      synthetic_only: true,
      checkins,
      followups,
    };
  }

  function exportJSON() {
    const blob = new Blob([JSON.stringify(buildExportPayload(), null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "handoff_atlas_analytics_export.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  async function copyJSON() {
    try {
      await navigator.clipboard.writeText(JSON.stringify(buildExportPayload(), null, 2));
      toast.success("Copied JSON to clipboard");
    } catch {
      toast.error("Could not copy JSON — try Export JSON instead.");
    }
  }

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
    a.download = "handoff_atlas_analytics_export.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <PageShell
      eyebrow="Handoff Intelligence · synthetic cohort"
      title="Where the handoff is failing across the pathway"
      description="Cohort-level handoff-failure risk by pathway stage, completion rates across handoffs, top friction mechanisms, and simulated model calibration — for prototype research use only."
      actions={
        <div className="flex flex-wrap gap-2">
          <Button onClick={exportCSV} variant="outline" className="border-slate-300">
            <Download className="h-4 w-4" /> Export CSV
          </Button>
          <Button onClick={exportJSON} variant="outline" className="border-slate-300">
            <Download className="h-4 w-4" /> Export JSON
          </Button>
          <Button onClick={copyJSON} variant="outline" className="border-slate-300">
            <Copy className="h-4 w-4" /> Copy JSON
          </Button>
        </div>
      }
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 space-y-5">
        {/* Top KPIs */}
        <div className="grid gap-2 grid-cols-2 md:grid-cols-4">
          <Kpi label="Synthetic participants" value={total} />
          <Kpi label="Avg handoff-failure risk" value={avg} />
          <Kpi label="High-risk share" value={`${riskPct("high")}%`} tone="rose" />
          <Kpi label="Next-step completion" value={`${completion}%`} tone="emerald" />
        </div>

        {/* Completion across the key handoffs */}
        <div className="grid gap-2 grid-cols-1 md:grid-cols-3">
          <Kpi label="Next-step completion rate" value={`${completion}%`} tone="emerald" />
          <Kpi
            label="Referral handoff completion"
            value={`${referralCompletion}%`}
            tone="emerald"
          />
          <Kpi
            label="Post-discharge follow-up completion"
            value={`${postDischargeCompletion}%`}
            tone="emerald"
          />
        </div>

        {/* Handoff-failure risk by stage */}
        <Panel
          eyebrow="Handoff-failure risk by pathway stage"
          title="Where in the pathway is the handoff breaking?"
        >
          <PathwayMap data={pathwayData} showLegend />
        </Panel>

        {/* Two-column distributions */}
        <div className="grid gap-4 lg:grid-cols-2">
          <Panel
            eyebrow="Top friction mechanisms"
            title="Primary mechanism driving the handoff failure"
          >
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

          <Panel
            eyebrow="Completion by risk"
            title="Next-step completion by latest handoff-failure risk"
          >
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

        {/* Simulated model calibration */}
        <Panel
          eyebrow="Simulated model calibration"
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
            These values are illustrative for the prototype only. A real release would report a
            calibration curve and Brier score, plus a{" "}
            <span className="font-medium text-slate-600">time-to-disengagement</span> survival
            analysis. Psychometric validation, logistic-regression and survival baselines, Bayesian
            hierarchical modelling, SHAP explanations, and{" "}
            <span className="font-medium text-slate-600">fairness / subgroup validation</span> are
            described on the Model and Research pages.
          </p>
        </Panel>

        <div className="grid gap-4 lg:grid-cols-2">
          <Panel
            eyebrow="Research questions"
            title="Planned study questions"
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
            title="Quantitative methods roadmap"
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
