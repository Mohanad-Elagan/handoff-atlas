import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { PageShell } from "@/components/SiteLayout";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import {
  MECHANISM_LABEL,
  MechanismKey,
  STAGES,
  StageKey,
  mechanismsFromCheckin,
  riskColor,
  trendColor,
} from "@/lib/cdfs";
import { PathwayCanvas } from "@/components/PathwayCanvas";
import { CaseInspector, CaseInspectorClient } from "@/components/CaseInspector";
import { CrisisNote } from "@/components/CrisisNote";
import {
  ArrowRight,
  TrendingDown,
  TrendingUp,
  Minus,
  Search,
  Filter,
  Users,
  AlertTriangle,
  Activity,
  CheckCircle2,
  Brain,
  X,
} from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/dashboard")({
  component: Dashboard,
});

interface Row {
  id: string;
  display_id: string;
  stage: string;
  assigned_clinician: string | null;
  last_checkin: string | null;
  risk: number | null;
  category: string | null;
  primary: string | null;
  secondary: string | null;
  action: string | null;
  trend: string | null;
  items?: Tables<"checkins"> | null;
  open_response?: string | null;
}

function Dashboard() {
  const [rows, setRows] = useState<Row[]>([]);
  const [followups, setFollowups] = useState<Tables<"followups">[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [stage, setStage] = useState<StageKey | "all">("all");
  const [risk, setRisk] = useState("all");
  const [mech, setMech] = useState("all");
  const [trend, setTrend] = useState("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [inspectorOpen, setInspectorOpen] = useState(false);

  const loadPanel = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const { data: clients, error: clientsError } = await supabase
        .from("clients")
        .select("id, display_id, stage, assigned_clinician")
        .order("display_id");
      if (clientsError) throw clientsError;

      const { data: ckins, error: checkinsError } = await supabase
        .from("checkins")
        .select("*")
        .not("client_id", "is", null)
        .order("created_at", { ascending: false });
      if (checkinsError) throw checkinsError;

      const { data: fu, error: followupsError } = await supabase.from("followups").select("*");
      if (followupsError) throw followupsError;

      const latest = new Map<string, Tables<"checkins">>();
      for (const c of ckins ?? []) {
        if (c.client_id && !latest.has(c.client_id)) latest.set(c.client_id, c);
      }

      const out: Row[] = (clients ?? []).map((c) => {
        const l = latest.get(c.id);
        return {
          id: c.id,
          display_id: c.display_id,
          stage: c.stage,
          assigned_clinician: c.assigned_clinician,
          last_checkin: l?.created_at ?? null,
          risk: l?.risk_score ?? null,
          category: l?.risk_category ?? null,
          primary: l?.primary_mechanism ?? null,
          secondary: l?.secondary_mechanism ?? null,
          action: l?.recommended_action ?? null,
          trend: l?.trend ?? null,
          items: l,
          open_response: l?.open_response ?? null,
        };
      });
      setRows(out);
      setFollowups(fu ?? []);
      const sorted = [...out]
        .filter((r) => r.risk !== null)
        .sort((a, b) => (b.risk ?? 0) - (a.risk ?? 0));
      if (sorted[0]) setSelectedId(sorted[0].id);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Could not load the synthetic research cohort.";
      setLoadError(message);
      setRows([]);
      setFollowups([]);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPanel();
  }, [loadPanel]);

  const filtered = useMemo(() => {
    return rows.filter((r) => {
      if (q && !r.display_id.toLowerCase().includes(q.toLowerCase())) return false;
      if (stage !== "all" && r.stage !== stage) return false;
      if (risk !== "all" && r.category !== risk) return false;
      if (mech !== "all" && r.primary !== mech) return false;
      if (trend !== "all" && r.trend !== trend) return false;
      return true;
    });
  }, [rows, q, stage, risk, mech, trend]);

  const summary = useMemo(() => {
    const total = rows.length;
    const high = rows.filter((r) => r.category === "high").length;
    const withRisk = rows.filter((r) => r.risk !== null);
    const avg = withRisk.length
      ? Math.round(withRisk.reduce((s, r) => s + (r.risk ?? 0), 0) / withRisk.length)
      : 0;
    const mechCount: Record<string, number> = {};
    rows.forEach((r) => {
      if (r.primary) mechCount[r.primary] = (mechCount[r.primary] || 0) + 1;
    });
    const topMech = Object.entries(mechCount).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
    const completion = followups.length
      ? Math.round((followups.filter((f) => f.completed).length / followups.length) * 100)
      : 0;
    return { total, high, avg, topMech, completion };
  }, [rows, followups]);

  const pathwayData = useMemo(() => {
    return STAGES.map((s) => {
      const inStage = rows.filter((r) => r.stage === s.key && r.risk !== null);
      const avg = inStage.length
        ? Math.round(inStage.reduce((acc, r) => acc + (r.risk ?? 0), 0) / inStage.length)
        : undefined;
      return {
        key: s.key,
        count: rows.filter((r) => r.stage === s.key).length,
        risk: avg,
        highlight: stage === s.key,
      };
    });
  }, [rows, stage]);

  const grouped = useMemo(() => {
    const m: Record<string, Row[]> = {};
    STAGES.forEach((s) => (m[s.key] = []));
    filtered.forEach((r) => {
      (m[r.stage] ||= []).push(r);
    });
    // sort each by risk desc
    Object.keys(m).forEach((k) => m[k].sort((a, b) => (b.risk ?? -1) - (a.risk ?? -1)));
    return m;
  }, [filtered]);

  const selected = useMemo(() => rows.find((r) => r.id === selectedId) ?? null, [rows, selectedId]);

  const selectedMechs = useMemo<Partial<Record<MechanismKey, number>>>(() => {
    const it = selected?.items;
    if (!it) return {};
    return mechanismsFromCheckin(it);
  }, [selected]);

  const anyFilter = stage !== "all" || risk !== "all" || mech !== "all" || trend !== "all" || q;

  return (
    <PageShell
      eyebrow="Command center · synthetic research cohort"
      title="Care-continuity intelligence"
      description="Where, why, and how care-disengagement risk is forming across the synthetic research cohort — mapped to pathway stage and cognitive-emotional friction mechanism."
      actions={
        <Button asChild variant="outline" className="border-slate-300">
          <Link to="/analytics">
            <Activity className="h-4 w-4" /> Research analytics
          </Link>
        </Button>
      }
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 py-4 space-y-4">
        {/* Demo case quick-select */}
        <DemoCaseSelector
          rows={rows}
          onSelect={(payload) => {
            setStage(payload.stage);
            setRisk(payload.risk);
            setMech(payload.mech);
            const match = rows.find(
              (r) =>
                (payload.stage === "all" || r.stage === payload.stage) &&
                (payload.mech === "all" || r.primary === payload.mech),
            );
            if (match) setSelectedId(match.id);
          }}
          onReset={() => {
            setStage("all");
            setRisk("all");
            setMech("all");
            setTrend("all");
            setQ("");
          }}
        />

        {/* metric strip */}
        <div className="grid gap-2 grid-cols-2 md:grid-cols-5">
          <MetricChip
            icon={<Users className="h-3.5 w-3.5" />}
            label="Clients"
            value={summary.total}
          />
          <MetricChip
            icon={<AlertTriangle className="h-3.5 w-3.5" />}
            label="High risk"
            value={summary.high}
            tone="rose"
          />
          <MetricChip
            icon={<Activity className="h-3.5 w-3.5" />}
            label="Avg risk"
            value={summary.avg}
          />
          <MetricChip
            icon={<Brain className="h-3.5 w-3.5" />}
            label="Top mechanism"
            value={
              summary.topMech
                ? MECHANISM_LABEL[summary.topMech as MechanismKey].replace(" friction", "")
                : "—"
            }
            small
          />
          <MetricChip
            icon={<CheckCircle2 className="h-3.5 w-3.5" />}
            label="Next-step completion"
            value={`${summary.completion}%`}
            tone="emerald"
          />
        </div>

        {/* Pathway Canvas — signature visual */}
        <div className="rounded-2xl border border-[var(--line-hairline)] bg-white p-4 pt-5 relative overflow-hidden">
          <div className="flex items-center justify-between mb-2">
            <div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-[var(--ink-slate)] font-semibold">
                Care Pathway Intelligence Canvas
              </div>
              <div className="text-sm text-slate-700 mt-0.5">
                Click a pathway node to filter cases. Hover for plain-language stage notes.
              </div>
            </div>
            {stage !== "all" && (
              <button
                onClick={() => setStage("all")}
                className="text-xs text-slate-600 hover:text-slate-900 inline-flex items-center gap-1"
              >
                <X className="h-3 w-3" /> Clear stage filter
              </button>
            )}
          </div>
          <PathwayCanvas
            data={pathwayData}
            activeStage={stage === "all" ? null : stage}
            onStageClick={(s: StageKey | null) => setStage(s ?? "all")}
          />
        </div>

        {/* command center 2-column — case board + filter rail. Inspector lives in a drawer. */}
        <div className="grid gap-4 lg:grid-cols-[240px_minmax(0,1fr)]">
          {/* LEFT: filters */}
          <aside className="space-y-3">
            <div className="rounded-xl border border-slate-200 bg-white">
              <div className="px-3 py-2.5 border-b border-slate-100 text-[10px] uppercase tracking-[0.18em] text-slate-500 font-semibold flex items-center gap-1.5">
                <Search className="h-3 w-3" /> Search
              </div>
              <div className="p-3">
                <Input
                  placeholder="display id…"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  className="h-9"
                />
              </div>
            </div>

            <FilterCard label="Pathway stage">
              <FilterPill active={stage === "all"} onClick={() => setStage("all")}>
                All stages
              </FilterPill>
              {STAGES.map((s) => (
                <FilterPill key={s.key} active={stage === s.key} onClick={() => setStage(s.key)}>
                  {s.short}
                </FilterPill>
              ))}
            </FilterCard>

            <FilterCard label="Risk category">
              {[
                ["all", "All risk"],
                ["low", "Low"],
                ["moderate", "Moderate"],
                ["high", "High"],
              ].map(([v, l]) => (
                <FilterPill
                  key={v}
                  active={risk === v}
                  onClick={() => setRisk(v as string)}
                  tone={v as string}
                >
                  {l}
                </FilterPill>
              ))}
            </FilterCard>

            <FilterCard label="Primary mechanism">
              <FilterPill active={mech === "all"} onClick={() => setMech("all")}>
                All
              </FilterPill>
              {Object.entries(MECHANISM_LABEL).map(([k, v]) => (
                <FilterPill key={k} active={mech === k} onClick={() => setMech(k)}>
                  {v.replace(" friction", "")}
                </FilterPill>
              ))}
            </FilterCard>

            <FilterCard label="Trend">
              {[
                ["all", "All"],
                ["improving", "Improving"],
                ["stable", "Stable"],
                ["worsening", "Worsening"],
              ].map(([v, l]) => (
                <FilterPill key={v} active={trend === v} onClick={() => setTrend(v as string)}>
                  {l}
                </FilterPill>
              ))}
            </FilterCard>

            {anyFilter && (
              <button
                onClick={() => {
                  setQ("");
                  setStage("all");
                  setRisk("all");
                  setMech("all");
                  setTrend("all");
                }}
                className="w-full text-xs text-slate-600 hover:text-slate-900 inline-flex items-center justify-center gap-1 py-1.5 border border-dashed border-slate-300 rounded-md"
              >
                <Filter className="h-3 w-3" /> Reset filters
              </button>
            )}
          </aside>

          {/* CENTER: risk board grouped by stage */}
          <section className="space-y-4">
            {loading ? (
              <div className="rounded-xl border border-slate-200 bg-white p-8 text-sm text-slate-500">
                Loading synthetic cohort…
              </div>
            ) : loadError ? (
              <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-8 text-center space-y-3">
                <p className="text-sm text-rose-900">{loadError}</p>
                <p className="text-xs text-rose-800/80">
                  The dashboard needs the built-in synthetic cohort or a configured Supabase demo.
                </p>
                <Button variant="outline" className="border-rose-300" onClick={() => loadPanel()}>
                  Retry
                </Button>
              </div>
            ) : rows.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-sm text-slate-500 text-center">
                No synthetic clients loaded. Try refreshing the page.
              </div>
            ) : filtered.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-sm text-slate-500 text-center">
                No clients match the current filters.
              </div>
            ) : (
              STAGES.filter((s) =>
                stage === "all" ? grouped[s.key]?.length : s.key === stage,
              ).map((s) => {
                const list = grouped[s.key] ?? [];
                if (!list.length) return null;
                return (
                  <div
                    key={s.key}
                    className="rounded-xl border border-slate-200 bg-white overflow-hidden"
                  >
                    <div className="flex items-center justify-between px-4 py-2.5 bg-gradient-to-r from-slate-50 to-white border-b border-slate-100">
                      <div className="flex items-center gap-2">
                        <span className="inline-block h-1.5 w-1.5 rounded-full bg-sky-500" />
                        <h3 className="text-sm font-semibold text-slate-900">{s.label}</h3>
                        <span className="text-[10px] text-slate-500 font-mono">
                          n={list.length}
                        </span>
                      </div>
                    </div>
                    <ul className="divide-y divide-slate-100">
                      {list.map((r) => (
                        <li
                          key={r.id}
                          onClick={() => {
                            setSelectedId(r.id);
                            setInspectorOpen(true);
                          }}
                          className={
                            "px-4 py-3 cursor-pointer transition flex items-center gap-3 " +
                            (selectedId === r.id ? "bg-sky-50/60" : "hover:bg-slate-50")
                          }
                        >
                          {/* risk gauge */}
                          <RiskBar value={r.risk} category={r.category} />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-semibold text-slate-900 truncate">
                                {r.display_id}
                              </span>
                              {r.category && (
                                <Badge
                                  variant="outline"
                                  className={
                                    "text-[10px] uppercase tracking-wider " + riskColor(r.category)
                                  }
                                >
                                  {r.category} · {r.risk}
                                </Badge>
                              )}
                            </div>
                            <div className="text-xs text-slate-600 truncate">
                              {r.primary ? MECHANISM_LABEL[r.primary as MechanismKey] : "—"} ·{" "}
                              {r.assigned_clinician ?? "Unassigned"}
                            </div>
                          </div>
                          <div className={"text-xs flex items-center gap-1 " + trendColor(r.trend)}>
                            <TrendIcon t={r.trend} />
                            <span className="hidden sm:inline">{r.trend ?? "—"}</span>
                          </div>
                          <Link
                            to="/clients/$id"
                            params={{ id: r.id }}
                            onClick={(e) => e.stopPropagation()}
                            className="text-[11px] text-sky-700 hover:underline inline-flex items-center gap-1"
                          >
                            open <ArrowRight className="h-3 w-3" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })
            )}
          </section>
        </div>

        <CrisisNote />
      </div>

      <CaseInspector
        open={inspectorOpen}
        onOpenChange={setInspectorOpen}
        client={
          selected
            ? ({
                id: selected.id,
                display_id: selected.display_id,
                stage: selected.stage,
                risk: selected.risk,
                category: selected.category,
                primary: selected.primary,
                secondary: selected.secondary,
                action: selected.action,
                trend: selected.trend,
                last_checkin: selected.last_checkin,
                open_response: selected.open_response ?? null,
                mechanisms: selectedMechs,
              } as CaseInspectorClient)
            : null
        }
      />
    </PageShell>
  );
}

function MetricChip({
  icon,
  label,
  value,
  tone,
  small,
}: {
  icon: React.ReactNode;
  label: string;
  value: number | string;
  tone?: "rose" | "emerald";
  small?: boolean;
}) {
  const t =
    tone === "rose" ? "text-rose-700" : tone === "emerald" ? "text-emerald-700" : "text-slate-900";
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-3">
      <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500 flex items-center gap-1.5">
        {icon} {label}
      </div>
      <div
        className={
          "mt-1 font-semibold tabular-nums " + (small ? "text-base" : "text-2xl") + " " + t
        }
      >
        {value}
      </div>
    </div>
  );
}

function FilterCard({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white">
      <div className="px-3 py-2.5 border-b border-slate-100 text-[10px] uppercase tracking-[0.18em] text-slate-500 font-semibold">
        {label}
      </div>
      <div className="p-2 flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

function FilterPill({
  active,
  onClick,
  children,
  tone,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  tone?: string;
}) {
  const activeColor =
    tone === "high"
      ? "bg-rose-600 text-white border-rose-600"
      : tone === "moderate"
        ? "bg-amber-500 text-white border-amber-500"
        : tone === "low"
          ? "bg-emerald-600 text-white border-emerald-600"
          : "bg-slate-950 text-white border-slate-950";
  return (
    <button
      onClick={onClick}
      className={
        "text-[11px] px-2.5 py-1 rounded-full border transition " +
        (active ? activeColor : "border-slate-200 bg-white text-slate-700 hover:border-slate-400")
      }
    >
      {children}
    </button>
  );
}

function TrendIcon({ t }: { t: string | null }) {
  if (t === "improving") return <TrendingDown className="inline h-3.5 w-3.5" />;
  if (t === "worsening") return <TrendingUp className="inline h-3.5 w-3.5" />;
  return <Minus className="inline h-3.5 w-3.5" />;
}

function RiskBar({ value, category }: { value: number | null; category: string | null }) {
  const v = value ?? 0;
  const color =
    category === "high"
      ? "bg-rose-500"
      : category === "moderate"
        ? "bg-amber-500"
        : category === "low"
          ? "bg-emerald-500"
          : "bg-slate-300";
  return (
    <div className="w-14 shrink-0">
      <div className="text-[10px] text-slate-500 text-right tabular-nums font-mono">
        {value ?? "—"}
      </div>
      <div className="mt-1 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
        <div className={"h-full rounded-full " + color} style={{ width: `${Math.min(100, v)}%` }} />
      </div>
    </div>
  );
}

type DemoCasePayload = {
  stage: StageKey | "all";
  risk: string;
  mech: string;
};

function DemoCaseSelector({
  rows,
  onSelect,
  onReset,
}: {
  rows: Row[];
  onSelect: (p: DemoCasePayload) => void;
  onReset: () => void;
}) {
  const cases: { id: string; label: string; sub: string; payload: DemoCasePayload }[] = [
    {
      id: "A",
      label: "Pre-care hesitation",
      sub: "Pre-clinical · clarity friction",
      payload: { stage: "pre_clinical", risk: "all", mech: "clarity" },
    },
    {
      id: "B",
      label: "Referral handoff failure",
      sub: "Referral · practical barrier",
      payload: { stage: "referral_transition", risk: "high", mech: "practical_barrier" },
    },
    {
      id: "C",
      label: "Post-discharge relapse warning",
      sub: "Post-clinical · relapse warning",
      payload: { stage: "post_clinical", risk: "all", mech: "relapse_warning" },
    },
  ];
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 flex flex-wrap items-center gap-2">
      <div className="text-[10px] uppercase tracking-wide text-slate-500 font-semibold mr-1">
        Demo case
      </div>
      {cases.map((c) => {
        const disabled = !rows.length;
        return (
          <button
            key={c.id}
            disabled={disabled}
            onClick={() => onSelect(c.payload)}
            className="group inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-left hover:border-sky-400 hover:bg-sky-50/50 transition disabled:opacity-50"
          >
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-950 text-sky-300 text-[10px] font-mono">
              {c.id}
            </span>
            <span className="leading-tight">
              <span className="block text-xs font-semibold text-slate-900">{c.label}</span>
              <span className="block text-[10px] text-slate-500 font-mono">{c.sub}</span>
            </span>
          </button>
        );
      })}
      <button
        onClick={onReset}
        className="ml-auto text-[11px] text-slate-600 hover:text-slate-900 inline-flex items-center gap-1 border border-dashed border-slate-300 rounded-md px-2.5 py-1"
      >
        Reset
      </button>
    </div>
  );
}
