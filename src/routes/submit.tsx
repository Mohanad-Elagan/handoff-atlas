import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { z } from "zod";
import { categories } from "@/lib/atlas-data";
import { EducationalOnlyBadge } from "@/components/FalsificationCard";
import { LS_KEYS } from "@/lib/local-store";

export const Route = createFileRoute("/submit")({
  head: () => ({
    meta: [
      { title: "Draft a Contribution — Open Mechanism Lab" },
      {
        name: "description",
        content:
          "Draft a mechanism, simulated case, formulation, model, or literature citation locally in your browser, then copy or export it as JSON.",
      },
    ],
  }),
  component: SubmitPage,
});

const types = [
  "New mechanism entry",
  "Edit existing mechanism",
  "Simulated case",
  "Competing formulation",
  "Assessment suggestion",
  "Literature citation",
  "Computational model",
  "Symptom loop diagram",
  "Open challenge response",
  "Feedback note",
];

// Validation schema for local drafts.
const submissionSchema = z.object({
  title: z
    .string()
    .trim()
    .min(6, "Title must be at least 6 characters.")
    .max(140, "Keep the title under 140 characters."),
  category: z.string().min(1, "Select a mechanism category."),
  summary: z
    .string()
    .trim()
    .min(40, "Summary should be at least 40 characters — a short paragraph.")
    .max(1200, "Keep the summary under 1200 characters."),
  educational: z.string().trim().max(800, "Keep under 800 characters.").optional(),
  neuropsych: z.string().trim().max(800, "Keep under 800 characters.").optional(),
  assessment: z.string().trim().max(800, "Keep under 800 characters.").optional(),
  computational: z.string().trim().max(1200, "Keep under 1200 characters.").optional(),
  uncertainty: z
    .string()
    .trim()
    .max(500, "Keep uncertainty notes under 500 characters.")
    .optional(),
  citation: z.string().trim().max(1200, "Keep citation block under 1200 characters.").optional(),
  reviewer: z.string().trim().max(500, "Keep reviewer notes under 500 characters.").optional(),
  confirm: z.literal(true, {
    errorMap: () => ({ message: "You must confirm the educational-only scope." }),
  }),
});

type SubmissionForm = z.infer<typeof submissionSchema>;
type FieldErrors = Partial<Record<keyof SubmissionForm, string>>;

const DRAFT_KEY = LS_KEYS.submitDraft;

