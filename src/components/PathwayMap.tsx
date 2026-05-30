import { STAGES, StageKey } from "@/lib/cdfs";

export interface PathwayStageDatum {
  key: StageKey;
  count?: number;
  risk?: number; // 0-100 average risk for this stage
  highlight?: boolean;
}

interface Props {
  data?: PathwayStageDatum[];
  activeStage?: StageKey | null;
  onStageClick?: (s: StageKey | null) => void;
  compact?: boolean;
  showLegend?: boolean;
  /**
   * decorative = animated pulses, no metrics shown, no click handlers
   */
  decorative?: boolean;
  className?: string;
}

function riskTone(r?: number) {
  if (r === undefined) return { ring: "#cbd5e1", fill: "#f8fafc", dot: "#94a3b8" };
  if (r < 35) return { ring: "#10b981", fill: "#ecfdf5", dot: "#10b981" };
  if (r < 65) return { ring: "#f59e0b", fill: "#fffbeb", dot: "#f59e0b" };
  return { ring: "#e11d48", fill: "#fff1f2", dot: "#e11d48" };
}

/**
 * Horizontal connected pathway: Pre-clinical → Counseling → Active → Referral → Post.
 * Renders an SVG with nodes, connecting line, optional risk pulses + counts.
 */
export function PathwayMap({
  data,
  activeStage,
  onStageClick,
  compact = false,
  showLegend = false,
  decorative = false,
  className,
}: Props) {
  const W = 1000;
  const H = compact ? 110 : 160;
  const padX = 60;
  const nodeR = compact ? 16 : 22;
  const lineY = H / 2;
  const step = (W - padX * 2) / (STAGES.length - 1);

  const byKey = new Map((data ?? []).map((d) => [d.key, d]));

  return (
    <div className={className}>
      <svg
        viewBox={`0 0 ${W} ${H + (compact ? 28 : 56)}`}
        className="w-full h-auto"
        role="img"
        aria-label="Care pathway map"
      >
        <defs>
          <linearGradient id="pm-line" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#7dd3fc" />
            <stop offset="50%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
          <radialGradient id="pm-pulse" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* connecting baseline */}
        <line
          x1={padX}
          y1={lineY}
          x2={W - padX}
          y2={lineY}
          stroke="url(#pm-line)"
          strokeWidth={compact ? 2 : 2.5}
          strokeLinecap="round"
        />

        {/* friction wedge between Active → Referral and Referral → Post */}
        {!decorative &&
          [2, 3].map((i) => {
            const x = padX + step * i + step / 2;
            return (
              <g key={`fr-${i}`} opacity={0.7}>
                <line
                  x1={x}
                  y1={lineY - 10}
                  x2={x}
                  y2={lineY + 10}
                  stroke="#f59e0b"
                  strokeWidth={1}
                  strokeDasharray="2 3"
                />
                <text
                  x={x}
                  y={lineY - 14}
                  fontSize="9"
                  textAnchor="middle"
                  fill="#b45309"
                  fontFamily="ui-sans-serif, system-ui"
                >
                  friction
                </text>
              </g>
            );
          })}

        {STAGES.map((s, i) => {
          const x = padX + step * i;
          const d = byKey.get(s.key);
          const tone = riskTone(d?.risk);
          const isActive = activeStage === s.key || d?.highlight;
          const clickable = !decorative && !!onStageClick;
          return (
            <g
              key={s.key}
              style={{ cursor: clickable ? "pointer" : "default" }}
              onClick={
                clickable ? () => onStageClick?.(activeStage === s.key ? null : s.key) : undefined
              }
            >
              {/* pulse */}
              {(decorative || isActive) && (
                <circle
                  cx={x}
                  cy={lineY}
                  r={nodeR + 18}
                  fill="url(#pm-pulse)"
                  opacity={isActive ? 0.9 : 0.5}
                >
                  <animate
                    attributeName="r"
                    values={`${nodeR + 6};${nodeR + 22};${nodeR + 6}`}
                    dur="3.2s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.55;0;0.55"
                    dur="3.2s"
                    repeatCount="indefinite"
                  />
                </circle>
              )}

              <circle
                cx={x}
                cy={lineY}
                r={nodeR}
                fill={tone.fill}
                stroke={isActive ? "#0c4a6e" : tone.ring}
                strokeWidth={isActive ? 3 : 2}
              />
              <circle cx={x} cy={lineY} r={4} fill={tone.dot} />

              {/* count chip */}
              {!decorative && d?.count !== undefined && (
                <g>
                  <circle cx={x + nodeR - 2} cy={lineY - nodeR + 2} r={9} fill="#0f172a" />
                  <text
                    x={x + nodeR - 2}
                    y={lineY - nodeR + 5}
                    textAnchor="middle"
                    fontSize="10"
                    fill="white"
                    fontFamily="ui-sans-serif, system-ui"
                    fontWeight={600}
                  >
                    {d.count}
                  </text>
                </g>
              )}

              <text
                x={x}
                y={lineY + nodeR + (compact ? 16 : 22)}
                textAnchor="middle"
                fontSize={compact ? 10 : 11}
                fill="#0f172a"
                fontFamily="ui-sans-serif, system-ui"
                fontWeight={isActive ? 700 : 600}
              >
                {s.short}
              </text>
              {!compact && d?.risk !== undefined && (
                <text
                  x={x}
                  y={lineY + nodeR + 36}
                  textAnchor="middle"
                  fontSize="10"
                  fill="#475569"
                  fontFamily="ui-sans-serif, system-ui"
                >
                  avg risk {d.risk}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {showLegend && (
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3 text-[10px] text-slate-500">
          <LegendDot color="#10b981" label="Low" />
          <LegendDot color="#f59e0b" label="Moderate" />
          <LegendDot color="#e11d48" label="High" />
          <span className="text-slate-400">·</span>
          <span>Dashed lines mark high-risk transitions</span>
        </div>
      )}
    </div>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="inline-block h-2 w-2 rounded-full" style={{ background: color }} />
      {label}
    </span>
  );
}
