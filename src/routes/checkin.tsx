import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageShell } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { CDFS_ITEMS, LIKERT, STAGES, StageKey, scoreCDFS } from "@/lib/cdfs";
import { PathwayMap } from "@/components/PathwayMap";
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldAlert, Sparkles } from "lucide-react";

export const Route = createFileRoute("/checkin")({
  component: CheckinPage,
});

const TOTAL_STEPS = 1 /*stage*/ + CDFS_ITEMS.length + 1; /*open response*/

function CheckinPage() {
  const [stage, setStage] = useState<StageKey | "">("");
  const [items, setItems] = useState<(number | null)[]>(Array(10).fill(null));
  const [openResponse, setOpenResponse] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [step, setStep] = useState(0); // 0 = stage, 1..10 = items, 11 = open response

  const canSubmit = stage && items.every((v) => v !== null);

  const stagePathwayData = useMemo(
    () =>
      stage
        ? STAGES.map((s) => ({
            key: s.key,
            highlight: s.key === stage,
          }))
        : [],
    [stage],
  );

  async function handleSubmit() {
    if (!canSubmit || !stage) return;
    setSubmitting(true);
    try {
      const it = items as number[];
      const s = scoreCDFS(it);
      const { error } = await supabase.from("checkins").insert({
        client_id: null,
        stage,
        item1: it[0],
        item2: it[1],
        item3: it[2],
        item4: it[3],
        item5: it[4],
        item6: it[5],
        item7: it[6],
        item8: it[7],
        item9: it[8],
        item10: it[9],
        open_response: openResponse || null,
        risk_score: s.risk,
        risk_category: s.category,
        primary_mechanism: s.primary,
        secondary_mechanism: s.secondary,
        recommended_action: s.action,
      });
      if (error) throw error;
      setDone(true);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not submit response.");
    } finally {
      setSubmitting(false);
    }
  }

  function next() {
    setStep((s) => Math.min(TOTAL_STEPS - 1, s + 1));
  }
  function prev() {
    setStep((s) => Math.max(0, s - 1));
  }

  const progress = Math.round(((step + (stage && step === 0 ? 1 : 0)) / TOTAL_STEPS) * 100);
  const canAdvance = step === 0 ? !!stage : step <= 10 ? items[step - 1] !== null : true;

  if (done) {
    return (
      <PageShell>
        <div className="mx-auto max-w-2xl px-4 py-16">
          <div className="rounded-2xl border border-emerald-200 bg-white p-8 text-center">
            <div className="mx-auto h-12 w-12 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center">
              <CheckCircle2 className="h-6 w-6 text-emerald-600" />
            </div>
            <h2 className="mt-4 text-xl font-semibold text-slate-900">
              Thank you — your demo check-in was saved
            </h2>
            <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
              In this research preview, responses stay in your browser session&apos;s synthetic
              store only — not sent to a real care team. This tool does not provide diagnosis or
              emergency support.
            </p>
            <p className="mt-3 text-xs text-amber-800">
              If you are in immediate danger or crisis, contact emergency services or a local crisis
              hotline.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 justify-center">
              <Button asChild variant="outline" className="border-slate-300">
                <Link to="/">Back to home</Link>
              </Button>
              <Button
                onClick={() => {
                  setDone(false);
                  setItems(Array(10).fill(null));
                  setOpenResponse("");
                  setStage("");
                  setStep(0);
                }}
                className="bg-slate-950 hover:bg-slate-800 text-white"
              >
                Submit another <Sparkles className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <div className="mx-auto max-w-3xl px-4 py-8 sm:py-10">
        {/* header strip */}
        <div className="mb-6">
          <p className="text-[10px] uppercase tracking-wide text-sky-700 font-semibold">
            Care Disengagement Friction Scale · synthetic demo · 60–90s
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-950">
            How are things going with your next step in care?
          </h1>
          <p className="mt-2 text-sm text-slate-600 max-w-xl leading-relaxed">
            Take your time. There are no right answers. In this research preview, responses
            illustrate how friction signals map to pathway stage — not a live clinical workflow.
          </p>
        </div>

        {/* progress */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 mb-4">
          <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono uppercase tracking-wider">
            <span>
              Step {step + 1} of {TOTAL_STEPS}
            </span>
            <span>{progress}% complete</span>
          </div>
          <div className="mt-2 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          {stage && (
            <div className="mt-3">
              <PathwayMap data={stagePathwayData} compact />
            </div>
          )}
        </div>

        {/* crisis disclaimer */}
        <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3 mb-4 flex gap-2 items-start">
          <ShieldAlert className="h-4 w-4 mt-0.5 shrink-0 text-amber-700" />
          <p className="text-xs text-amber-900 leading-relaxed">
            If you are in immediate danger or crisis, contact emergency services or a local crisis
            hotline. This tool is not emergency support.
          </p>
        </div>

        {/* card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 min-h-[320px]">
          {step === 0 && (
            <div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500">
                Step 1 · Where are you in care?
              </div>
              <h2 className="mt-1 text-lg font-semibold text-slate-900">
                Which stage best describes where you are right now?
              </h2>
              <div className="mt-5 grid gap-2">
                {STAGES.map((s) => {
                  const selected = stage === s.key;
                  return (
                    <button
                      key={s.key}
                      type="button"
                      onClick={() => setStage(s.key)}
                      className={
                        "text-left rounded-xl border px-4 py-3 transition flex items-center gap-3 " +
                        (selected
                          ? "border-sky-600 bg-sky-50/70 ring-1 ring-sky-200"
                          : "border-slate-200 bg-white hover:border-slate-400")
                      }
                    >
                      <span
                        className={
                          "inline-flex h-7 w-7 rounded-full items-center justify-center text-[10px] font-semibold font-mono " +
                          (selected ? "bg-sky-600 text-white" : "bg-slate-100 text-slate-700")
                        }
                      >
                        {STAGES.indexOf(s) + 1}
                      </span>
                      <span className="text-sm text-slate-800">{s.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step >= 1 && step <= 10 && (
            <div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500">
                Question {step} of {CDFS_ITEMS.length}
              </div>
              <h2 className="mt-1 text-lg sm:text-xl font-semibold text-slate-900 leading-snug">
                {CDFS_ITEMS[step - 1]}
              </h2>
              <div className="mt-6 grid grid-cols-5 gap-2">
                {LIKERT.map((opt) => {
                  const selected = items[step - 1] === opt.v;
                  return (
                    <button
                      type="button"
                      key={opt.v}
                      onClick={() => {
                        const next = [...items];
                        next[step - 1] = opt.v;
                        setItems(next);
                      }}
                      className={
                        "rounded-xl border px-2 py-3 text-xs transition flex flex-col items-center gap-1 " +
                        (selected
                          ? "border-slate-950 bg-slate-950 text-white"
                          : "border-slate-200 bg-white text-slate-700 hover:border-slate-400")
                      }
                    >
                      <span className="text-base font-semibold tabular-nums">{opt.v}</span>
                      <span className="leading-tight text-center">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-4 text-[11px] text-slate-500">
                You can change any answer before submitting.
              </p>
            </div>
          )}

          {step === TOTAL_STEPS - 1 && (
            <div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500">
                Final · Optional
              </div>
              <h2 className="mt-1 text-lg font-semibold text-slate-900">
                What is the biggest thing that could stop you from continuing?
              </h2>
              <Textarea
                className="mt-4"
                value={openResponse}
                onChange={(e) => setOpenResponse(e.target.value.slice(0, 1000))}
                placeholder="Optional — share anything that feels in the way."
                rows={5}
                maxLength={1000}
              />
              <p className="mt-2 text-[11px] text-slate-500">
                Demo only — no personal health information is collected.
              </p>
            </div>
          )}
        </div>

        {/* nav */}
        <div className="mt-4 flex items-center justify-between">
          <Button variant="ghost" onClick={prev} disabled={step === 0} className="text-slate-700">
            <ArrowLeft className="h-4 w-4" /> Back
          </Button>
          {step < TOTAL_STEPS - 1 ? (
            <Button
              onClick={next}
              disabled={!canAdvance}
              className="bg-slate-950 hover:bg-slate-800 text-white"
            >
              Continue <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={!canSubmit || submitting}
              className="bg-sky-600 hover:bg-sky-700 text-white"
            >
              {submitting ? "Submitting…" : "Submit check-in"}
            </Button>
          )}
        </div>
      </div>
    </PageShell>
  );
}
