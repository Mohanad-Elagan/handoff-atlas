import { MECHANISM_LABEL, MechanismKey } from "@/lib/cdfs";

const ORDER: MechanismKey[] = [
  "clarity",
  "fit_alliance",
  "emotional_avoidance",
  "executive_function",
  "practical_barrier",
  "hope_expectancy",
  "relapse_warning",
];

// Short, single-word labels per spec — Clarity, Fit, Avoidance, Executive, Practical, Hope, Relapse.
const SHORT_LABEL: Record<MechanismKey, [string, string?]> = {
  clarity: ["Clarity"],
  fit_alliance: ["Fit"],
  emotional_avoidance: ["Avoidance"],
  executive_function: ["Executive"],
  practical_barrier: ["Practical"],
  hope_expectancy: ["Hope"],
  relapse_warning: ["Relapse"],
};

interface Props {
  mechanisms: Partial<Record<MechanismKey, number>>; // 0..4
  primary?: MechanismKey | null;
  secondary?: MechanismKey | null;
  /** Optional max width in px. Component is fully responsive via viewBox. */
  size?: number;
  showLabels?: boolean;
  compact?: boolean;
  /** Show color/role legend below the chart. */
  showLegend?: boolean;
}

/**
 * Radial "Risk Fingerprint" — segmented polar chart of mechanism friction.
 * Each mechanism is a wedge whose radius scales with its friction value (0..4).
 * Responsive: scales to its container; labels never clip thanks to padded viewBox.
 */
