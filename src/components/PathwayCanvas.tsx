import { useState } from "react";
import { STAGES, StageKey } from "@/lib/cdfs";

export interface PathwayCanvasDatum {
  key: StageKey;
  count?: number;
  risk?: number;
}

interface Props {
  data?: PathwayCanvasDatum[];
  activeStage?: StageKey | null;
  onStageClick?: (s: StageKey | null) => void;
  /** decorative = animated only, no metrics */
  decorative?: boolean;
  /** Optional caption overlay (used by hero) */
  overlayCaption?: React.ReactNode;
  className?: string;
}

const STAGE_BLURBS: Record<StageKey, string> = {
  pre_clinical: "A person is considering support but has not yet engaged.",
  counseling: "Early counseling contact — alliance and clarity decide if it continues.",
  active_clinical: "In active care. Friction here predicts mid-treatment dropout.",
  referral_transition: "Handoff between providers — the silent dropout zone.",
  post_clinical: "After discharge. Relapse warning signs and avoidance re-emerge.",
};

const FRICTION_BRIDGES: Array<{ from: number; to: number; label: string }> = [
  { from: 2, to: 3, label: "Handoff friction" },
  { from: 3, to: 4, label: "Discharge gap" },
];

function riskTone(r?: number) {
  if (r === undefined) return { ring: "#cbd5e1", fill: "#ffffff", dot: "#94a3b8" };
  if (r < 35) return { ring: "oklch(0.7 0.14 175)", fill: "#ecfdf5", dot: "oklch(0.55 0.14 175)" };
  if (r < 65) return { ring: "oklch(0.78 0.16 75)", fill: "#fffbeb", dot: "oklch(0.62 0.16 75)" };
  return { ring: "oklch(0.62 0.22 25)", fill: "#fff1f2", dot: "oklch(0.55 0.22 25)" };
}

/**
 * The Pathway Canvas — signature visual of ContinuityIQ-DT.
 * Renders the full care continuum as connected nodes, handoff bridges,
 * and friction markers, with hover-revealed plain-language captions.
 */
