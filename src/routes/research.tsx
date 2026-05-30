import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/SiteLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  FlaskConical,
  Target,
  HelpCircle,
  ListChecks,
  Ruler,
  GitBranch,
  ShieldAlert,
  ArrowRight,
  CheckCircle2,
  CircleDashed,
  Beaker,
} from "lucide-react";

export const Route = createFileRoute("/research")({
  component: ResearchProtocol,
  head: () => ({
    meta: [
      { title: "Research Protocol — ContinuityIQ-DT" },
      {
        name: "description",
        content:
          "Research protocol for ContinuityIQ-DT: aims, hypotheses, measures, study design, planned analyses, and ethics for a clinician-supervised computational clinical-science prototype.",
      },
    ],
  }),
});

function ResearchProtocol() {
  return (
    <PageShell
      eyebrow="Research protocol · v0.4"
      title="Predicting and preventing care-disengagement across the pathway"
      description="A clinician-supervised computational clinical-science prototype. Synthetic data today; nonclinical pilot and IRB-supervised clinical pilot planned."
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 space-y-6">
        {/* AIM */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Target className="h-4 w-4 text-sky-600" /> Project aim
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-700 leading-relaxed space-y-2">
            <p>
              Build and evaluate a clinician-supervised, mechanism-level prototype that estimates{" "}
              <strong>care-continuity risk</strong> and recommends{" "}
              <strong>mechanism-matched, clinician-reviewed</strong> follow-up across the full
              mental-health care pathway: pre-clinical, counseling, active clinical, referral
              transition, and post-clinical follow-up.
            </p>
            <p>
              The platform is a <strong>research prototype</strong>, not a diagnostic, triage, or
              treatment tool.
            </p>
          </CardContent>
        </Card>

        {/* RQ + Hypotheses */}
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <HelpCircle className="h-4 w-4 text-sky-600" /> Core research question
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-700 leading-relaxed">
              Can a brief, theory-driven measure of{" "}
              <strong>cognitive-emotional and practical friction</strong> (the CDFS) predict{" "}
              <strong>next-step completion</strong> and <strong>time-to-disengagement</strong>{" "}
              across pathway stages, and can mechanism-matched, clinician-reviewed follow-up improve
              continuity?
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <FlaskConical className="h-4 w-4 text-sky-600" /> Hypotheses
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-700">
              <ol className="list-decimal pl-5 space-y-1.5">
                <li>
                  Higher CDFS-based risk score will be associated with lower next-step completion
                  across stages.
                </li>
                <li>
                  Mechanism profiles will differ systematically by pathway stage (e.g., clarity/hope
                  in pre-clinical; practical/executive in referral; relapse-warning in
                  post-clinical).
                </li>
                <li>
                  Mechanism-matched, clinician-reviewed follow-up will be associated with higher
                  next-step completion vs. generic follow-up.
                </li>
                <li>
                  Risk trajectories (improving / stable / worsening) will predict
                  time-to-disengagement beyond a single check-in.
                </li>
              </ol>
            </CardContent>
          </Card>
        </div>

        {/* Measures */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Ruler className="h-4 w-4 text-sky-600" /> Measures
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 md:grid-cols-3">
              <Measure
                title="Care Disengagement Friction Scale (CDFS)"
                body="10-item, 0–4 Likert self-report covering clarity, fit/alliance, emotional avoidance, executive function, practical barrier, hope/expectancy, relapse warning. ~60–90s."
              />
              <Measure
                title="Pathway stage"
                body="Pre-clinical, counseling, active clinical, referral transition, post-clinical follow-up. Captured at each check-in."
              />
              <Measure
                title="Next-step completion"
                body="Binary indicator of whether the clinician-reviewed next step was completed within a stage-appropriate window."
              />
            </div>
          </CardContent>
        </Card>

        {/* Outcomes */}
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Primary outcome</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-700">
              Next-step completion (yes / no) at the appropriate stage window.
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Secondary outcomes</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-700">
              <ul className="list-disc pl-5 space-y-1">
                <li>Within-person risk-score change between check-ins</li>
                <li>Mechanism change (primary / secondary friction)</li>
                <li>Follow-up completion (clinician-reviewed action)</li>
                <li>Time-to-disengagement (survival outcome)</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Study design */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <GitBranch className="h-4 w-4 text-sky-600" /> Proposed study design
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="grid gap-3 md:grid-cols-3 text-sm">
              <Phase
                n="1"
                title="Synthetic prototype"
                status="Now"
                body="Mechanism-level rule-based scoring on synthetic cohorts. UX, scoring, and clinician workflow validation."
              />
              <Phase
                n="2"
                title="Nonclinical pilot"
                status="Next"
                body="Recruit nonclinical volunteers (e.g., students considering counseling). Measure CDFS structure, test–retest, mechanism-stage patterns."
              />
              <Phase
                n="3"
                title="IRB-supervised clinical pilot"
                status="Later"
                body="Counseling-center / clinic partnership with informed consent. Evaluate predictive validity, clinician utility, and intervention effects."
              />
            </ol>
          </CardContent>
        </Card>

        {/* Planned analyses */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <ListChecks className="h-4 w-4 text-sky-600" /> Planned analyses
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-2">
            <Analysis
              icon={<Beaker className="h-4 w-4" />}
              title="Logistic regression"
              body="CDFS items + stage → P(next-step completion)."
            />
            <Analysis
              icon={<Beaker className="h-4 w-4" />}
              title="Survival analysis"
              body="Cox / discrete-time models for time-to-disengagement."
            />
            <Analysis
              icon={<Beaker className="h-4 w-4" />}
              title="Bayesian hierarchical model"
              body="Partial pooling across clinics, clinicians, and pathway stages."
            />
            <Analysis
              icon={<Beaker className="h-4 w-4" />}
              title="SHAP explainability"
              body="Per-client feature attributions to support clinician interpretation."
            />
            <Analysis
              icon={<Beaker className="h-4 w-4" />}
              title="Calibration analysis"
              body="Reliability of predicted probabilities (calibration plots, Brier score, ECE)."
            />
            <Analysis
              icon={<Beaker className="h-4 w-4" />}
              title="Fairness / subgroup checks"
              body="Equalized performance audits across demographic and pathway subgroups."
            />
          </CardContent>
        </Card>

        {/* Ethics */}
        <Card className="border-amber-200 bg-amber-50/40">
          <CardHeader>
            <CardTitle className="text-base text-amber-900 flex items-center gap-2">
              <ShieldAlert className="h-4 w-4" /> Ethics statement
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-amber-950 leading-relaxed space-y-2">
            <p>
              ContinuityIQ-DT is a <strong>research prototype only</strong>. It does not diagnose,
              treat, or triage emergencies and is not a replacement for licensed clinical care. All
              data shown in this prototype is synthetic.
            </p>
            <p>
              Any nonclinical or clinical pilot will operate under appropriate IRB / ethics board
              oversight, informed consent, data-protection safeguards, and a clinician-in-the-loop
              requirement. No autonomous clinical actions are taken by the system.
            </p>
          </CardContent>
        </Card>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
          <Link
            to="/model"
            className="text-sm text-sky-700 hover:text-sky-900 inline-flex items-center gap-1"
          >
            See the computational model <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            to="/dashboard"
            className="text-sm text-sky-700 hover:text-sky-900 inline-flex items-center gap-1"
          >
            Open the clinician dashboard <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </PageShell>
  );
}

function Measure({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-md border border-slate-200 bg-slate-50/40 p-3">
      <div className="text-sm font-semibold text-slate-900">{title}</div>
      <p className="mt-1 text-xs text-slate-600 leading-relaxed">{body}</p>
    </div>
  );
}

function Phase({
  n,
  title,
  body,
  status,
}: {
  n: string;
  title: string;
  body: string;
  status: "Now" | "Next" | "Later";
}) {
  const tone =
    status === "Now"
      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
      : status === "Next"
        ? "bg-sky-50 text-sky-700 border-sky-200"
        : "bg-slate-50 text-slate-600 border-slate-200";
  return (
    <li className="rounded-md border border-slate-200 bg-white p-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-slate-900 text-sm font-semibold">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-sky-600 text-white text-xs">
            {n}
          </span>
          {title}
        </div>
        <Badge variant="outline" className={tone}>
          {status === "Now" ? (
            <CheckCircle2 className="h-3 w-3" />
          ) : (
            <CircleDashed className="h-3 w-3" />
          )}
          {status}
        </Badge>
      </div>
      <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{body}</p>
    </li>
  );
}

function Analysis({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <div className="rounded-md border border-slate-200 bg-white p-3">
      <div className="flex items-center gap-2 text-slate-900 text-sm font-semibold">
        <span className="text-sky-700">{icon}</span>
        {title}
      </div>
      <p className="mt-1 text-xs text-slate-600">{body}</p>
    </div>
  );
}
