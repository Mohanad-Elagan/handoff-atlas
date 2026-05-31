import { AlertTriangle } from "lucide-react";

/**
 * Always-visible crisis pointer for client-facing surfaces.
 * Keep wording verbatim — used by Landing, Dashboard, Client record, Check-in.
 */
export function CrisisNote({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <div className="text-[11px] text-amber-900 inline-flex items-center gap-1.5">
        <AlertTriangle className="h-3 w-3" />
        If you are in immediate danger or crisis, contact emergency services or a local crisis
        hotline.
      </div>
    );
  }
  return (
    <div className="rounded-md border border-amber-200 bg-amber-50/60 px-3 py-2 text-[12px] text-amber-900 flex items-start gap-2">
      <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
      <p>
        If you are in immediate danger or crisis, contact emergency services or a local crisis
        hotline. In the U.S., call or text <span className="font-semibold">988</span> or visit{" "}
        <a
          href="https://988lifeline.org"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold underline underline-offset-2"
        >
          988lifeline.org
        </a>
        . Handoff Atlas is a research prototype — not emergency support and not a replacement for
        licensed clinical care.
      </p>
    </div>
  );
}
