# ContinuityIQ-DT

**Clinical Pathway Command Center for predicting and preventing mental-health care disengagement.**

ContinuityIQ-DT (repository: *Connect Flow IQ*) is a clinician-supervised computational clinical-science prototype that models care-continuity risk across the full mental-health pathway and surfaces mechanism-matched, clinician-reviewed follow-up suggestions.

> ⚠️ **Prototype for research and educational use only. Not a diagnostic tool, not emergency support, and not a replacement for licensed clinical care. All data shown is synthetic.**
>
> If you are in immediate danger or crisis, contact emergency services or a local crisis hotline.

---

## Synthetic data only

All clients, check-ins, scores, mechanisms, and analytics in this project are **synthetic**. No real protected health information (PHI) is present in the repository or the connected database. Display IDs are non-personal. Any "model performance" figures shown in the app are **simulated illustrations**, not the output of a fitted or validated model.

## Not for clinical use

ContinuityIQ-DT does **not** diagnose, treat, triage emergencies, or make autonomous clinical decisions. Every suggested action is framed as **decision support for a licensed clinician**, who must review and approve any follow-up. The scoring system is a **prototype**, not a validated psychometric instrument.

---

## Screenshots

> _Placeholder — add screenshots / GIFs here before publishing._

| View | Screenshot |
|---|---|
| Overview (landing) | `docs/screenshots/overview.png` |
| Clinician dashboard | `docs/screenshots/dashboard.png` |
| Client record | `docs/screenshots/client.png` |
| CDFS check-in | `docs/screenshots/checkin.png` |
| Research analytics | `docs/screenshots/analytics.png` |
| Computational model | `docs/screenshots/model.png` |

---

## Main features

- **Care Pathway Intelligence Canvas** — a signature visual mapping where care-continuity risk is forming across the pathway.
- **Risk Fingerprint** — a radial chart of seven cognitive-emotional/practical friction mechanisms per check-in.
- **Clinician dashboard** — cohort triage grouped by pathway stage, with search, stage/risk/mechanism/trend filters, and a Case Inspector drawer.
- **CDFS check-in** — a guided ~60–90 second self-report with an always-visible crisis pointer.
- **Mechanism-matched briefing** — transparent rationale plus a clinician-reviewed suggested next step (never auto-executed).
- **Research analytics** — cohort-level mechanism distribution, pathway-stage risk map, and CSV export (synthetic data).
- **Model & protocol pages** — transparent documentation of the scoring pipeline and the research plan.

## Clinical pathway stages

The pathway is modeled as five stages (`src/lib/cdfs.ts`):

1. **Pre-clinical** — considering support, not yet engaged.
2. **Counseling** — campus/community or early counseling contact.
3. **Active clinical** — active clinical care.
4. **Referral transition** — handoff between providers (the "silent dropout zone").
5. **Post-clinical** — post-discharge follow-up.

Each check-in is tagged with the stage the person is in, so risk and mechanisms can be analyzed per stage.

## Computational model overview

The current model is **fully rule-based, deterministic, and clinician-auditable** (`src/lib/cdfs.ts`, documented in-app at `/model`):

- **Instrument:** 10-item Care Disengagement Friction Scale (CDFS), each item on a 0–4 Likert scale.
- **Polarity:** "Low-polarity" items (clarity, fit/alliance, hope, emotional capacity, felt-understood) are inverted — a low answer raises risk. "High-polarity" items (avoidance, procrastination, practical barrier, overwhelm, warning signs) raise risk directly.
- **Risk score:** `risk = round((Σ inverted low-polarity items + Σ high-polarity items) / 40 × 100)`, producing a 0–100 score.
- **Bands:** low `< 35`, moderate `35–64`, high `≥ 65`.
- **Mechanisms:** items resolve into seven friction mechanisms (clarity, fit/alliance, emotional avoidance, executive function, practical barrier, hope/expectancy, relapse warning), each a polarity-corrected item average. The two highest-scoring mechanisms become the **primary** and **secondary** mechanism, and the primary routes a mechanism-matched, clinician-reviewed suggested action.

## Research protocol overview

Documented in-app at `/research`:

- **Aim:** evaluate whether a brief, theory-driven measure of cognitive-emotional and practical friction predicts next-step completion and time-to-disengagement across pathway stages, and whether mechanism-matched clinician follow-up improves continuity.
- **Primary outcome:** next-step completion (yes/no) within a stage-appropriate window.
- **Secondary outcomes:** within-person risk change, mechanism change, follow-up completion, and time-to-disengagement.
- **Phased design:** (1) synthetic prototype → (2) nonclinical pilot → (3) IRB-supervised clinical pilot, with informed consent, data-protection safeguards, and a clinician-in-the-loop requirement.

