import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { RiskFingerprint } from "@/components/RiskFingerprint";
import { MECHANISM_LABEL, MechanismKey, riskColor, stageLabel } from "@/lib/cdfs";
import { Link } from "@tanstack/react-router";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, AlertTriangle } from "lucide-react";
import { format } from "date-fns";

export interface CaseInspectorClient {
  id: string;
  display_id: string;
  stage: string;
  risk: number | null;
  category: string | null;
  primary: string | null;
  secondary: string | null;
  action: string | null;
  trend: string | null;
  last_checkin: string | null;
  open_response: string | null;
  mechanisms: Partial<Record<MechanismKey, number>>;
}

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  client: CaseInspectorClient | null;
}

const MECH_BLURB: Record<MechanismKey, string> = {
  clarity: "Doesn't know what the next step actually is.",
  fit_alliance: "Doesn't feel matched with the provider or approach.",
  emotional_avoidance: "Avoiding the feelings the next step will surface.",
  executive_function: "Planning and follow-through capacity is overloaded.",
  practical_barrier: "Cost, scheduling, transport, or insurance is blocking.",
  hope_expectancy: "Doesn't believe continuing will help.",
  relapse_warning: "Self-reported warning signs are re-emerging.",
};

export function CaseInspector({ open, onOpenChange, client }: Props) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        aria-label="Case inspector"
        className="w-full sm:max-w-[440px] overflow-y-auto bg-[var(--surface-paper)] border-l border-[var(--line-hairline)]"
      >
        <SheetHeader className="space-y-1.5 pb-2 border-b border-[var(--line-hairline)]">
          <div className="text-[10px] uppercase tracking-[0.18em] text-[var(--ink-slate)] font-semibold">
            Case Inspector
          </div>
          <SheetTitle className="text-base font-semibold text-[var(--ink-navy)] font-mono">
            {client?.display_id ?? "—"}
          </SheetTitle>
          <SheetDescription className="sr-only">
            Synthetic care-continuity friction summary for the selected case, including risk band,
            mechanism pattern, and a clinician-reviewed suggested next step. Not a diagnosis.
          </SheetDescription>
        </SheetHeader>

        {!client ? (
          <div className="p-6 text-sm text-slate-500">
            Select a pathway node or a client to inspect.
          </div>
        ) : (
          <div className="space-y-4 py-3">
            {/* header strip */}
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant="outline"
                className="border-[var(--line-hairline)] text-[10px] uppercase tracking-wider"
              >
                {stageLabel(client.stage)}
              </Badge>
              {client.category && (
                <Badge
                  variant="outline"
                  className={"text-[10px] uppercase tracking-wider " + riskColor(client.category)}
                >
                  {client.category} · risk {client.risk ?? "—"}
                </Badge>
              )}
              {client.trend && (
                <span className="text-[10px] uppercase tracking-[0.16em] text-[var(--ink-slate)] font-mono">
                  trend · {client.trend}
                </span>
              )}
            </div>

            {/* fingerprint */}
            <div className="rounded-xl border border-[var(--line-hairline)] bg-white p-3">
              <RiskFingerprint
                mechanisms={client.mechanisms}
                primary={(client.primary as MechanismKey) ?? null}
                secondary={(client.secondary as MechanismKey) ?? null}
                compact
                showLegend={false}
              />
              <p className="mt-2 text-[11px] text-[var(--ink-slate)] leading-snug text-center">
                This is not a diagnosis. It is a friction pattern explaining why the next step may
                fail.
              </p>
            </div>

            {/* mechanism */}
            <div className="rounded-xl border border-[var(--line-hairline)] bg-white p-3 space-y-2">
              <div className="text-[10px] uppercase tracking-[0.18em] text-[var(--ink-slate)] font-semibold">
                Why care continuity may break
              </div>
              {client.primary && <MechRow label="Primary" mech={client.primary as MechanismKey} />}
              {client.secondary && (
                <MechRow label="Secondary" mech={client.secondary as MechanismKey} />
              )}
            </div>

            {/* next move */}
            {client.action && (
              <div className="rounded-xl border-l-2 border-[var(--accent-electric)] bg-[oklch(0.97_0.02_245)] p-3">
                <div className="text-[10px] uppercase tracking-[0.18em] text-[var(--ink-slate)] font-semibold mb-1">
                  Clinician-reviewed next move
                </div>
                <div className="text-sm text-[var(--ink-navy)] leading-snug">{client.action}</div>
              </div>
            )}

            {/* recent check-in */}
            <div className="rounded-xl border border-[var(--line-hairline)] bg-white p-3">
              <div className="text-[10px] uppercase tracking-[0.18em] text-[var(--ink-slate)] font-semibold mb-1">
                Recent check-in
              </div>
              <div className="text-xs text-slate-700 font-mono">
                {client.last_checkin
                  ? format(new Date(client.last_checkin), "MMM d, yyyy · HH:mm")
                  : "no check-in yet"}
              </div>
              {client.open_response && (
                <div className="mt-2 text-[12px] italic text-[var(--ink-slate)] border-l-2 border-[var(--line-hairline)] pl-2">
                  "{client.open_response}"
                </div>
              )}
            </div>

            <Link
              to="/clients/$id"
              params={{ id: client.id }}
              className="block w-full text-center text-xs text-white bg-[var(--ink-navy)] hover:opacity-90 rounded-md py-2 inline-flex items-center justify-center gap-1.5"
            >
              Open full case record <ArrowRight className="h-3 w-3" />
            </Link>

            {/* safety */}
            <div className="rounded-md border border-amber-200 bg-amber-50/60 p-2.5 text-[11px] text-amber-900 flex gap-2">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
              <div>
                Prototype for research and educational use only. If you are in immediate danger or
                crisis, contact emergency services or a local crisis hotline.
              </div>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

function MechRow({ label, mech }: { label: string; mech: MechanismKey }) {
  return (
    <div className="flex items-start gap-2">
      <span className="text-[10px] uppercase tracking-wider text-[var(--ink-slate)] font-mono w-16 shrink-0 pt-0.5">
        {label}
      </span>
      <div className="min-w-0">
        <div className="text-[13px] font-medium text-[var(--ink-navy)]">
          {MECHANISM_LABEL[mech]}
        </div>
        <div className="text-[12px] text-slate-600 leading-snug">{MECH_BLURB[mech]}</div>
      </div>
    </div>
  );
}