function SubmitPage() {
  const [type, setType] = useState(types[0]);
  const [done, setDone] = useState<null | {
    id: string;
    title: string;
    payload: Record<string, unknown>;
  }>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const submissionId = useMemo(() => `OML-2026-${Math.floor(1000 + Math.random() * 9000)}`, [done]);

  // Restore draft from localStorage on mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem(DRAFT_KEY);
      if (!raw || !formRef.current) return;
      const draft = JSON.parse(raw) as Record<string, string>;
      if (draft.type && types.includes(draft.type)) setType(draft.type);
      for (const [k, v] of Object.entries(draft)) {
        const el = formRef.current.elements.namedItem(k) as
          | HTMLInputElement
          | HTMLTextAreaElement
          | HTMLSelectElement
          | null;
        if (el && k !== "confirm" && k !== "type") el.value = String(v ?? "");
      }
      if (draft.__savedAt) setSavedAt(String(draft.__savedAt));
    } catch {
      /* ignore */
    }
  }, []);

  const collectFormValues = () => {
    if (!formRef.current) return {} as Record<string, string>;
    const fd = new FormData(formRef.current);
    const out: Record<string, string> = {};
    for (const [k, v] of fd.entries()) out[k] = String(v);
    return out;
  };

  const saveDraft = () => {
    if (typeof window === "undefined") return;
    const ts = new Date().toISOString();
    const payload = { ...collectFormValues(), type, __savedAt: ts };
    window.localStorage.setItem(DRAFT_KEY, JSON.stringify(payload));
    setSavedAt(ts);
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const raw = {
      title: String(fd.get("title") ?? ""),
      category: String(fd.get("category") ?? ""),
      summary: String(fd.get("summary") ?? ""),
      educational: String(fd.get("educational") ?? ""),
      neuropsych: String(fd.get("neuropsych") ?? ""),
      assessment: String(fd.get("assessment") ?? ""),
      computational: String(fd.get("computational") ?? ""),
      uncertainty: String(fd.get("uncertainty") ?? ""),
      citation: String(fd.get("citation") ?? ""),
      reviewer: String(fd.get("reviewer") ?? ""),
      confirm: fd.get("confirm") === "on",
    };
    const parsed = submissionSchema.safeParse(raw);
    if (!parsed.success) {
      const fe: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const k = issue.path[0] as keyof SubmissionForm;
        if (!fe[k]) fe[k] = issue.message;
      }
      setErrors(fe);
      return;
    }
    setErrors({});
    setDone({
      id: submissionId,
      title: parsed.data.title,
      payload: { type, ...parsed.data, submissionId, createdAt: new Date().toISOString() },
    });
    try {
      window.localStorage.removeItem(DRAFT_KEY);
    } catch {
      /* ignore */
    }
    setSavedAt(null);
  };

  const copyDraft = async (payload: Record<string, unknown>) => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    } catch {
      /* ignore */
    }
  };
  const exportDraft = (payload: Record<string, unknown>) => {
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${String(payload.submissionId ?? "oml-draft")}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.3em] text-muted-foreground">
          <span>§ 09 · Contribution draft</span>
          <span className="border border-amber/50 text-amber px-1.5 py-0.5">
            Local draft only · No server
          </span>
          <EducationalOnlyBadge />
        </div>
        <h1 className="font-serif text-5xl text-ink">Draft a Contribution</h1>
        <p className="text-[16px] text-foreground/80 max-w-2xl">
          This form is a <strong>local drafting tool</strong>. Drafts are saved in this browser only
          — nothing is sent to a server. You can copy or export your draft as JSON to keep, study,
          or share manually if needed.
        </p>
      </header>

      {done ? (
        <div className="border-2 border-teal bg-teal/5 p-8">
          <div className="font-mono text-[11px] uppercase tracking-widest text-teal">
            Local draft created
          </div>
          <h2 className="font-serif text-3xl text-ink mt-3">{done.title}</h2>
          <div className="mt-2 font-mono text-[12px] text-muted-foreground">
            Local draft ID · <span className="text-ink">{done.id}</span>
          </div>
          <p className="mt-4 text-[15px] text-foreground/80 max-w-2xl">
            Your draft is held in this browser only. Copy it to your clipboard or export it as JSON
            to keep a permanent copy. Nothing has been sent to a server.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <button
              onClick={() => copyDraft(done.payload)}
              className="text-[11px] uppercase tracking-widest border hairline px-4 py-2 hover:border-ink"
            >
              Copy Draft
            </button>
            <button
              onClick={() => exportDraft(done.payload)}
              className="text-[11px] uppercase tracking-widest border hairline px-4 py-2 hover:border-ink"
            >
              Export JSON
            </button>
            <button
              onClick={() => setDone(null)}
              className="text-[11px] uppercase tracking-widest bg-ink text-paper px-4 py-2 hover:bg-indigo"
            >
              Start Another Draft
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={onSubmit} ref={formRef} noValidate className="space-y-6">
          {/* Type selector */}
          <div className="border hairline bg-card p-5">
            <div className="text-[11px] font-mono uppercase tracking-wide text-muted-foreground mb-3">
              Contribution type
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {types.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setType(t)}
                  className={`text-left text-[13px] px-3 py-2 border transition-colors ${type === t ? "bg-ink text-paper border-ink" : "hairline hover:border-ink"}`}
                >
                  {t}
                </button>
              ))}
            </div>
            <input type="hidden" name="type" value={type} />
          </div>

          {/* Form */}
          <div className="border hairline bg-card p-6 grid md:grid-cols-2 gap-5">
            <Field label="Title" required error={errors.title}>
              <input
                name="title"
                maxLength={140}
                className="form-input"
                placeholder="e.g. Refined definition of avoidance reinforcement"
              />
            </Field>
            <Field label="Mechanism category" required error={errors.category}>
              <select name="category" defaultValue="" className="form-input">
                <option value="">— select —</option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Summary" required full error={errors.summary}>
              <textarea
                name="summary"
                maxLength={1200}
                rows={3}
                className="form-input"
                placeholder="One paragraph that a 2nd-year student could understand."
              />
            </Field>
            <Field label="Educational relevance" error={errors.educational}>
              <textarea
                name="educational"
                maxLength={800}
                rows={3}
                className="form-input"
                placeholder="Which courses or topics would use this?"
              />
            </Field>
            <Field label="Neuropsychological relevance" error={errors.neuropsych}>
              <textarea
                name="neuropsych"
                maxLength={800}
                rows={3}
                className="form-input"
                placeholder="Networks, assessments, or anatomical considerations."
              />
            </Field>
            <Field label="Assessment relevance" error={errors.assessment}>
              <textarea
                name="assessment"
                maxLength={800}
                rows={3}
                className="form-input"
                placeholder="Which instruments or tasks does this connect to?"
              />
            </Field>
            <Field label="Computational interpretation" error={errors.computational}>
              <textarea
                name="computational"
                maxLength={1200}
                rows={3}
                className="form-input font-mono text-xs"
                placeholder="Sketch the formal model: variables, dynamics, predictions."
              />
            </Field>
            <Field label="Uncertainty notes" error={errors.uncertainty}>
              <textarea
                name="uncertainty"
                maxLength={500}
                rows={3}
                className="form-input"
                placeholder="What's tentative? What contradicts this view?"
              />
            </Field>
            <Field label="Citation, source note, or evidence basis" full error={errors.citation}>
              <textarea
                name="citation"
                maxLength={1200}
                rows={2}
                className="form-input font-mono text-xs"
                placeholder="DOI, BibTeX, source note, or structured citation list."
              />
            </Field>
            <Field label="Notes for instructor or peer feedback" full error={errors.reviewer}>
              <textarea
                name="reviewer"
                maxLength={500}
                rows={2}
                className="form-input"
                placeholder="Open questions, conflicts to declare, or notes for whoever reads this draft."
              />
            </Field>
          </div>

          <div className="border hairline bg-amber/5 p-4 space-y-3">
            <label className="flex items-start gap-2 text-[14px] text-foreground/85 max-w-2xl cursor-pointer">
              <input type="checkbox" name="confirm" className="mt-0.5 accent-ink" />
              <span>
                I confirm this contribution uses only <strong>fictional and synthetic</strong>{" "}
                content and complies with the Open Mechanism Lab scope &amp; ethics policy. I
                understand this is{" "}
                <strong>not diagnosis, not treatment, not clinical decision support</strong>.
              </span>
            </label>
            {errors.confirm && (
              <div className="text-[11px] font-mono text-rust">{errors.confirm}</div>
            )}
            <div className="flex flex-wrap gap-2 justify-between items-center">
              <div className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground">
                {savedAt ? (
                  <>
                    Draft saved locally ·{" "}
                    <span className="text-ink">{new Date(savedAt).toLocaleString()}</span> · saved
                    locally on this browser only
                  </>
                ) : (
                  "Saved locally on this browser only · not sent to a server"
                )}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={saveDraft}
                  className="text-[11px] uppercase tracking-widest border hairline px-3 py-2 hover:border-ink"
                >
                  Save Draft Locally
                </button>
                <button
                  type="submit"
                  className="text-[11px] uppercase tracking-widest bg-ink text-paper px-4 py-2 hover:bg-indigo"
                >
                  Create Local Draft →
                </button>
              </div>
            </div>
          </div>
        </form>
      )}

      <style>{`.form-input{width:100%;background:transparent;border:1px solid oklch(0.88 0.012 85);padding:0.5rem 0.625rem;font-size:0.9375rem;outline:none;transition:border-color .15s}.form-input:focus{border-color:var(--ink)}`}</style>
    </div>
  );
}

function Field({
  label,
  required,
  full,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  full?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={`block space-y-1.5 ${full ? "md:col-span-2" : ""}`}>
      <div className="text-[11px] font-mono uppercase tracking-[0.25em] text-muted-foreground">
        {label}
        {required && <span className="text-rust ml-1">*</span>}
      </div>
      {children}
      {error && <div className="text-[11px] font-mono text-rust">{error}</div>}
    </label>
  );
}
