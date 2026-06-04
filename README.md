# Handoff Atlas

**_A data-driven map of where mental-health care breaks — and how to keep people connected._**

**Handoff Atlas is a clinician-supervised research prototype that models mental-health _care-handoff failure_ across the full care pathway and surfaces mechanism-matched, clinician-reviewed next moves.**

> ⚠️ **Not for clinical use.** This is a research and educational prototype only. It is **not** a diagnostic tool, **not** a treatment, **not** emergency support, and **not** a replacement for licensed clinical care. The scoring system is a prototype, **not** a validated psychometric instrument.
>
> If you or someone else is in immediate danger or crisis, contact your local emergency services or a crisis hotline.

> 🧪 **Synthetic data only.** Every client, check-in, score, mechanism, and analytic in this project is **synthetic**. No real protected health information (PHI) exists in the repository or the connected database. Display IDs are non-personal, and any "model performance" figures shown in the app are **simulated illustrations**, not the output of a fitted or validated model.

---

## Contents

- [Overview](#overview)
- [The problem: mental-health handoff failure](#the-problem-mental-health-handoff-failure)
- [Why this is different](#why-this-is-different)
- [Not for clinical use](#not-for-clinical-use)
- [Synthetic data only](#synthetic-data-only)
- [Public research preview & privacy](#public-research-preview--privacy)
- [How accuracy will be validated](#how-accuracy-will-be-validated)
- [Safety & limits](#safety--limits)
- [Screenshots](#screenshots)
- [Main features](#main-features)
- [Real-world data strategy](#real-world-data-strategy)
- [Clinical pathway stages](#clinical-pathway-stages)
- [Computational model overview](#computational-model-overview)
- [Research protocol overview](#research-protocol-overview)
- [Computational & statistical roadmap](#computational--statistical-roadmap)
- [Tech stack](#tech-stack)
- [Demo mode (no Supabase required)](#demo-mode-no-supabase-required)
- [Setup](#setup)
- [Local development](#local-development)
- [Build](#build)
- [Deployment notes](#deployment-notes)
- [Future work](#future-work)
- [Project status](#project-status)
- [Ethics & safety disclaimer](#ethics--safety-disclaimer)
- [License](#license)

---

## Overview

Handoff Atlas is a **care-handoff intelligence system** for predicting and preventing mental-health care disengagement. It models where care-continuity risk is forming across the full pathway — from pre-care hesitation through post-discharge follow-up — and gives a licensed clinician transparent, mechanism-level rationale plus a **clinician-reviewed** next move that is never auto-executed.

> **Most systems record the missed appointment _after_ it happens. Handoff Atlas models the handoff _before_ it fails.**

It is published as a **public research preview** — a browser-only synthetic simulator. Anyone can open the site, understand it in seconds, interact with the **"Test a handoff"** simulator, try example scenarios, and share the link. There is **no login, no account, no Supabase, and no real data** — and **your simulator inputs are not stored**.

The current engine is **fully rule-based, deterministic, and clinician-auditable**. The risk number is an **estimate**, **not a clinically validated prediction** — see [How accuracy will be validated](#how-accuracy-will-be-validated). The repository also documents a phased research and biostatistics roadmap that would move the prototype toward validated, evaluated modeling under clinical supervision.

## The problem: mental-health handoff failure

People rarely fail care because they stopped caring. **They fail at the handoffs** — booking, intake, the return visit, the referral, the between-session homework, and post-discharge follow-up.

> **Disengagement is not a single event. It is a pathway failure:**
> Pre-care hesitation → counseling engagement → active clinical care → referral handoff → post-clinical follow-up.

Handoff Atlas maps **where** the pathway is breaking, **why** it is breaking (the cognitive-emotional and practical friction behind a stalled step), and **what clinician-reviewed next move** may help — before the appointment is missed.

## Why this is different

- **Not** a therapy chatbot.
- **Not** a mood tracker.
- **Not** a diagnostic screener.
- **Not** an EHR.
- It **is** a care-handoff intelligence system.
- It focuses on the **missing layer** between needing help and actually staying connected to help.
- It uses **cognitive-emotional friction plus pathway-stage data** to explain why the next step may fail.

## Not for clinical use

Handoff Atlas does **not** diagnose, treat, triage emergencies, or make autonomous clinical decisions. Every suggested action is framed as **decision support for a licensed clinician**, who must review and approve any follow-up. The scoring system is a **prototype**, not a validated psychometric instrument, and must not be used to inform real patient care.

## Synthetic data only

All clients, check-ins, scores, mechanisms, and analytics are **synthetic only**. No real PHI is present in the repository or the connected database. Display IDs are non-personal. Any "model performance" figures shown in the app are **simulated illustrations**, not the output of a fitted or validated model.

## Public research preview & privacy

Handoff Atlas is published as a **no-account, no-storage public research preview**:

- Works **without login** and **without Supabase credentials**.
- Does **not** write your simulator inputs to a database — inputs stay **local/in-memory** for the session only.
- Does **not** store personal health data, and never asks for name, email, diagnosis, symptoms, therapy notes, or crisis details.
- Visible in-app: _"Your simulator inputs are not stored. Do not enter personal health information."_

## How accuracy will be validated

> **Accuracy status: not clinically validated yet.** Designed for future validation against real next-step completion outcomes.

The public preview is a transparent, rule-based **estimate** — not a clinically validated prediction. Establishing real accuracy requires future evaluation against observed outcomes:

- **Primary outcome:** next-step completion (yes / no).
- **Secondary outcome:** time-to-disengagement.
- **Planned validation:** logistic-regression baseline, survival analysis, calibration curve, Brier score, cross-validation, missing-data sensitivity analysis, subgroup/fairness validation, Bayesian hierarchical modeling, and SHAP explainability.
- **Current status:** rule-based research preview, not clinically validated.

## Safety & limits

- **Not** for emergencies.
- **Not** for diagnosis.
- **Not** for treatment decisions.
- **Not** for real patient data.
- **Not** a replacement for a clinician.
- If you are in immediate danger, contact emergency services. In the U.S., call or text **988**, or chat at [988lifeline.org](https://988lifeline.org), for mental-health crisis support.

---

## Screenshots

> _Placeholder — add screenshots / GIFs here before publishing. Drop images into `docs/screenshots/` and the paths below will render._

| View                           | Screenshot                       |
| ------------------------------ | -------------------------------- |
| Overview (landing)             | `docs/screenshots/overview.png`  |
| Clinician dashboard            | `docs/screenshots/dashboard.png` |
| Client record + Case Inspector | `docs/screenshots/client.png`    |
| CDFS check-in                  | `docs/screenshots/checkin.png`   |
| Research analytics             | `docs/screenshots/analytics.png` |
| Computational model            | `docs/screenshots/model.png`     |

---

## Main features

- **Pathway Canvas** — the signature visual mapping of the care continuum, showing where care-continuity risk is forming across all five pathway stages.
- **Case Inspector** — a drawer that opens a single client's risk picture, mechanism breakdown, and clinician-reviewed suggested next step.
- **Client Check-In** — a guided ~60–90 second CDFS self-report with an always-visible crisis pointer.
- **Clinician Dashboard** — cohort triage grouped by pathway stage, with search and stage / risk / mechanism / trend filters.
- **Risk Fingerprint** — a radial chart of the seven cognitive-emotional and practical friction mechanisms for a check-in.
- **Handoff Failure Simulator** — an interactive, synthetic, rule-based module (`/simulator`) that estimates handoff-failure risk, the most likely failure point, a mechanism explanation, a clinician-reviewed next move, and a simulated calibration note.
- **Handoff Intelligence** (analytics) — cohort-level handoff-failure risk by pathway stage, completion rates across handoffs (next-step, referral, post-discharge), top friction mechanisms, simulated model calibration, and CSV export (`/analytics`).
- **Real-World Data Layer** — a documented, staged data strategy (`/data`) spanning the synthetic demo cohort and three future governed data sources.
- **Computational Model** — an in-app, transparent walkthrough of the deterministic scoring pipeline, study outcomes, and planned analyses (`/model`).
- **Research Protocol** — in-app documentation of the study aims, outcomes, and phased design (`/research`).

## Real-world data strategy

Handoff Atlas is designed to grow from a safe synthetic prototype into a responsibly governed, multi-source intelligence layer (documented in-app at `/data`). **No real patient data is currently used; the public demo runs on synthetic data only.**

1. **Synthetic demo cohort** _(active in demo)_ — deterministic, in-memory synthetic clients, check-ins, follow-ups, and notes. No network calls, no real people.
2. **Public access data** _(future)_ — integration with public mental-health facility / service-availability datasets to contextualize where referral handoffs are structurally hardest. Aggregate and public by design.
3. **Clinic operations data** _(future)_ — de-identified no-show, referral-completion, and next-step-completion outcomes from partner clinics, enabling real model training and calibration.
4. **Patient-reported friction data** _(future)_ — CDFS check-ins measuring clarity, avoidance, executive friction, practical barriers, fit, hope/expectancy, and relapse-warning friction.

Any move from synthetic to real-world data would be gated behind **IRB / clinical supervision, a privacy review, authentication hardening, and an RLS / compliance review** appropriate to the jurisdiction.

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

## Computational & statistical roadmap

Planned quantitative modules (illustrated as "planned/future" in-app; **not yet implemented**):

1. **Psychometric validation** of the CDFS (reliability, factor structure, measurement invariance).
2. **Logistic regression** baseline for next-step completion.
3. **Survival analysis** for time-to-disengagement (Cox / discrete-time).
4. **Calibration and Brier score** evaluation (calibration curves, Brier score, expected calibration error).
5. **Missing-data handling** (multiple imputation, inverse-probability weighting).
6. **Fairness / subgroup checks** of performance across demographic subgroups.
7. **Bayesian hierarchical modeling** (partial pooling across clinics / clinicians / stages).
8. **SHAP explainability** for mechanism inference and per-prediction attribution.
9. **Adaptive intervention engine** (contextual bandit) under clinician supervision.

## Tech stack

- **TanStack Start** (React 19, TanStack Router) on **Vite 7**
- **Tailwind CSS v4** via `src/styles.css` with semantic OKLCH tokens
- **shadcn/ui** primitives
- **Supabase** (Postgres + Auth + RLS scaffolding)
- **TypeScript** (strict mode)
- Build/deploy target: **Vercel** (Nitro `vercel` preset); optional **Cloudflare Workers** via `NITRO_PRESET=cloudflare-module`

## Demo mode (no Supabase required)

The app is **public-demo-safe**: if Supabase environment variables are missing — **or are left as empty/placeholder values** (e.g. copied straight from `.env.example`) — it automatically runs in **Synthetic Demo Mode** instead of crashing or attempting any network calls.

- When credentials are missing or look like placeholders, a built-in **in-memory synthetic cohort** (deterministically generated and scored with the same rule-based engine) is served through a drop-in stand-in for the Supabase client. No real database is contacted.
- A **"Public research preview" banner** and a header indicator are shown on every page so it is always clear that the data is synthetic and that inputs are not stored.
- In-session interactions (adding a clinician note, marking a follow-up complete, submitting a check-in) work against the in-memory store, so the demo is fully clickable. Changes reset on reload.
- This means you can deploy the app as a **public portfolio demo with no secrets configured at all**.

To run a real (non-demo) instance backed by your own data, provide the Supabase variables described below; the app will detect them and use the real client automatically.

## Setup

### Prerequisites

- **Node.js 20+** (or **Bun**)
- A **Supabase** project (URL + publishable/anon key) — **optional**; omit it to run in Demo Mode

### 1. Install dependencies

```bash
npm install
# or: bun install
```

### 2. Configure environment variables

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

### 3. Apply the database schema

The schema lives in `supabase/migrations/`. Apply it to your Supabase project (e.g. via the Supabase CLI or SQL editor). Tables: `clients`, `checkins`, `clinician_notes`, `followups` (all synthetic; demo RLS policies included).

### 4. Run it

```bash
npm run dev      # start the dev server at http://localhost:8080/
npm run build    # production build (client + SSR/server bundles)
npm run lint     # eslint
```

## Local development

```bash
npm run dev
# or: bun run dev
```

The dev server runs at **http://localhost:8080/**.

Available routes:

| Route          | Page                                      |
| -------------- | ----------------------------------------- |
| `/`            | Overview / landing                        |
| `/dashboard`   | Clinician command center (Pathway Canvas) |
| `/clients/$id` | Client record                             |
| `/checkin`     | CDFS check-in                             |
| `/simulator`   | Handoff Failure Simulator                 |
| `/analytics`   | Handoff Intelligence (analytics)          |
| `/data`        | Real-World Data Layer                     |
| `/model`       | Computational model                       |
| `/research`    | Research protocol                         |
| `/admin`       | Admin & ethics settings                   |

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

Outputs a client bundle (`dist/client`) and a Nitro server bundle (`dist/server`) for the active deploy preset (default: **Vercel**).

## Deployment notes

This is a **TanStack Start SSR app** (not a static export). HTML is server-rendered via **Nitro**; the default preset is **`vercel`** (`vite.config.ts`). The public synthetic demo needs **no environment variables**.

### Deploy to Vercel (recommended)

**Git import (easiest)**

1. Push this repo to GitHub: [Mohanad-Elagan/handoff-atlas](https://github.com/Mohanad-Elagan/handoff-atlas).
2. Go to [vercel.com/new](https://vercel.com/new) → **Import** the repository.
3. Leave defaults: **Build Command** `npm run build`, **Install Command** `npm install`, **Output Directory** `dist` (or empty so Vercel auto-detects). Do **not** set `dist/client` — that static-only path causes a platform `404: NOT_FOUND`.
4. Deploy. You get a free `*.vercel.app` URL (HTTPS included).

**Optional env vars in Vercel → Project → Settings → Environment Variables**

| Variable | When |
|----------|------|
| *(none)* | Public synthetic demo (recommended) |
| `VITE_SITE_URL` | Your production URL, no trailing slash — better Open Graph previews (e.g. `https://handoff-atlas.vercel.app`) |

**Custom domain on Vercel**

1. **Project → Settings → Domains** → add `mohanad-elagan.com` (or `www`).
2. Vercel shows DNS records to add at your registrar (often simpler than Cloudflare nameserver migration).
3. Set `VITE_SITE_URL=https://mohanad-elagan.com` for production builds, redeploy.

**CLI**

```bash
npm install
npm run build
npx vercel deploy --prebuilt   # or: npx vercel --prod after linking the project
```

### Deploy to Cloudflare Workers (optional)

Build with the Cloudflare preset, then use Wrangler:

```bash
# PowerShell
$env:NITRO_PRESET="cloudflare-module"; npm run build
npx wrangler login
npm run deploy
```

`npm run preview:worker` previews the Cloudflare build locally (`wrangler dev`) after a `cloudflare-module` build.

### Environment variables

- **Public synthetic demo: none required.** Deploy with **no environment variables** and the app runs in Synthetic Demo Mode (built-in synthetic data, no network calls). This is the recommended setup for a portfolio link.
- **Build the public demo without real `VITE_SUPABASE_*` variables.** `VITE_*` values are inlined into the client bundle at build time, so building with real values would ship them to the browser and switch the client out of demo mode. Leave them unset to keep the public demo synthetic-only.
- **Connected instance (optional):** to back the app with your own Supabase project, set the Supabase variables (`SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `VITE_SUPABASE_PROJECT_ID`) in your hosting provider's secret store. Do **not** commit `.env`.
- Ensure Supabase **Row Level Security** policies are appropriate for your deployment. The bundled demo policies are intentionally permissive for a synthetic prototype and **must be tightened** before any non-synthetic use.
- **`VITE_SITE_URL` (optional, recommended with a custom domain):** set at build time to your public origin (e.g. `https://handoff-atlas.example.com`, no trailing slash) so Open Graph and Twitter cards use absolute image URLs. Static assets (`/favicon.svg`, `/og-image.svg`, `/robots.txt`) live in `public/` and are copied into the client bundle.

### Custom domain (Cloudflare only)

If you deploy to Workers instead of Vercel: add the zone to Cloudflare, fix nameservers, then **Workers & Pages → handoff-atlas → Domains & Routes**.

## Future work

- Authentication hardening (SSO, audit log, session policy) — auth middleware scaffolding exists but is not yet wired in.
- Adopt TanStack Router loaders / React Query for data fetching and route-level error states.
- Seed migration so a fresh clone reproduces the synthetic cohort.
- The full computational & statistical roadmap above (validation, regression/survival baselines, calibration, fairness, Bayesian modeling, explainability, adaptive intervention).
- IRB-supervised pilot deployment and privacy/HIPAA/GDPR compliance review.

## Project status

Handoff Atlas · build 0.5 · public research preview · synthetic data only · not clinically validated yet.

## Ethics & safety disclaimer

This project is an **ethics-first research prototype**. It is designed around a **clinician-in-the-loop** requirement: no suggestion is ever auto-executed, and every recommendation is explicitly framed as decision support for a licensed clinician. The application does **not** provide diagnosis, treatment, emergency triage, or therapy-chatbot behavior, and it is **not** a medical device.

All data is **synthetic**. Before any non-synthetic or pilot use, the project would require IRB supervision, informed consent, data-protection safeguards (HIPAA/GDPR as applicable), tightened Row Level Security, and formal psychometric and statistical validation. Until then, it must be treated strictly as a research and portfolio demonstration.

## License

Research/portfolio prototype. Provided as-is for educational and research purposes. **Not a medical device. Not for clinical, diagnostic, or emergency use.** All data is synthetic.
