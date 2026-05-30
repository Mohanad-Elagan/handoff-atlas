Transform ContinuityIQ-DT from a card-grid SaaS dashboard into a "Care Pathway Intelligence Canvas". No routes, scoring, seed data, Supabase structure, research/model content, CSV export, or safety language is removed.

## 1. New shared primitive: `PathwayCanvas` (replaces hero usage of `PathwayMap`)

New component `src/components/PathwayCanvas.tsx`. Bigger, signature visual:
- 5 connected nodes (Pre-care → Counseling → Active → Referral → Post)
- Animated "handoff bridges" between nodes (subtle dashed gradient arcs above the baseline)
- Friction markers on the two high-friction transitions, with hover/tap tooltip ("Why this transition fails…")
- Risk pulse rings sized by avg risk per stage
- Selected-stage highlighting with electric blue ring
- Inline 1-sentence plain-language caption per stage on hover/select
- Optional `onSelect(stage)` and `onSelectClient(id)` callbacks
- Decorative mode for the marketing hero

`PathwayMap` is kept (still used by analytics) but the dashboard + landing hero switch to `PathwayCanvas`.

## 2. New `CaseInspector` drawer component

New `src/components/CaseInspector.tsx`. A right-side `Sheet` (mobile: bottom Drawer) that shows for a selected client:
- display_id, current stage chip, risk score gauge
- Primary + secondary mechanism with plain-language one-liners
- Clinician-reviewed next move (from existing `recommended_action`)
- Embedded `RiskFingerprint` (compact)
- Last check-in summary + open response excerpt
- "Open full case" link to `/clients/$id`
- Footer: crisis-line + prototype disclaimer

Dashboard's existing right column is replaced by an "Open Case Inspector" trigger; the third column collapses so the case list gets more room.

## 3. Dashboard (`/dashboard`) restructured

- Hero row: full-width `PathwayCanvas` with the stage filter wired in
- Metric strip kept but compressed to a single thin row (no big tiles)
- Two-column body: left filter rail (slimmer, condensed), center stage-grouped case list
- Right-side Case Inspector becomes a drawer triggered by selecting a case
- Demo case selector becomes a "Story flow" strip with 3 labeled chapters (A/B/C)

## 4. Landing (`/`) becomes a 3-step guided demo

- Replace giant text headline hero with `PathwayCanvas` (decorative + animated) + integrated tagline overlay: "Disengagement is not a single event. It is a pathway failure."
- Below: 3-step strip
  1. A person reaches a care transition.
  2. Cognitive-emotional friction appears.
  3. The system surfaces a clinician-reviewed next move.
- Existing sections (research / model / disclaimers) preserved, restyled as narrower lab-notebook panels.

## 5. Risk Fingerprint polish

- Already responsive. Tighten: shorter labels (Clarity, Fit, Avoidance, Executive, Practical, Hope, Relapse)
- Add caption: "This is not a diagnosis. It is a friction pattern explaining why the next step may fail."
- Cleaner legend (already done, just trim)

## 6. Navigation rail redesign (`AppSidebar`)

- Convert to a slim "command rail": always 56px wide, icon + tiny label, active route gets electric-blue vertical accent bar
- Hover/focus expands to show full labels (CSS only)
- Mobile: collapses to a top bar with Sheet menu
- Prototype disclaimer moves to a hover popover on a small "i" affordance at the bottom (less cramped)
- All existing routes preserved

## 7. Research / Model pages — lab notebook restyle

- Add subtle dotted-grid background, monospace section labels ("§ 2.1 Method"), thin hairlines instead of card borders
- Wrap method sections in a new `<MethodPanel>` styled element (no new logic, just presentation)
- Keep all biostat language verbatim (survival, calibration, Brier, missing-data, fairness, Bayesian hierarchical)

## 8. Visual identity tokens

Update `src/styles.css`:
- Background: soft ivory (`oklch(0.985 0.005 85)`)
- Foreground: deep navy
- Accent: electric blue for selection, teal for stable, amber for friction, red only for severe
- Add `--surface-canvas`, `--line-hairline`, `--accent-electric`, `--accent-stable`, `--accent-friction`, `--accent-severe`
- Reduce shadow utility usage in components; lean on hairlines

## 9. User-friendliness microcopy

- Add a small reusable `<Explain term="…">` tooltip primitive
- Wrap clinical jargon (CDFS, cognitive-emotional friction, next-step completion) in `<Explain>` on first appearance per page
- Each page top gets a 3-part subhead: *What you're seeing · Why it matters · What happens next*

## 10. Footers / safety

- `SiteLayout` footer keeps the prototype disclaimer verbatim
- New `<CrisisNote>` component injected on client-facing pages (landing, dashboard, clients/$id, checkin)

## What is NOT changing

- All routes, route paths, route tree
- Supabase tables, queries, scoring logic in `src/lib/cdfs.ts`
- Seed data, demo cases, CSV export, research protocol content, computational model content
- Existing components (`PathwayMap`, `RiskFingerprint`, `MechanismBriefing`) — extended/restyled, not removed
- Disclaimers, crisis language, "Disengagement is not a single event…" framing
- Auth, server functions, admin handoff panel, README

## Order of execution

1. Tokens + `src/styles.css`
2. `PathwayCanvas`, `CaseInspector`, `Explain`, `CrisisNote` components
3. Dashboard restructure
4. Landing restructure
5. Sidebar → command rail
6. Risk Fingerprint label trim + caption
7. Research + Model lab-notebook restyle
8. Typecheck + visual QA