export function RiskFingerprint({
  mechanisms,
  primary,
  secondary,
  size,
  showLabels = true,
  compact = false,
  showLegend = true,
}: Props) {
  // Use a coordinate space that bakes in label padding so SVG never clips.
  // The chart proper lives in the center; labels render in the padded margin.
  const VB = 400; // viewBox edge length
  const cx = VB / 2;
  const cy = VB / 2;
  const labelPad = compact ? 56 : 64;
  const rMax = VB / 2 - labelPad;
  const rMin = rMax * 0.2;
  const n = ORDER.length;
  const gap = 0.04; // radians

  const segs = ORDER.map((key, i) => {
    const raw = mechanisms[key];
    const v = Number.isFinite(raw) ? (raw as number) : 0;
    const ratio = Math.max(0, Math.min(1, v / 4));
    const r = rMin + (rMax - rMin) * ratio;
    const a0 = (i / n) * Math.PI * 2 - Math.PI / 2 + gap / 2;
    const a1 = ((i + 1) / n) * Math.PI * 2 - Math.PI / 2 - gap / 2;
    return { key, v, r, a0, a1 };
  });

  function arcPath(a0: number, a1: number, r0: number, r1: number) {
    const x0o = cx + r1 * Math.cos(a0);
    const y0o = cy + r1 * Math.sin(a0);
    const x1o = cx + r1 * Math.cos(a1);
    const y1o = cy + r1 * Math.sin(a1);
    const x0i = cx + r0 * Math.cos(a1);
    const y0i = cy + r0 * Math.sin(a1);
    const x1i = cx + r0 * Math.cos(a0);
    const y1i = cy + r0 * Math.sin(a0);
    const large = a1 - a0 > Math.PI ? 1 : 0;
    return [
      `M ${x0o} ${y0o}`,
      `A ${r1} ${r1} 0 ${large} 1 ${x1o} ${y1o}`,
      `L ${x0i} ${y0i}`,
      `A ${r0} ${r0} 0 ${large} 0 ${x1i} ${y1i}`,
      "Z",
    ].join(" ");
  }

  function color(v: number, isPrimary: boolean, isSecondary: boolean) {
    if (isPrimary) return "#0c4a6e";
    if (isSecondary) return "#0ea5e9";
    if (v >= 2.6) return "#fb7185";
    if (v >= 1.6) return "#fbbf24";
    return "#34d399";
  }

  const wrapperStyle = size ? { maxWidth: size } : undefined;

  return (
    <div className="w-full mx-auto" style={wrapperStyle}>
      <svg
        viewBox={`0 0 ${VB} ${VB}`}
        preserveAspectRatio="xMidYMid meet"
        className="block w-full h-auto"
        role="img"
        aria-label={`Care-continuity risk fingerprint. Primary mechanism: ${
          primary ? MECHANISM_LABEL[primary] : "none"
        }. Secondary mechanism: ${secondary ? MECHANISM_LABEL[secondary] : "none"}.`}
      >
        <defs>
          <radialGradient id="rf-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* glow + concentric rings */}
        <circle cx={cx} cy={cy} r={rMax + 6} fill="url(#rf-glow)" />
        {[0.25, 0.5, 0.75, 1].map((t) => (
          <circle
            key={t}
            cx={cx}
            cy={cy}
            r={rMin + (rMax - rMin) * t}
            fill="none"
            stroke="#e2e8f0"
            strokeDasharray={t === 1 ? "0" : "2 3"}
            strokeWidth={t === 1 ? 1 : 0.8}
          />
        ))}

        {/* radial spokes */}
        {segs.map((s, i) => {
          const a = (i / n) * Math.PI * 2 - Math.PI / 2;
          return (
            <line
              key={i}
              x1={cx + rMin * Math.cos(a)}
              y1={cy + rMin * Math.sin(a)}
              x2={cx + rMax * Math.cos(a)}
              y2={cy + rMax * Math.sin(a)}
              stroke="#e2e8f0"
              strokeWidth={0.8}
            />
          );
        })}

        {/* wedges */}
        {segs.map((s) => {
          const isP = s.key === primary;
          const isS = s.key === secondary;
          const fill = color(s.v, isP, isS);
          return (
            <path
              key={s.key}
              d={arcPath(s.a0, s.a1, rMin, s.r)}
              fill={fill}
              fillOpacity={isP ? 0.95 : isS ? 0.78 : 0.6}
              stroke={isP ? "#0c4a6e" : "transparent"}
              strokeWidth={isP ? 1.5 : 0}
            />
          );
        })}

        {/* center label */}
        <circle cx={cx} cy={cy} r={rMin - 4} fill="white" stroke="#e2e8f0" />
        <text
          x={cx}
          y={cy - 6}
          textAnchor="middle"
          fontSize="11"
          fill="#64748b"
          fontFamily="ui-sans-serif, system-ui"
          letterSpacing="0.16em"
        >
          PRIMARY
        </text>
        <text
          x={cx}
          y={cy + 10}
          textAnchor="middle"
          fontSize="14"
          fill="#0f172a"
          fontWeight={700}
          fontFamily="ui-sans-serif, system-ui"
        >
          {primary
            ? SHORT_LABEL[primary][0] +
              (SHORT_LABEL[primary][1] ? " " + SHORT_LABEL[primary][1] : "")
            : "—"}
        </text>

        {/* outer labels — two-line when label has a second word */}
        {showLabels &&
          segs.map((s, i) => {
            const mid = (s.a0 + s.a1) / 2;
            const lr = rMax + 18;
            const x = cx + lr * Math.cos(mid);
            const y = cy + lr * Math.sin(mid);
            const cosM = Math.cos(mid);
            const anchor: "start" | "end" | "middle" =
              cosM > 0.35 ? "start" : cosM < -0.35 ? "end" : "middle";
            const [l1, l2] = SHORT_LABEL[s.key];
            const isP = s.key === primary;
            const isS = s.key === secondary;
            const fill = isP ? "#0c4a6e" : isS ? "#075985" : "#475569";
            const weight = isP ? 700 : isS ? 600 : 500;
            return (
              <text
                key={`l-${i}`}
                x={x}
                y={y}
                fontSize={13}
                textAnchor={anchor}
                dominantBaseline="middle"
                fill={fill}
                fontWeight={weight}
                fontFamily="ui-sans-serif, system-ui"
              >
                <tspan x={x} dy={l2 ? "-0.45em" : "0.35em"}>
                  {l1}
                </tspan>
                {l2 && (
                  <tspan x={x} dy="1.1em">
                    {l2}
                  </tspan>
                )}
              </text>
            );
          })}
      </svg>

      {showLegend && (
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1.5 text-[11px] text-slate-600 px-1">
          <LegendDot color="#0c4a6e" label="Primary mechanism" />
          <LegendDot color="#0ea5e9" label="Secondary mechanism" />
          <LegendDot color="#fb7185" label="High friction (≥ 2.6)" />
          <LegendDot color="#fbbf24" label="Moderate (1.6–2.5)" />
          <LegendDot color="#34d399" label="Low (< 1.6)" />
          <LegendDot label="Wedge length = friction (0–4)" color="#cbd5e1" />
        </div>
      )}

      {/* SR-only: full mechanism labels for accessibility */}
      <span className="sr-only">
        Risk fingerprint visualization. Primary mechanism:{" "}
        {primary ? MECHANISM_LABEL[primary] : "none"}. Secondary mechanism:{" "}
        {secondary ? MECHANISM_LABEL[secondary] : "none"}. Friction scores:{" "}
        {ORDER.map((k) => `${MECHANISM_LABEL[k]}: ${(mechanisms[k] ?? 0).toFixed(1)} of 4. `)}
      </span>
    </div>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-1.5 min-w-0">
      <span
        className="inline-block h-2 w-2 rounded-full shrink-0 ring-1 ring-white"
        style={{ background: color }}
      />
      <span className="leading-snug">{label}</span>
    </div>
  );
}
