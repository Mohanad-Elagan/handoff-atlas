import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { PageShell } from "@/components/SiteLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import {
  MECHANISM_LABEL,
  MechanismKey,
  mechanismsFromCheckin,
  riskColor,
  stageLabel,
} from "@/lib/cdfs";
import { RiskFingerprint } from "@/components/RiskFingerprint";
import { MechanismBriefing } from "@/components/MechanismBriefing";
import { CrisisNote } from "@/components/CrisisNote";
import {
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Area,
  AreaChart,
} from "recharts";
import { ArrowLeft, CheckCircle2, NotebookPen } from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";

export const Route = createFileRoute("/clients/$id")({
  component: ClientDetail,
});

function ClientDetail() {
  const { id } = Route.useParams();
  const [client, setClient] = useState<Tables<"clients"> | null>(null);
  const [checkins, setCheckins] = useState<Tables<"checkins">[]>([]);
  const [notes, setNotes] = useState<Tables<"clinician_notes">[]>([]);
  const [followups, setFollowups] = useState<Tables<"followups">[]>([]);
  const [noteText, setNoteText] = useState("");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const [c, ck, nt, fu] = await Promise.all([
      supabase.from("clients").select("*").eq("id", id).maybeSingle(),
      supabase
        .from("checkins")
        .select("*")
        .eq("client_id", id)
        .order("created_at", { ascending: true }),
      supabase
        .from("clinician_notes")
        .select("*")
        .eq("client_id", id)
        .order("created_at", { ascending: false }),
      supabase
        .from("followups")
        .select("*")
        .eq("client_id", id)
        .order("created_at", { ascending: false }),
    ]);
    setClient(c.data);
    setCheckins(ck.data ?? []);
    setNotes(nt.data ?? []);
    setFollowups(fu.data ?? []);
    setLoading(false);
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  async function addNote() {
    if (!noteText.trim()) return;
    const { error } = await supabase
      .from("clinician_notes")
      .insert({ client_id: id, note_text: noteText.trim().slice(0, 1000) });
    if (error) return toast.error(error.message);
    setNoteText("");
    toast.success("Demo note saved");
    load();
  }

  async function markFollowup() {
    const latest = followups.find((f) => !f.completed);
    if (latest) {
      await supabase
        .from("followups")
        .update({ completed: true, completed_at: new Date().toISOString() })
        .eq("id", latest.id);
    } else {
      await supabase.from("followups").insert({
        client_id: id,
        action_type: "Follow-up completed",
        completed: true,
        completed_at: new Date().toISOString(),
      });
    }
    toast.success("Follow-up marked completed");
    load();
  }

  const latest = checkins[checkins.length - 1];

  const trendData = useMemo(
    () =>
      checkins.map((c) => ({
        date: format(new Date(c.created_at), "MMM d"),
        risk: c.risk_score,
      })),
    [checkins],
  );

  const mechs = useMemo<Partial<Record<MechanismKey, number>>>(() => {
    if (!latest) return {};
    return mechanismsFromCheckin(latest);
  }, [latest]);

  if (loading)
    return (
      <PageShell>
        <div className="mx-auto max-w-5xl px-4 py-8 text-sm text-slate-500">Loading…</div>
      </PageShell>
    );

  if (!client)
    return (
      <PageShell>
        <div className="mx-auto max-w-5xl px-4 py-8">
          <p className="text-slate-700">Client not found.</p>
          <Link to="/dashboard" className="text-sky-700 hover:underline text-sm">
            ← Back to command center
          </Link>
        </div>
      </PageShell>
    );

  return (
    <PageShell>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6">
        <Link
          to="/dashboard"
          className="text-xs text-slate-600 hover:text-slate-900 inline-flex items-center gap-1"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Command center
        </Link>

        <div className="mt-3 flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-sky-700 font-semibold">
              Client record · synthetic
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950 font-mono">
              {client.display_id}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              {stageLabel(client.stage)} · {client.assigned_clinician ?? "Unassigned"}
            </p>
          </div>
          {latest && (
            <div className="flex items-center gap-2">
              <Badge
                variant="outline"
                className={
                  "text-[10px] uppercase tracking-wider " + riskColor(latest.risk_category)
                }
              >
                Risk {latest.risk_score} · {latest.risk_category}
              </Badge>
              <Button
                onClick={markFollowup}
                className="bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                <CheckCircle2 className="h-4 w-4" /> Mark follow-up completed
              </Button>
            </div>
          )}
        </div>

        {/* Safety boundary — consistent on every care-related view */}
        <div className="mt-4">
          <CrisisNote />
        </div>

        {/* Continuity profile strip */}
        {latest && (
          <div className="mt-5 grid gap-2 grid-cols-2 md:grid-cols-5">
            <ProfileStat label="Pathway stage" value={stageLabel(client.stage)} />
            <ProfileStat
              label="Care-continuity risk"
              value={`${latest.risk_score}/100`}
              tone={
                latest.risk_category === "high"
                  ? "rose"
                  : latest.risk_category === "moderate"
                    ? "amber"
                    : "emerald"
              }
            />
            <ProfileStat
              label="Primary mechanism"
              value={MECHANISM_LABEL[latest.primary_mechanism as MechanismKey].replace(
                " friction",
                "",
              )}
              small
            />
            <ProfileStat
              label="Secondary mechanism"
              value={
                latest.secondary_mechanism
                  ? MECHANISM_LABEL[latest.secondary_mechanism as MechanismKey].replace(
                      " friction",
                      "",
                    )
                  : "—"
              }
              small
            />
            <ProfileStat
              label="Trajectory"
              value={latest.trend ?? "—"}
              tone={
                latest.trend === "worsening"
                  ? "rose"
                  : latest.trend === "improving"
                    ? "emerald"
                    : "slate"
              }
              small
            />
          </div>
        )}

        {/* Fingerprint + briefing */}
        <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(320px,420px)_minmax(0,1fr)]">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500 font-semibold mb-2">
              Risk fingerprint · latest check-in
            </div>
            {latest ? (
              <RiskFingerprint
                mechanisms={mechs}
                primary={latest.primary_mechanism as MechanismKey}
                secondary={latest.secondary_mechanism as MechanismKey}
              />
            ) : (
              <p className="text-sm text-slate-500">No check-ins yet.</p>
            )}
          </div>

          {latest && (
            <MechanismBriefing
              displayId={client.display_id}
              stage={client.stage}
              risk={latest.risk_score}
              category={latest.risk_category}
              primary={latest.primary_mechanism as MechanismKey}
              secondary={latest.secondary_mechanism as MechanismKey}
              action={latest.recommended_action}
              trend={latest.trend}
              openResponse={latest.open_response}
            />
          )}
        </div>

        {/* Risk over time */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500 font-semibold">
              Disengagement risk over time
            </div>
            <div className="text-[11px] text-slate-500">0–100 scale</div>
          </div>
          <div className="mt-2 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="risk-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0ea5e9" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#0ea5e9" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#eef2f7" strokeDasharray="3 3" />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    borderRadius: 8,
                    border: "1px solid #e2e8f0",
                    fontSize: 12,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="risk"
                  stroke="#0284c7"
                  strokeWidth={2}
                  fill="url(#risk-grad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Timeline + notes */}
        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-4 lg:col-span-2">
            <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500 font-semibold mb-3">
              Check-in timeline
            </div>
            <ol className="relative border-l border-slate-200 ml-2 space-y-4">
              {[...checkins].reverse().map((c) => (
                <li key={c.id} className="pl-4">
                  <span className="absolute -left-1.5 mt-1.5 h-3 w-3 rounded-full bg-sky-500 ring-4 ring-sky-50" />
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono">
                      {format(new Date(c.created_at), "MMM d, yyyy")}
                    </span>
                    <Badge
                      variant="outline"
                      className={"text-[10px] " + riskColor(c.risk_category)}
                    >
                      {c.risk_category} · {c.risk_score}
                    </Badge>
                  </div>
                  <div className="text-sm text-slate-900 mt-0.5">
                    {MECHANISM_LABEL[c.primary_mechanism as MechanismKey]}
                    {c.secondary_mechanism &&
                      ` · ${MECHANISM_LABEL[c.secondary_mechanism as MechanismKey]}`}
                  </div>
                  <div className="text-xs text-slate-600 mt-0.5">{c.recommended_action}</div>
                  {c.open_response && (
                    <div className="text-xs italic text-slate-600 mt-1">“{c.open_response}”</div>
                  )}
                </li>
              ))}
              {checkins.length === 0 && (
                <li className="pl-4 text-sm text-slate-500">No check-ins yet.</li>
              )}
            </ol>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500 font-semibold mb-2 flex items-center gap-1.5">
              <NotebookPen className="h-3 w-3" /> Clinician notes (demo)
            </div>
            <Textarea
              value={noteText}
              onChange={(e) => setNoteText(e.target.value.slice(0, 1000))}
              rows={3}
              placeholder="Add a non-sensitive demo note…"
            />
            <div className="text-right mt-2">
              <Button
                onClick={addNote}
                disabled={!noteText.trim()}
                size="sm"
                className="bg-slate-950 hover:bg-slate-800 text-white"
              >
                Add note
              </Button>
            </div>
            <ul className="space-y-2 pt-3">
              {notes.map((n) => (
                <li key={n.id} className="rounded-md border border-slate-200 bg-slate-50/60 p-2.5">
                  <div className="text-[10px] text-slate-500 font-mono">
                    {n.author_label} · {format(new Date(n.created_at), "MMM d, yyyy")}
                  </div>
                  <div className="text-xs text-slate-800 mt-1">{n.note_text}</div>
                </li>
              ))}
              {notes.length === 0 && <li className="text-xs text-slate-500">No notes yet.</li>}
            </ul>
          </div>
        </div>

        {/* Non-diagnostic model explanation */}
        {latest && (
          <div className="mt-4 rounded-xl border border-sky-200 bg-gradient-to-br from-sky-50/70 to-white p-4">
            <div className="text-[10px] uppercase tracking-[0.18em] text-sky-800 font-semibold mb-2">
              Non-diagnostic model explanation
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              The care-continuity risk shown for{" "}
              <span className="font-mono">{client.display_id}</span> is computed by a transparent
              rule-based prototype scoring of the 10-item Care Disengagement Friction Scale (CDFS),
              normalized to a 0–100 scale and grouped into low / moderate / high bands. The primary
              and secondary mechanisms are the highest-loading cognitive-emotional or practical
              friction factors from the latest check-in, used only to suggest a{" "}
              <em>mechanism-matched clinician-reviewed follow-up</em>.
            </p>
            <p className="mt-2 text-xs text-slate-600 leading-relaxed">
              This score is not a diagnosis, not a triage decision, and not a measure of clinical
              severity. It is a measurement-based continuity signal intended to support — never
              replace — clinician judgment. All scores and trends shown are derived from synthetic
              prototype data.
            </p>
          </div>
        )}
      </div>
    </PageShell>
  );
}

function ProfileStat({
  label,
  value,
  tone,
  small,
}: {
  label: string;
  value: string | number;
  tone?: "rose" | "amber" | "emerald" | "slate";
  small?: boolean;
}) {
  const t =
    tone === "rose"
      ? "text-rose-700"
      : tone === "amber"
        ? "text-amber-700"
        : tone === "emerald"
          ? "text-emerald-700"
          : "text-slate-900";
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-3">
      <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500">{label}</div>
      <div
        className={"mt-1 font-semibold tabular-nums " + (small ? "text-sm" : "text-xl") + " " + t}
      >
        {value}
      </div>
    </div>
  );
}
