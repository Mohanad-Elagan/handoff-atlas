import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageShell } from "@/components/SiteLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { STAGES, MECHANISM_LABEL, stageLabel } from "@/lib/cdfs";
import { toast } from "sonner";
import {
  Download,
  Users,
  Workflow,
  Brain,
  ShieldAlert,
  Rocket,
  CheckCircle2,
  Copy,
} from "lucide-react";
export const Route = createFileRoute("/admin")({
  component: Admin,
});

function Admin() {
  const [clients, setClients] = useState<Tables<"clients">[]>([]);
  const [checkins, setCheckins] = useState<Tables<"checkins">[]>([]);

  useEffect(() => {
    (async () => {
      const [c, ck] = await Promise.all([
        supabase.from("clients").select("*").order("display_id"),
        supabase.from("checkins").select("*").not("client_id", "is", null),
      ]);
      setClients(c.data ?? []);
      setCheckins(ck.data ?? []);
    })();
  }, []);

  function buildExportPayload() {
    return {
      exported_at: new Date().toISOString(),
      synthetic_only: true,
      clients,
      checkins,
    };
  }

  function exportJSON() {
    const blob = new Blob([JSON.stringify(buildExportPayload(), null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "handoff_atlas_synthetic_export.json";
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
      "client_display_id",
      "stage",
      "risk_score",
      "risk_category",
      "primary_mechanism",
      "secondary_mechanism",
      "recommended_action",
      "created_at",
    ];
    const idToDisplay = new Map(clients.map((c) => [c.id, c.display_id]));
    const rows = checkins.map((c) => [
      c.id,
      idToDisplay.get(c.client_id ?? "") ?? "",
      c.stage,
      c.risk_score,
      c.risk_category,
      c.primary_mechanism,
      c.secondary_mechanism ?? "",
      `"${(c.recommended_action ?? "").replace(/"/g, '""')}"`,
      c.created_at,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "handoff_atlas_synthetic_export.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <PageShell>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        <p className="text-xs uppercase tracking-widest text-sky-700 font-medium">
          Admin · research settings
        </p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
          Admin & ethics settings
        </h1>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Users className="h-4 w-4" /> Manage demo users
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600 mb-3">
                {clients.length} synthetic clients seeded. All identifiers are non-personal display
                IDs.
              </p>
              <div className="max-h-64 overflow-auto rounded-md border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="text-left py-2 px-3">Display ID</th>
                      <th className="text-left py-2 px-3">Stage</th>
                      <th className="text-left py-2 px-3">Clinician</th>
                    </tr>
                  </thead>
                  <tbody>
                    {clients.map((c) => (
                      <tr key={c.id} className="border-t border-slate-100">
                        <td className="py-2 px-3 font-medium text-slate-900">{c.display_id}</td>
                        <td className="py-2 px-3 text-slate-700">{stageLabel(c.stage)}</td>
                        <td className="py-2 px-3 text-slate-600">{c.assigned_clinician ?? "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Workflow className="h-4 w-4" /> Pathway stages
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {STAGES.map((s) => (
                <div
                  key={s.key}
                  className="flex items-center justify-between rounded-md border border-slate-200 px-3 py-2"
                >
                  <span className="text-sm text-slate-800">{s.label}</span>
                  <Badge variant="outline">{s.short}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Brain className="h-4 w-4" /> Mechanism labels
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {Object.entries(MECHANISM_LABEL).map(([k, v]) => (
                <div key={k} className="rounded-md border border-slate-200 px-3 py-2 text-sm">
                  <div className="text-slate-900 font-medium">{v}</div>
                  <div className="text-xs text-slate-500">{k}</div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Download className="h-4 w-4" /> Export synthetic research data
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-slate-600">
                Download or copy all synthetic check-ins with risk scores and mechanisms. Synthetic
                data only.
              </p>
              <div className="flex flex-wrap gap-2">
                <Button onClick={exportCSV} className="bg-sky-600 hover:bg-sky-700">
                  <Download className="h-4 w-4" /> Download CSV
                </Button>
                <Button onClick={exportJSON} variant="outline" className="border-slate-300">
                  <Download className="h-4 w-4" /> Export JSON
                </Button>
                <Button onClick={copyJSON} variant="outline" className="border-slate-300">
                  <Copy className="h-4 w-4" /> Copy JSON
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2 border-amber-200 bg-amber-50">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2 text-amber-900">
                <ShieldAlert className="h-4 w-4" /> Ethics & disclaimer settings
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-amber-900/90 space-y-2">
              <p>
                Footer disclaimer is enabled on every page: "Prototype for research and educational
                use only. Not a diagnostic tool, not emergency support, and not a replacement for
                licensed clinical care."
              </p>
              <p>
                Check-in screen shows a crisis pointer: "If you are in immediate danger or crisis,
                contact emergency services or a local crisis hotline."
              </p>
              <p>
                Data policy: synthetic only. No real PHI. In preview mode, demo edits stay in your
                browser session and are not saved to a server.
              </p>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2 border-slate-200 bg-gradient-to-br from-white to-slate-50">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2 text-slate-900">
                <Rocket className="h-4 w-4 text-sky-700" aria-hidden /> Publication readiness
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div>
                <div className="text-[10px] uppercase tracking-wide text-slate-500 font-semibold mb-2">
                  Current status
                </div>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {[
                    "Synthetic data only — no real PHI",
                    "Prototype scoring only (rule-based CDFS)",
                    "Supabase-ready schema with RLS scaffolding",
                    "CSV and JSON export for research review",
                    "Clinician-supervised, non-diagnostic framing",
                    "Crisis pointer surfaced on client-facing pages",
                  ].map((s) => (
                    <li
                      key={s}
                      className="flex items-start gap-2 rounded-md border border-emerald-200 bg-emerald-50/60 px-3 py-2 text-sm text-emerald-900"
                    >
                      <CheckCircle2
                        className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5"
                        aria-hidden
                      />
                      <span className="leading-snug">{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <div className="text-[10px] uppercase tracking-wide text-slate-500 font-semibold mb-2">
                    Engineering roadmap (beyond this demo)
                  </div>
                  <ul className="space-y-1.5 text-sm text-slate-700">
                    {[
                      "Real authentication hardening (SSO + audit log)",
                      "IRB-supervised pilot deployment",
                      "ML model training & validation pipeline",
                      "Privacy / HIPAA / GDPR compliance review",
                    ].map((s) => (
                      <li key={s} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 inline-block h-1 w-1 rounded-full bg-slate-400 shrink-0"
                          aria-hidden
                        />
                        <span className="leading-snug">{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wide text-slate-500 font-semibold mb-2">
                    Methods roadmap (beyond this demo)
                  </div>
                  <ul className="space-y-1.5 text-sm text-slate-700">
                    {[
                      "Longitudinal mixed-effects modeling of friction",
                      "Survival / time-to-disengagement analysis",
                      "Calibration & Brier score evaluation",
                      "Missing-data handling (MI, IPW)",
                      "Subgroup & fairness validation across demographics",
                    ].map((s) => (
                      <li key={s} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 inline-block h-1 w-1 rounded-full bg-slate-400 shrink-0"
                          aria-hidden
                        />
                        <span className="leading-snug">{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageShell>
  );
}