## Biostatistics / statistical roadmap

Planned quantitative modules (illustrated as "planned/future" in-app; **not yet implemented**):

- Psychometric validation of the CDFS (reliability, factor structure, measurement invariance).
- Logistic-regression baseline for next-step completion.
- Survival / time-to-disengagement analysis (Cox / discrete-time).
- Calibration evaluation (calibration curves, Brier score, ECE).
- Missing-data handling (multiple imputation, IPW).
- Bayesian hierarchical modeling (partial pooling across clinics/clinicians/stages).
- SHAP-based explainability for mechanism inference.
- Fairness / subgroup performance validation across demographics.
- Adaptive intervention engine (contextual bandit) under clinician supervision.

## Tech stack

- **TanStack Start** (React 19, TanStack Router) on **Vite 7**
- **Tailwind CSS v4** via `src/styles.css` with semantic OKLCH tokens
- **shadcn/ui** primitives
- **Supabase** (Postgres + Auth + RLS scaffolding)
- **TypeScript** (strict mode)
- Build/deploy target: **Cloudflare** (`@cloudflare/vite-plugin`, `wrangler.jsonc`)

## Setup

### Prerequisites

- **Node.js 20+** (or **Bun**)
- A **Supabase** project (URL + publishable/anon key)

### Environment variables

Copy the tracked template to a local `.env` and fill in your own Supabase project values. The `.env` file is **gitignored — never commit it**; only `.env.example` is tracked.

```bash
cp .env.example .env
# then edit .env and fill in your values
```

The required variables (see `.env.example`):

```bash
# Server / SSR runtime (unprefixed)
SUPABASE_URL=
SUPABASE_PUBLISHABLE_KEY=

# Client / browser (Vite-exposed)
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
VITE_SUPABASE_PROJECT_ID=
```

> A server-only `SUPABASE_SERVICE_ROLE_KEY` is referenced by `src/integrations/supabase/client.server.ts` for admin/service-role operations. It is **not** required for normal local development; if you use it, set it only in your environment/secret store and never expose it to the client or commit it.

### Database

The schema lives in `supabase/migrations/`. Apply it to your Supabase project (e.g. via the Supabase CLI or SQL editor). Tables: `clients`, `checkins`, `clinician_notes`, `followups` (all synthetic; demo RLS policies included).

### Install

```bash
npm install
# or: bun install
```

## Local development

```bash
npm run dev
# or: bun run dev
```

The dev server runs at **http://localhost:8080/**.

Available routes:

| Route | Page |
|---|---|
| `/` | Overview / landing |
| `/dashboard` | Clinician command center |
| `/clients/$id` | Client record |
| `/checkin` | CDFS check-in |
| `/analytics` | Research analytics |
| `/model` | Computational model |
| `/research` | Research protocol |
| `/admin` | Admin & ethics settings |

### Other commands

```bash
npm run lint      # eslint
npm run format    # prettier --write .
npm run preview   # preview a production build locally
```

## Build

```bash
npm run build
# Development-mode build: npm run build:dev
```

Outputs a client bundle (`dist/client`) and an SSR/server bundle (`dist/server`).

## Deployment notes

- The app is configured for **Cloudflare** via `@cloudflare/vite-plugin` and `wrangler.jsonc`; the SSR entry is wrapped by `src/server.ts`.
- Provide the same Supabase environment variables in your hosting provider's secret store. Do **not** commit `.env`.
- Ensure Supabase **Row Level Security** policies are appropriate for your deployment. The bundled demo policies are intentionally permissive for a synthetic prototype and **must be tightened** before any non-synthetic use.

## Future work

- Authentication hardening (SSO, audit log, session policy) — auth middleware scaffolding exists but is not yet wired in.
- Adopt TanStack Router loaders / React Query for data fetching and route-level error states.
- Seed migration so a fresh clone reproduces the synthetic cohort.
- The full biostatistics roadmap above (validation, regression/survival baselines, calibration, fairness, Bayesian modeling, explainability).
- IRB-supervised pilot deployment and privacy/HIPAA/GDPR compliance review.

## Project status

Build 0.4 · research demo · synthetic data only.

## License & disclaimer

Research/portfolio prototype. Provided as-is for educational and research purposes. **Not a medical device. Not for clinical, diagnostic, or emergency use.** All data is synthetic.
