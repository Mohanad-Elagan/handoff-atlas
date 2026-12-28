export function FalsificationCard({
  question,
  pattern,
  idx,
}: {
  question: string;
  pattern: string;
  idx?: number;
}) {
  return (
    <div className="border hairline bg-paper p-4 relative">
      <div className="flex items-baseline justify-between text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-2">
        <span className="text-amber">⊘ Falsification</span>
        <span>
          {pattern}
          {idx !== undefined ? ` · #${String(idx + 1).padStart(2, "0")}` : ""}
        </span>
      </div>
      <p className="text-sm text-foreground/85 leading-snug">{question}</p>
    </div>
  );
}

export function EducationalOnlyBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-block text-[9px] font-mono uppercase tracking-[0.25em] border border-amber/50 text-amber px-1.5 py-0.5 ${className}`}
    >
      Educational only · simulated
    </span>
  );
}
