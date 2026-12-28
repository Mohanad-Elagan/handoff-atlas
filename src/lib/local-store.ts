// Tiny localStorage helper. SSR-safe.
export function lsGet<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
export function lsSet<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
}
export function lsRemove(key: string) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
}

export const LS_KEYS = {
  workspaceLevel: "oml:workspace:level:v1",
  recentMechanisms: "oml:recent-mechanisms:v1",
  completedPractice: "oml:completed-practice:v1",
  practiceDraft: "oml:practice-draft:v1",
  loopDraft: "oml:loop-draft:v1",
  arenaDraft: "oml:arena-draft:v1",
  submitDraft: "oml:submit-draft:v1",
} as const;

export function copyText(text: string) {
  if (typeof navigator !== "undefined" && navigator.clipboard) {
    navigator.clipboard.writeText(text).catch(() => {});
  }
}

export function trackRecentMechanism(id: string, max = 12) {
  const recent = lsGet<string[]>(LS_KEYS.recentMechanisms, []);
  const next = [id, ...recent.filter((x) => x !== id)].slice(0, max);
  lsSet(LS_KEYS.recentMechanisms, next);
}

export function exportJson(filename: string, data: unknown) {
  if (typeof window === "undefined") return;
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename.endsWith(".json") ? filename : `${filename}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
