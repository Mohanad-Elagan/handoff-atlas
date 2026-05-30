import { MECHANISM_LABEL, MECHANISM_ACTION, MechanismKey, riskColor, stageLabel } from "@/lib/cdfs";
import { Activity, AlertTriangle, ArrowRight, ScanSearch, Sparkles } from "lucide-react";

interface Props {
  displayId?: string;
  stage?: string;
  risk?: number | null;
  category?: string | null;
  primary?: MechanismKey | null;
  secondary?: MechanismKey | null;
  action?: string | null;
  trend?: string | null;
  openResponse?: string | null;
}

const RATIONALE: Record<MechanismKey, string> = {
  clarity: "Self-reported low understanding of next step; clarity item rated below threshold.",
  fit_alliance: "Reduced felt-understood + perceived fit. Two-item alliance composite elevated.",
  emotional_avoidance: "Avoidance-of-next-step item elevated together with low emotional capacity.",
  executive_function: "Procrastination/forgetting elevated; planning friction co-elevated.",
  practical_barrier:
    "Practical barrier item (cost/time/transport/insurance/scheduling) rated high.",
  hope_expectancy: "Belief that continuing will help is below threshold.",
  relapse_warning:
    "Self-reported warning signs since last contact (sleep / isolation / rumination).",
};

/**
 * Intelligence-briefing-style mechanism panel.
 * Looks like an internal ops brief, not a generic info card.
 */
export function MechanismBriefing({
  displayId,
  stage,
  risk,
  category,
  primary,
  secondary,
  action,
  trend,
  openResponse,
}: Props) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-[0_1px_0_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.12)]">
      {/* Header strip — looks like a brief */}
      <div className="flex items-center gap-3 px-4 py-2.5 bg-slate-950 text-slate-100">
        <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-sky-500/20 text-sky-300">
          <ScanSearch className="h-3.5 w-3.5" />
        </span>
        <div className="text-[10px] uppercase tracking-[0.18em] text-slate-400">
          Mechanism intelligence brief
        </div>
        <div className="ml-auto text-[10px] text-slate-400 font-mono">
          {displayId ?? "—"} · {stage ? stageLabel(stage) : "—"}
        </div>
      </div>

      {/* Body */}
      <div className="p-4 space-y-4">
        {/* risk header */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-[10px] uppercase tracking-widest text-slate-500">
              Disengagement risk
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-3xl font-semibold text-slate-900 tabular-nums">
                {risk ?? "—"}
              </span>
              <span className="text-xs text-slate-500">/ 100</span>
              {category && (
                <span
                  className={
                    "ml-1 inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider " +
                    riskColor(category)
                  }
                >
                  {category}
                </span>
              )}
              {trend && <span className="text-[10px] text-slate-500">· trend {trend}</span>}
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] uppercase tracking-widest text-slate-500">Confidence</div>
            <div className="mt-1 inline-flex items-center gap-1 text-xs text-slate-700">
              <Activity className="h-3.5 w-3.5 text-sky-600" />
              Rule-based · v0.1
            </div>
          </div>
        </div>

        {/* mechanism breakdown */}
        <div className="grid gap-3 sm:grid-cols-2">
          <MechBlock kind="primary" mech={primary} />
          <MechBlock kind="secondary" mech={secondary} />
        </div>

        {/* why flagged */}
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5">
          <div className="text-[10px] uppercase tracking-widest text-slate-500 flex items-center gap-1.5">
            <AlertTriangle className="h-3 w-3" /> Why the model flagged this
          </div>
          <p className="mt-1 text-xs text-slate-700 leading-relaxed">
            {primary ? RATIONALE[primary] : "Insufficient data."}
          </p>
        </div>

        {/* recommended action */}
        <div className="rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-2.5">
          <div className="text-[10px] uppercase tracking-widest text-sky-800 flex items-center gap-1.5">
            <Sparkles className="h-3 w-3" /> Clinician-reviewed next move
          </div>
          <p className="mt-1 text-xs text-slate-800 leading-relaxed">
            {action ?? (primary ? MECHANISM_ACTION[primary] : "—")}
          </p>
          <p className="mt-2 text-[10px] text-slate-500">
            Suggestion only. Final routing requires licensed clinician judgment.
          </p>
        </div>

        {openResponse && (
          <div className="rounded-lg border-l-2 border-slate-300 bg-white px-3 py-2 italic text-xs text-slate-700">
            “{openResponse}”
            <div className="mt-1 not-italic text-[10px] uppercase tracking-widest text-slate-400">
              latest barrier response
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function MechBlock({ kind, mech }: { kind: "primary" | "secondary"; mech?: MechanismKey | null }) {
  const isPrimary = kind === "primary";
  return (
    <div
      className={
        "rounded-lg border px-3 py-2.5 " +
        (isPrimary ? "border-slate-900/10 bg-slate-900 text-white" : "border-slate-200 bg-white")
      }
    >
      <div
        className={
          "text-[10px] uppercase tracking-widest " + (isPrimary ? "text-sky-300" : "text-slate-500")
        }
      >
        {isPrimary ? "Primary mechanism" : "Secondary mechanism"}
      </div>
      <div
        className={
          "mt-1 text-sm font-semibold flex items-center gap-1.5 " +
          (isPrimary ? "text-white" : "text-slate-900")
        }
      >
        {mech ? MECHANISM_LABEL[mech] : "—"}
        {isPrimary && <ArrowRight className="h-3.5 w-3.5 opacity-60" />}
      </div>
    </div>
  );
}