export function PathwayCanvas({
  data,
  activeStage,
  onStageClick,
  decorative = false,
  overlayCaption,
  className,
}: Props) {
  const [hover, setHover] = useState<StageKey | null>(null);

  const W = 1100;
  const H = 260;
  const padX = 80;
  const baseY = H / 2 + 20;
  const nodeR = 26;
  const step = (W - padX * 2) / (STAGES.length - 1);
  const byKey = new Map((data ?? []).map((d) => [d.key, d]));

  const focused = (hover ?? activeStage) as StageKey | null;
  const focusedBlurb = focused ? STAGE_BLURBS[focused] : null;
  const focusedLabel = focused ? STAGES.find((s) => s.key === focused)?.label : null;

  return (
    <div className={"relative " + (className ?? "")}>
      {/* dotted canvas grid background */}
      <div
        className="absolute inset-0 -z-10 rounded-2xl opacity-[0.5]"
        style={{
          backgroundImage: "radial-gradient(oklch(0.85 0.012 250) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
        aria-hidden
      />

      <svg
        viewBox={`0 0 ${W} ${H + 40}`}
        className="w-full h-auto block"
        role={!decorative && onStageClick ? "group" : "img"}
        aria-label="Care pathway intelligence canvas"
      >
        <defs>
          <linearGradient id="pc-spine" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="oklch(0.7 0.14 175)" stopOpacity="0.85" />
            <stop offset="50%" stopColor="oklch(0.62 0.18 245)" stopOpacity="0.9" />
            <stop offset="100%" stopColor="oklch(0.5 0.18 280)" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="pc-bridge" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="oklch(0.78 0.16 75)" stopOpacity="0" />
            <stop offset="50%" stopColor="oklch(0.78 0.16 75)" stopOpacity="0.85" />
            <stop offset="100%" stopColor="oklch(0.78 0.16 75)" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="pc-pulse" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="oklch(0.62 0.18 245)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="oklch(0.62 0.18 245)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* spine */}
        <line
          x1={padX}
          y1={baseY}
          x2={W - padX}
          y2={baseY}
          stroke="url(#pc-spine)"
          strokeWidth={2.5}
          strokeLinecap="round"
        />

        {/* handoff bridges */}
        {FRICTION_BRIDGES.map((b, i) => {
          const x0 = padX + step * b.from;
          const x1 = padX + step * b.to;
          const mid = (x0 + x1) / 2;
          const apex = baseY - 56;
          const d = `M ${x0} ${baseY} Q ${mid} ${apex} ${x1} ${baseY}`;
          return (
            <g key={i}>
              <path
                d={d}
                fill="none"
                stroke="url(#pc-bridge)"
                strokeWidth={1.5}
                strokeDasharray="4 4"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  values="0;-16"
                  dur="2.2s"
                  repeatCount="indefinite"
                />
              </path>
              <text
                x={mid}
                y={apex - 6}
                textAnchor="middle"
                fontSize="10"
                fill="oklch(0.55 0.13 75)"
                fontFamily="ui-sans-serif, system-ui"
                fontWeight={600}
                letterSpacing="0.06em"
              >
                {b.label}
              </text>
              <circle cx={mid} cy={apex + 4} r={2.5} fill="oklch(0.62 0.16 75)" />
            </g>
          );
        })}

        {/* nodes */}
        {STAGES.map((s, i) => {
          const x = padX + step * i;
          const d = byKey.get(s.key);
          const safeRisk =
            typeof d?.risk === "number" && Number.isFinite(d.risk) ? d.risk : undefined;
          const tone = riskTone(safeRisk);
          const isActive = activeStage === s.key;
          const isHover = hover === s.key;
          const ringColor = isActive ? "oklch(0.62 0.18 245)" : tone.ring;
          const clickable = !decorative && !!onStageClick;
          // pulse size scales with risk
          const pulseR = nodeR + 14 + (safeRisk ?? 30) * 0.25;
          const toggle = () => onStageClick?.(activeStage === s.key ? null : s.key);
          const nodeLabel =
            `${s.label} stage` +
            (safeRisk !== undefined ? `, average risk ${safeRisk} of 100` : "") +
            (d?.count !== undefined ? `, ${d.count} clients` : "") +
            ". Select to filter cases by this stage.";
          return (
            <g
              key={s.key}
              style={{ cursor: clickable ? "pointer" : "default" }}
              onClick={clickable ? toggle : undefined}
              onKeyDown={
                clickable
                  ? (e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        toggle();
                      }
                    }
                  : undefined
              }
              role={clickable ? "button" : undefined}
              tabIndex={clickable ? 0 : undefined}
              aria-label={clickable ? nodeLabel : undefined}
              aria-pressed={clickable ? isActive : undefined}
              onMouseEnter={() => setHover(s.key)}
              onMouseLeave={() => setHover(null)}
            >
              {(decorative || isActive || isHover) && (
                <circle cx={x} cy={baseY} r={pulseR} fill="url(#pc-pulse)">
                  <animate
                    attributeName="r"
                    values={`${pulseR - 6};${pulseR + 6};${pulseR - 6}`}
                    dur="3.4s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.6;0.1;0.6"
                    dur="3.4s"
                    repeatCount="indefinite"
                  />
                </circle>
              )}
              <circle
                cx={x}
                cy={baseY}
                r={nodeR}
                fill={tone.fill}
                stroke={ringColor}
                strokeWidth={isActive ? 3 : 1.5}
              />
              <circle cx={x} cy={baseY} r={5} fill={tone.dot} />

              {/* count chip */}
              {!decorative && d?.count !== undefined && (
                <g>
                  <circle
                    cx={x + nodeR - 4}
                    cy={baseY - nodeR + 4}
                    r={10}
                    fill="oklch(0.18 0.04 250)"
                  />
                  <text
                    x={x + nodeR - 4}
                    y={baseY - nodeR + 7}
                    textAnchor="middle"
                    fontSize="10"
                    fill="white"
                    fontFamily="ui-sans-serif, system-ui"
                    fontWeight={700}
                  >
                    {d.count}
                  </text>
                </g>
              )}

              {/* stage label */}
              <text
                x={x}
                y={baseY + nodeR + 22}
                textAnchor="middle"
                fontSize="11"
                fill="oklch(0.18 0.04 250)"
                fontFamily="ui-sans-serif, system-ui"
                fontWeight={isActive ? 700 : 600}
                letterSpacing="0.02em"
              >
                {s.short}
              </text>
              {!decorative && safeRisk !== undefined && (
                <text
                  x={x}
                  y={baseY + nodeR + 36}
                  textAnchor="middle"
                  fontSize="10"
                  fill="oklch(0.5 0.03 250)"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  risk {safeRisk}
                </text>
              )}

              {/* index marker above */}
              <text
                x={x}
                y={baseY - nodeR - 14}
                textAnchor="middle"
                fontSize="9"
                fill="oklch(0.55 0.03 250)"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
                letterSpacing="0.16em"
              >
                §{String(i + 1).padStart(2, "0")}
              </text>
            </g>
          );
        })}
      </svg>

      {/* hovered/active blurb */}
      {focusedBlurb && (
        <div className="mx-auto mt-2 max-w-2xl rounded-lg border border-[var(--line-hairline)] bg-white/80 backdrop-blur px-3 py-2 text-center">
          <div className="text-[10px] uppercase tracking-[0.18em] text-[var(--ink-slate)] font-semibold">
            {focusedLabel}
          </div>
          <div className="text-[12px] text-[var(--ink-navy)] mt-0.5">{focusedBlurb}</div>
        </div>
      )}

      {overlayCaption && (
        <div className="pointer-events-none absolute inset-x-0 top-3 flex justify-center">
          {overlayCaption}
        </div>
      )}
    </div>
  );
}
