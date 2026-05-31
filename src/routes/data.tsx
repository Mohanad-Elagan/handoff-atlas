import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/SiteLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Database,
  Globe,
  Building2,
  MessageSquareHeart,
  ShieldCheck,
  CheckCircle2,
  CircleDashed,
  Layers,
} from "lucide-react";
import { MECHANISM_LABEL, MechanismKey } from "@/lib/cdfs";

export const Route = createFileRoute("/data")({
  component: DataLayerPage,
  head: () => ({
    meta: [
      { title: "Real-World Data Layer — Handoff Atlas" },
      {
        name: "description",
        content:
          "How Handoff Atlas thinks about data: a synthetic demo cohort today, with a roadmap toward public access data, de-identified clinic operations data, and patient-reported friction.",
      },
    ],
  }),
});

type LayerStatus = "active" | "future";

const LAYERS: {
  id: string;
  icon: React.ReactNode;
  title: string;
  status: LayerStatus;
  summary: string;
  points: string[];
}[] = [
  {
    id: "synthetic",
    icon: <Database className="h-4 w-4" />,
    title: "Layer 1 — Synthetic demo cohort",
    status: "active",
    summary: "The current, safe prototype data powering every page in this public demo.",
    points: [
      "Deterministic, in-memory synthetic clients, check-ins, follow-ups, and notes.",
      "Generated locally with a seeded PRNG — no network calls, no real people.",
      "Lets the full product be explored publicly without any credentials or PHI.",
    ],
  },
  {
    id: "public",
    icon: <Globe className="h-4 w-4" />,
    title: "Layer 2 — Public access data",
    status: "future",
    summary:
      "Future integration with public mental-health facility and service-availability datasets.",
    points: [
      "Open facility directories, service availability, and wait-time signals.",
      "Used to contextualize where referral handoffs are structurally hardest.",
      "Aggregate and public by design — no individual-level records.",
    ],
  },
  {
    id: "clinic",
    icon: <Building2 className="h-4 w-4" />,
    title: "Layer 3 — Clinic operations data",
    status: "future",
    summary:
      "Future de-identified operational outcomes from partner clinics under proper governance.",
    points: [
      "De-identified no-show, referral-completion, and next-step-completion outcomes.",
      "Enables real model training, calibration, and survival analysis.",
      "Only under IRB/supervision, data-use agreements, and privacy review.",
    ],
  },
  {
    id: "friction",
    icon: <MessageSquareHeart className="h-4 w-4" />,
    title: "Layer 4 — Patient-reported friction data",
    status: "future",
    summary: "CDFS check-ins capturing the cognitive-emotional friction behind a stalled handoff.",
    points: [
      "Brief self-report measuring clarity, avoidance, executive friction, and practical barriers.",
      "Also captures fit, hope/expectancy, and relapse-warning friction.",
      "Consented, authenticated, and protected by row-level security in any real deployment.",
    ],
  },
];

const FRICTION_DIMENSIONS: { key: MechanismKey; note: string }[] = [
  { key: "clarity", note: "Does the person understand the next step?" },
  { key: "emotional_avoidance", note: "Is the next step being avoided?" },
  { key: "executive_function", note: "Is planning / organizing the barrier?" },
  { key: "practical_barrier", note: "Cost, transport, scheduling, insurance?" },
  { key: "fit_alliance", note: "Does the support feel like a fit?" },
  { key: "hope_expectancy", note: "Does continuing feel worth it?" },
  { key: "relapse_warning", note: "Are early warning signs re-emerging?" },
];

function DataLayerPage() {
  return (
    <PageShell
      eyebrow="Real-World Data Layer"
      title="A staged data strategy — synthetic today, governed real-world data tomorrow"
      description="Handoff Atlas is designed to grow from a safe synthetic prototype into a responsibly governed, multi-source intelligence layer. Nothing here uses real patient data today."
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 space-y-6">
        {/* Status banner */}
        <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 px-4 py-3 text-sm text-emerald-950 flex items-start gap-2">
          <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5 text-emerald-700" />
          <div className="space-y-1">
            <p>
              <strong>No real patient data is currently used.</strong> This public demo runs on
              synthetic data only.
            </p>
            <p>
              Real clinical deployment would require IRB / supervision, privacy review,
              authentication hardening, and an RLS / compliance review before any identifiable data
              is touched.
            </p>
          </div>
        </div>

        {/* Four layers */}
        <div className="grid gap-4 md:grid-cols-2">
          {LAYERS.map((l) => (
            <Card key={l.id} className={l.status === "active" ? "border-sky-200" : undefined}>
              <CardHeader className="flex flex-row items-start justify-between space-y-0">
                <CardTitle className="text-base flex items-center gap-2">
                  <span className="text-sky-700">{l.icon}</span> {l.title}
                </CardTitle>
                <StatusBadge status={l.status} />
              </CardHeader>
              <CardContent className="space-y-2.5">
                <p className="text-sm text-slate-700 leading-relaxed">{l.summary}</p>
                <ul className="space-y-1.5">
                  {l.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-xs text-slate-600">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-sky-500" />
                      <span className="leading-relaxed">{p}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Friction dimensions detail */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Layers className="h-4 w-4 text-sky-600" /> What the patient-reported friction layer
              measures
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {FRICTION_DIMENSIONS.map((d) => (
                <div
                  key={d.key}
                  className="rounded-md border border-slate-200 bg-slate-50/50 px-3 py-2.5"
                >
                  <div className="text-sm font-medium text-slate-900">{MECHANISM_LABEL[d.key]}</div>
                  <p className="text-[11px] text-slate-600 mt-0.5">{d.note}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[11px] text-slate-500 leading-relaxed">
              These dimensions come from the Care-continuity Disengagement Friction Scale (CDFS), a
              brief self-report measure. In this demo they are populated entirely by synthetic
              responses.
            </p>
          </CardContent>
        </Card>

        {/* Governance note */}
        <Card className="border-amber-200 bg-amber-50/40">
          <CardHeader>
            <CardTitle className="text-base text-amber-900 flex items-center gap-2">
              <ShieldCheck className="h-4 w-4" /> Data ethics &amp; governance
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-amber-950/90 leading-relaxed space-y-2">
            <p>
              Handoff Atlas is a research and educational prototype. It does not diagnose, treat,
              triage emergencies, or replace licensed clinicians. All data shown is synthetic.
            </p>
            <p>
              Any move from synthetic data to real-world data would be gated behind IRB / clinical
              supervision, a privacy and security review, authentication and access hardening, and
              row-level-security and compliance review appropriate to the jurisdiction.
            </p>
          </CardContent>
        </Card>
      </div>
    </PageShell>
  );
}

function StatusBadge({ status }: { status: LayerStatus }) {
  if (status === "active") {
    return (
      <Badge
        variant="outline"
        className="text-[10px] bg-emerald-50 text-emerald-700 border-emerald-200 shrink-0"
      >
        <CheckCircle2 className="h-3 w-3" /> Active in demo
      </Badge>
    );
  }
  return (
    <Badge
      variant="outline"
      className="text-[10px] bg-slate-50 text-slate-600 border-slate-200 shrink-0"
    >
      <CircleDashed className="h-3 w-3" /> Future
    </Badge>
  );
}
