# ContinuityIQ-DT

**Clinical Pathway Command Center for predicting and preventing mental-health care disengagement.**

ContinuityIQ-DT is a research/portfolio prototype that models care-continuity risk along a clinical pathway and surfaces mechanism-matched, clinician-reviewed follow-up suggestions. It is built as a serious computational clinical-science demo — not a product for clinical use.

> ⚠️ **Prototype for research and educational use only. Not a diagnostic tool, not emergency support, and not a replacement for licensed clinical care. All data shown is synthetic.**
>
> If you are in immediate danger or crisis, contact emergency services or a local crisis hotline.

---

## What it does

ContinuityIQ-DT reframes disengagement as a *pathway failure*, not a single drop-off event. It scores **cognitive-emotional friction** at each stage of the care pathway using the prototype **CDFS** (Care-continuity Disengagement Friction Scale) and estimates **next-step completion** likelihood plus an indicative **time-to-disengagement** signal. Outputs are framed as decision support for a clinician, never as an autonomous decision.

## Main routes

| Route | Page | Purpose |
|---|---|---|
| `/` | Overview | Landing + framing of the pathway-failure model |
| `/dashboard` | Clinician Dashboard | Cohort triage, risk fingerprints, mechanism briefings |
| `/clients/$id` | Client detail | Pathway map, risk fingerprint, mechanism-matched follow-up |
| `/checkin` | Client check-in | CDFS self-report with crisis pointer |
| `/analytics` | Research Analytics | Cohort-level patterns over the synthetic research cohort |
| `/model` | Computational Model | Documentation of the scoring model and assumptions |
| `/research` | Research Protocol | Study framing, constructs, validation plan |
| `/admin` | Admin / Handoff Readiness | Seed data, CSV export, ethics settings, handoff checklist |

## Tech stack

- **TanStack Start** (React 19, TanStack Router) on Vite 7
- **Tailwind CSS v4** via `src/styles.css` with semantic OKLCH tokens
- **shadcn/ui** primitives
- **Supabase** (via Lovable Cloud) — Postgres + Auth + RLS scaffolding
- **TypeScript strict mode**

## Synthetic data only

All clients, check-ins, scores, and mechanisms are synthetic. No real PHI is present in the repo or the connected database. Display IDs are non-personal.

## Risk scoring overview

- **Instrument:** 10-item CDFS (5-point Likert) covering cognitive-emotional friction along the pathway
- **Stage tagging:** Each check-in is tagged with a pathway stage (referral → intake → first session → continuation → maintenance)
- **Risk score:** Rule-based aggregation of CDFS items into a continuous risk score and a categorical band
- **Mechanism inference:** Primary/secondary friction mechanism inferred from item-level patterns
- **Recommendation:** Mechanism-matched, clinician-reviewed follow-up suggestion — never an autonomous clinical action

This is a **prototype scoring system**, not a validated psychometric instrument.

## Future work

Engineering and clinical-science roadmap for continued development in Cursor / Codex after GitHub export:

- Authentication hardening (SSO, audit log, session policy)
- IRB-supervised pilot deployment
- Psychometric validation of the CDFS (reliability, factor structure, invariance)
- Logistic regression baseline for next-step completion
- Survival / time-to-disengagement analysis
- Calibration evaluation (Brier score, reliability curves)
- Missing-data handling (multiple imputation, IPW)
- Fairness / subgroup validation across demographics
- SHAP-based explainability for mechanism inference
- Bayesian hierarchical modeling for clinician- and site-level effects
- Adaptive intervention engine with closed-loop clinician review
- Privacy / HIPAA / GDPR compliance review

## Local development

```bash
bun install
bun run dev
```

Environment variables (Supabase) are provisioned automatically via Lovable Cloud and live in `.env`. Do not commit secrets.

## Project status

Build 0.4 · research demo · ready for GitHub export and Cursor/Codex audit.
