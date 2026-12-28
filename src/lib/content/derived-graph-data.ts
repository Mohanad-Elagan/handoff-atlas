import type { CaseEntry, Mechanism } from "../atlas-data";
import { CORE_MECHANISM_IDS } from "./graph-core-mechanisms";

export type EdgeKind =
  | "maintains"
  | "amplifies"
  | "compensates for"
  | "mimics"
  | "may be confused with"
  | "measured by"
  | "weakened by";

export interface MechEdge {
  from: string;
  to: string;
  kind: EdgeKind;
  note?: string;
}

export function buildGraphLayout(mechanisms: Mechanism[]) {
  const cx = 500;
  const cy = 300;
  const coreSet = new Set(CORE_MECHANISM_IDS);
  const layout: Record<string, { x: number; y: number; ring: "core" | "edge" }> = {};
  mechanisms.forEach((m, i) => {
    const ring = coreSet.has(m.id) ? "core" : "edge";
    const coreIndex = CORE_MECHANISM_IDS.indexOf(m.id as (typeof CORE_MECHANISM_IDS)[number]);
    const angle =
      ring === "core" && coreIndex >= 0
        ? (coreIndex / CORE_MECHANISM_IDS.length) * Math.PI * 2 - Math.PI / 2
        : (i / mechanisms.length) * Math.PI * 2 - Math.PI / 2;
    const r = ring === "core" ? 170 : 310 + (i % 5) * 22;
    layout[m.id] = {
      x: Math.round(cx + Math.cos(angle) * r),
      y: Math.round(cy + Math.sin(angle) * r),
      ring,
    };
  });
  return layout;
}

export function buildMechEdges(mechanisms: Mechanism[], cases: CaseEntry[]): MechEdge[] {
  const edges: MechEdge[] = [];
  const kinds: EdgeKind[] = ["maintains", "amplifies", "may be confused with"];
  cases.forEach((c) => {
    const ms = c.possibleMechanisms;
    for (let i = 0; i < ms.length - 1; i++) {
      edges.push({
        from: ms[i],
        to: ms[i + 1],
        kind: kinds[i % kinds.length],
        note: `Co-occur in ${c.code} (educational case link)`,
      });
    }
  });
  mechanisms.slice(0, 20).forEach((m, i) => {
    const t = mechanisms[(i + 11) % mechanisms.length];
    if (m.id !== t.id) {
      edges.push({
        from: m.id,
        to: t.id,
        kind: "may be confused with",
        note: "Common student comparison pair",
      });
    }
  });
  const seen = new Set<string>();
  return edges.filter((e) => {
    const k = `${e.from}|${e.to}|${e.kind}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

export function buildMechanismBadges(mechanisms: Mechanism[]) {
  const map: Record<string, string[]> = {};
  mechanisms.forEach((m) => {
    const badges: string[] = [];
    switch (m.evidence) {
      case "Literature-supported":
        badges.push("literature", "researcher");
        break;
      case "Measurement-linked":
        badges.push("literature", "measurement", "researcher");
        break;
      case "Computationally modeled":
        badges.push("literature", "computational", "researcher");
        break;
      case "Conceptual":
        badges.push("conceptual");
        break;
      case "Needs stronger evidence":
        badges.push("weak");
        break;
      case "Open question":
        badges.push("open");
        break;
      default:
        badges.push("conceptual");
    }
    if (m.categories.includes("Computational") && !badges.includes("computational")) {
      badges.push("computational");
    }
    map[m.id] = badges;
  });
  return map;
}

export function buildFalsificationTests(mechanisms: Mechanism[]) {
  const map: Record<string, { question: string; pattern: string }[]> = {};
  mechanisms.forEach((m) => {
    map[m.id] = [
      {
        question: `What observation would weaken a ${m.name.toLowerCase()} explanation in a fictional case?`,
        pattern: "Educational falsifier",
      },
      {
        question: `Which assessment pattern would support an alternative mechanism instead of ${m.name.toLowerCase()}?`,
        pattern: "Differential assessment",
      },
    ];
  });
  return map;
}

export function buildCompetingExplanations(mechanisms: Mechanism[]) {
  const map: Record<string, string[]> = {};
  mechanisms.forEach((m, i) => {
    const alt = mechanisms[(i + 5) % mechanisms.length];
    map[m.id] = [
      `${alt.name} — overlapping presentation with different trigger map`,
      `Stress/sleep context — state factor that may amplify ${m.name.toLowerCase()}`,
    ];
  });
  return map;
}

export function buildVersionHistory(mechanisms: Mechanism[]) {
  return Object.fromEntries(
    mechanisms.map((m, i) => [
      m.id,
      [
        {
          v: "v1.0",
          date: `2026-${String((i % 9) + 1).padStart(2, "0")}-01`,
          author: "Open Mechanism Lab",
          change: "Seed entry for expanded mechanism atlas.",
        },
        {
          v: "v1.1",
          date: `2026-${String((i % 9) + 2).padStart(2, "0")}-15`,
          author: "Editorial",
          change: "Student-facing explanation and assessment links tightened.",
        },
      ],
    ]),
  );
}
