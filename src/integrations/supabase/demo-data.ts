// Built-in synthetic dataset for public demo mode.
//
// When no Supabase environment variables are present, the app serves this
// in-memory cohort instead of making real network calls. The data is generated
// deterministically (seeded PRNG) and scored with the SAME rule-based engine
// used everywhere else (scoreCDFS), so risk scores, mechanisms, and trends are
// internally consistent. All of it is synthetic — no real PHI.

import { STAGES, scoreCDFS, type StageKey } from "@/lib/cdfs";
import type { Tables } from "./types";

export type DemoTableName = "clients" | "checkins" | "clinician_notes" | "followups";
export type DemoRow = Record<string, unknown>;
export type DemoStore = Record<DemoTableName, DemoRow[]>;

// Small deterministic PRNG so the demo cohort is stable across reloads.
function mulberry32(seed: number): () => number {
  let s = seed;
  return function () {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const CLINICIANS = ["Dr. A. Reyes", "Dr. M. Okafor", "Dr. S. Lindqvist", null];

const DEMO_NOTES = [
  "Synthetic demo note: discussed next-step plan; client engaged.",
  "Synthetic demo note: scheduling reminder sent via care navigator.",
  "Synthetic demo note: reviewed goals and expected timeline together.",
];

const CLIENT_COUNT = 22;

function clamp04(n: number): number {
  return Math.max(0, Math.min(4, Math.round(n)));
}

function pickTrend(prevRisk: number | null, risk: number): Tables<"checkins">["trend"] {
  if (prevRisk === null) return "stable";
  if (risk < prevRisk - 4) return "improving";
  if (risk > prevRisk + 4) return "worsening";
  return "stable";
}

// Generate a fresh synthetic store. Called once per demo client instance so
// in-session mutations (added notes, completed follow-ups) persist while the
// page is open but never touch a real database.
export function createDemoStore(): DemoStore {
  const rng = mulberry32(424242);

  const clients: Tables<"clients">[] = [];
  const checkins: Tables<"checkins">[] = [];
  const followups: Tables<"followups">[] = [];
  const clinician_notes: Tables<"clinician_notes">[] = [];

  const now = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;

  for (let i = 0; i < CLIENT_COUNT; i++) {
    const stage = STAGES[i % STAGES.length].key as StageKey;
    const clientId = `demo-client-${String(i + 1).padStart(2, "0")}`;
    const displayId = `DT-${String(1001 + i)}`;
    const clinician = CLINICIANS[Math.floor(rng() * CLINICIANS.length)];

    clients.push({
      id: clientId,
      display_id: displayId,
      stage,
      assigned_clinician: clinician,
      created_at: new Date(now - (60 + i) * dayMs).toISOString(),
    });

    // Per-client baseline "friction" level and a drift direction over time.
    const baseline = 0.6 + rng() * 2.8; // 0.6..3.4 on the 0..4 item scale
    const drift = (rng() - 0.5) * 0.9; // gentle improving/worsening drift
    const nCheckins = 3 + Math.floor(rng() * 4); // 3..6 check-ins

    let prevRisk: number | null = null;
    let lastPrimary = "clarity";

    for (let j = 0; j < nCheckins; j++) {
      const progress = nCheckins > 1 ? j / (nCheckins - 1) : 0;
      const items: number[] = [];
      for (let k = 0; k < 10; k++) {
        const noise = (rng() - 0.5) * 1.6;
        items.push(clamp04(baseline + drift * progress * 2 + noise));
      }
      const score = scoreCDFS(items);
      const createdAt = new Date(now - (nCheckins - j) * 9 * dayMs).toISOString();
      const trend = pickTrend(prevRisk, score.risk);
      prevRisk = score.risk;
      lastPrimary = score.primary;

      checkins.push({
        id: `${clientId}-checkin-${j + 1}`,
        client_id: clientId,
        created_at: createdAt,
        stage,
        item1: items[0],
        item2: items[1],
        item3: items[2],
        item4: items[3],
        item5: items[4],
        item6: items[5],
        item7: items[6],
        item8: items[7],
        item9: items[8],
        item10: items[9],
        open_response:
          j === nCheckins - 1 && rng() < 0.4
            ? "Synthetic open response: scheduling and time pressure feel like the biggest barrier."
            : null,
        risk_score: score.risk,
        risk_category: score.category,
        primary_mechanism: score.primary,
        secondary_mechanism: score.secondary,
        recommended_action: score.action,
        trend,
      });
    }

    // One or two follow-ups per client, some completed.
    const nFollowups = 1 + Math.floor(rng() * 2);
    for (let f = 0; f < nFollowups; f++) {
      const completed = rng() < 0.55;
      followups.push({
        id: `${clientId}-followup-${f + 1}`,
        client_id: clientId,
        action_type: `Mechanism-matched follow-up (${lastPrimary})`,
        completed,
        completed_at: completed ? new Date(now - rng() * 12 * dayMs).toISOString() : null,
        created_at: new Date(now - (5 + f * 3) * dayMs).toISOString(),
      });
    }

    // Occasional clinician note.
    if (rng() < 0.5) {
      clinician_notes.push({
        id: `${clientId}-note-1`,
        client_id: clientId,
        author_label: "Clinician (demo)",
        note_text: DEMO_NOTES[Math.floor(rng() * DEMO_NOTES.length)],
        created_at: new Date(now - rng() * 20 * dayMs).toISOString(),
      });
    }
  }

  return {
    clients,
    checkins,
    clinician_notes,
    followups,
  };
}
