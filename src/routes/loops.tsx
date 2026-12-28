import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { mechanisms } from "@/lib/atlas-data";
import { loopTemplates } from "@/lib/content/loop-templates";
import { loopTimeSeries } from "@/lib/extra-data";
import { EducationalOnlyBadge } from "@/components/FalsificationCard";
import { copyText, exportJson, lsGet, lsSet, LS_KEYS } from "@/lib/local-store";

export const Route = createFileRoute("/loops")({
  head: () => ({
    meta: [
      { title: "Symptom Loop Builder — Open Mechanism Lab" },
      {
        name: "description",
        content: "Build mechanism-based causal loops with educational dynamic-systems framing.",
      },
    ],
  }),
  component: LoopsPage,
});

interface LNode {
  id: string;
  label: string;
  x: number;
  y: number;
  tag?: "relief" | "impair";
  activation: number;
}
interface LEdge {
  from: string;
  to: string;
  strength: number;
  label?: string;
}

const seedNodes: LNode[] = [
  { id: "n1", label: "Social-eval threat", x: 130, y: 80, activation: 0.45 },
  { id: "n2", label: "Anticipatory anxiety", x: 360, y: 80, activation: 0.62 },
  { id: "n3", label: "Avoidance", x: 590, y: 100, activation: 0.71 },
  { id: "n4", label: "Temporary relief", x: 660, y: 240, tag: "relief", activation: 0.55 },
  { id: "n5", label: "Missed obligations", x: 440, y: 340, tag: "impair", activation: 0.48 },
  { id: "n6", label: "Shame", x: 230, y: 330, activation: 0.42 },
  { id: "n7", label: "↑ Threat sensitivity", x: 70, y: 220, activation: 0.6 },
];
const seedEdges: LEdge[] = [
  { from: "n1", to: "n2", strength: 0.7, label: "amplifies" },
  { from: "n2", to: "n3", strength: 0.8, label: "maintains" },
  { from: "n3", to: "n4", strength: 0.6, label: "relief" },
  { from: "n4", to: "n5", strength: 0.5, label: "long-term cost" },
  { from: "n5", to: "n6", strength: 0.7, label: "amplifies" },
  { from: "n6", to: "n7", strength: 0.6, label: "feedback" },
  { from: "n7", to: "n1", strength: 0.85, label: "closes loop" },
];

export default function LoopsPage() {
  return <LoopsBody />;
}

function LoopsBody() {
  const [nodes, setNodes] = useState<LNode[]>(seedNodes);
  const [edges, setEdges] = useState<LEdge[]>(seedEdges);
  const [submitted, setSubmitted] = useState(false);
  const [exportNote, setExportNote] = useState("");
  const [selectedEdge, setSelectedEdge] = useState<number | null>(0);
  const [step, setStep] = useState(0);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const dragRef = useRef<{ id: string; dx: number; dy: number } | null>(null);

  useEffect(() => {
    const draft = lsGet<{ nodes?: LNode[]; edges?: LEdge[] } | null>(LS_KEYS.loopDraft, null);
    if (draft?.nodes?.length && draft.edges) {
      setNodes(draft.nodes);
      setEdges(draft.edges);
      setSubmitted(true);
    }
  }, []);

  const loopPayload = () => ({ nodes, edges, savedAt: new Date().toISOString() });

  const saveLocally = () => {
    lsSet(LS_KEYS.loopDraft, loopPayload());
    setSubmitted(true);
    setExportNote("");
  };

  const loadTemplate = (templateId: string) => {
    const t = loopTemplates.find((x) => x.id === templateId);
    if (!t) return;
    setNodes(
      t.nodes.map((n, i) => ({
        id: n.id,
        label: n.label,
        x: 120 + (i % 4) * 150,
        y: 80 + Math.floor(i / 4) * 100,
        tag: n.tag,
        activation: 0.5,
      })),
    );
    setEdges(t.edges.map((e) => ({ ...e })));
    setSubmitted(false);
  };

  const addMechanism = (name: string) => {
    setNodes((prev) => [
      ...prev,
      {
        id: `n${prev.length + 1}`,
        label: name,
        x: 220 + Math.random() * 360,
        y: 160 + Math.random() * 180,
        activation: 0.3 + Math.random() * 0.3,
      },
    ]);
  };

  const toSvg = (e: React.PointerEvent) => {
    const svg = svgRef.current!;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    return pt.matrixTransform(svg.getScreenCTM()!.inverse());
  };
  const onDown = (id: string) => (e: React.PointerEvent<SVGGElement>) => {
    (e.target as Element).setPointerCapture?.(e.pointerId);
    const p = toSvg(e);
    const n = nodes.find((x) => x.id === id)!;
    dragRef.current = { id, dx: p.x - n.x, dy: p.y - n.y };
  };
  const onMove = (e: React.PointerEvent) => {
    if (!dragRef.current) return;
    const p = toSvg(e);
    const { id, dx, dy } = dragRef.current;
    setNodes((prev) =>
      prev.map((n) =>
        n.id === id
          ? {
              ...n,
              x: Math.max(60, Math.min(720, p.x - dx)),
              y: Math.max(40, Math.min(400, p.y - dy)),
            }
          : n,
      ),
    );
  };
  const onUp = () => {
    dragRef.current = null;
  };

  // pseudo-activation propagation when "step" advances
  const liveNodes = useMemo(() => {
    let state = Object.fromEntries(nodes.map((n) => [n.id, n.activation]));
    for (let i = 0; i < step; i++) {
      const next: Record<string, number> = { ...state };
      for (const e of edges) {
        const inc = (state[e.from] ?? 0) * e.strength * 0.3;
        next[e.to] = Math.max(0, Math.min(1, (next[e.to] ?? 0) * 0.9 + inc));
      }
      state = next;
    }
    return nodes.map((n) => ({ ...n, activation: state[n.id] }));
  }, [nodes, edges, step]);

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <div className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground">
          <span>§ 04 · Loops</span>
          <EducationalOnlyBadge />
        </div>
        <h1 className="font-serif text-5xl text-ink">Symptom Loop Builder</h1>
        <p className="text-foreground/75 max-w-2xl">
          Sketch the causal architecture of a clinical pattern. Mark which links bring short-term
          relief and which produce long-term impairment.
        </p>
        <div className="text-xs text-foreground/70 italic max-w-2xl">
          Example dynamic loop: social-evaluative threat → anticipatory anxiety → avoidance →
          temporary relief → missed obligations → shame → ↑ threat sensitivity.
        </div>
      </header>

      <div className="grid lg:grid-cols-[260px_1fr] gap-6">
        <aside className="border hairline bg-card p-4 space-y-4">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wide text-muted-foreground mb-2">
              Loop templates ({loopTemplates.length})
            </div>
            <select
              className="form-input text-xs mb-3"
              defaultValue=""
              onChange={(e) => e.target.value && loadTemplate(e.target.value)}
            >
              <option value="">Load a template…</option>
              {loopTemplates.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
            <div className="text-[10px] font-mono uppercase tracking-wide text-muted-foreground mb-2">
              Mechanism palette
            </div>
            <div className="space-y-1 max-h-96 overflow-y-auto">
              {mechanisms.map((m) => (
                <button
                  key={m.id}
                  onClick={() => addMechanism(m.name)}
                  className="w-full text-left text-xs px-2 py-1.5 border hairline hover:border-ink hover:bg-paper transition-colors flex items-center justify-between group"
                >
                  <span>{m.name}</span>
                  <span className="font-mono text-[10px] text-muted-foreground group-hover:text-indigo">
                    +
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="border-t hairline pt-3 space-y-3">
            <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground">
              Time-step simulation
            </div>
            <div className="flex items-center justify-between font-mono text-xs">
              <span>
                t = <span className="text-indigo tabular-nums">{step}</span>
              </span>
              <div className="flex gap-1">
                <button
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  className="border hairline px-2 py-0.5 hover:border-ink"
                >
                  −
                </button>
                <button
                  onClick={() => setStep((s) => Math.min(12, s + 1))}
                  className="border hairline px-2 py-0.5 hover:border-ink"
                >
                  +
                </button>
                <button
                  onClick={() => setStep(0)}
                  className="border hairline px-2 py-0.5 hover:border-ink"
                >
                  reset
                </button>
              </div>
            </div>
            <input
              type="range"
              min={0}
              max={12}
              step={1}
              value={step}
              onChange={(e) => setStep(Number(e.target.value))}
              className="w-full accent-indigo"
            />

            <div className="border-t hairline pt-3 space-y-1.5">
              <button
                type="button"
                onClick={() => {
                  exportJson("oml-loop-draft.json", loopPayload());
                  setExportNote("JSON file downloaded.");
                }}
                className="w-full text-left text-xs px-2 py-1.5 border hairline hover:border-ink"
              >
                Export JSON file
              </button>
              <button
                type="button"
                onClick={() => {
                  copyText(JSON.stringify(loopPayload(), null, 2));
                  setExportNote("Copied to clipboard.");
                }}
                className="w-full text-left text-xs px-2 py-1.5 border hairline hover:border-ink"
              >
                Copy JSON to clipboard
              </button>
              <button
                type="button"
                onClick={saveLocally}
                className="mt-1 w-full bg-ink text-paper text-xs uppercase tracking-wide py-2 hover:bg-indigo"
              >
                Save draft locally
              </button>
              {submitted && (
                <div className="text-[11px] font-mono text-teal mt-1">
                  ✓ Loop draft saved in this browser
                </div>
              )}
              {exportNote && (
                <div className="text-[11px] font-mono text-muted-foreground">{exportNote}</div>
              )}
            </div>
          </div>

          <div className="border-t hairline pt-3">
            <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground mb-2">
              Edge weights
            </div>
            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {edges.map((e, i) => {
                const a = nodes.find((n) => n.id === e.from)?.label ?? e.from;
                const b = nodes.find((n) => n.id === e.to)?.label ?? e.to;
                const sel = selectedEdge === i;
                return (
                  <div
                    key={i}
                    onClick={() => setSelectedEdge(i)}
                    className={`border px-2 py-1.5 cursor-pointer ${sel ? "border-ink bg-paper" : "hairline"}`}
                  >
                    <div className="text-[10px] font-mono text-muted-foreground flex justify-between">
                      <span className="truncate">
                        {a} → {b}
                      </span>
                      <span className="tabular-nums">{e.strength.toFixed(2)}</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={e.strength}
                      onChange={(ev) =>
                        setEdges((prev) =>
                          prev.map((x, j) =>
                            j === i ? { ...x, strength: Number(ev.target.value) } : x,
                          ),
                        )
                      }
                      className="w-full accent-indigo"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </aside>

        <div className="space-y-4">
          <div className="border hairline bg-paper grid-bg overflow-hidden relative">
            <div className="absolute top-2 left-3 text-[9px] font-mono uppercase tracking-widest text-muted-foreground z-10 pointer-events-none">
              Fig. 2 · Loop sandbox · drag nodes · adjust weights · step time
            </div>
            <svg
              ref={svgRef}
              viewBox="0 0 780 440"
              className="w-full h-[460px] select-none touch-none"
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerLeave={onUp}
            >
              <defs>
                <marker
                  id="arrow"
                  viewBox="0 0 10 10"
                  refX="9"
                  refY="5"
                  markerWidth="7"
                  markerHeight="7"
                  orient="auto"
                >
                  <path d="M0,0 L10,5 L0,10 z" fill="currentColor" className="text-indigo" />
                </marker>
                <marker
                  id="arrow-relief"
                  viewBox="0 0 10 10"
                  refX="9"
                  refY="5"
                  markerWidth="7"
                  markerHeight="7"
                  orient="auto"
                >
                  <path d="M0,0 L10,5 L0,10 z" fill="currentColor" className="text-teal" />
                </marker>
                <marker
                  id="arrow-impair"
                  viewBox="0 0 10 10"
                  refX="9"
                  refY="5"
                  markerWidth="7"
                  markerHeight="7"
                  orient="auto"
                >
                  <path d="M0,0 L10,5 L0,10 z" fill="currentColor" className="text-rust" />
                </marker>
              </defs>
              {edges.map((e, i) => {
                const a = liveNodes.find((n) => n.id === e.from)!;
                const b = liveNodes.find((n) => n.id === e.to)!;
                if (!a || !b) return null;
                const mx = (a.x + b.x) / 2,
                  my = (a.y + b.y) / 2 - 20;
                const isRelief = b.tag === "relief";
                const isImpair = b.tag === "impair";
                const color = isRelief ? "text-teal" : isImpair ? "text-rust" : "text-indigo";
                const marker = isRelief
                  ? "url(#arrow-relief)"
                  : isImpair
                    ? "url(#arrow-impair)"
                    : "url(#arrow)";
                const sel = selectedEdge === i;
                return (
                  <g key={i} onClick={() => setSelectedEdge(i)} className="cursor-pointer">
                    <path
                      d={`M${a.x},${a.y} Q${mx},${my} ${b.x},${b.y}`}
                      stroke="transparent"
                      strokeWidth={14}
                      fill="none"
                    />
                    <path
                      d={`M${a.x},${a.y} Q${mx},${my} ${b.x},${b.y}`}
                      stroke="currentColor"
                      className={color}
                      strokeWidth={1 + e.strength * 2.2}
                      fill="none"
                      markerEnd={marker}
                      opacity={0.55 + e.strength * 0.45}
                      strokeDasharray={sel ? undefined : undefined}
                    />
                    {e.label && (
                      <g>
                        <rect
                          x={mx - 36}
                          y={my - 9}
                          width={72}
                          height={14}
                          rx={2}
                          className="fill-paper stroke-ink/15"
                          strokeWidth={0.5}
                          opacity={sel ? 1 : 0.85}
                        />
                        <text
                          x={mx}
                          y={my + 1}
                          textAnchor="middle"
                          fontSize="8.5"
                          fontFamily="JetBrains Mono"
                          className={`${color} uppercase tracking-wider`}
                        >
                          {e.label} · {e.strength.toFixed(2)}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
              {liveNodes.map((n) => {
                const color =
                  n.tag === "relief" ? "text-teal" : n.tag === "impair" ? "text-rust" : "text-ink";
                return (
                  <g
                    key={n.id}
                    onPointerDown={onDown(n.id)}
                    className="cursor-grab active:cursor-grabbing"
                  >
                    {/* activation halo */}
                    <rect
                      x={n.x - 74}
                      y={n.y - 22}
                      width={148}
                      height={44}
                      rx={3}
                      className="fill-indigo/[0.08]"
                      opacity={n.activation}
                    />
                    <rect
                      x={n.x - 70}
                      y={n.y - 18}
                      width={140}
                      height={36}
                      rx={2}
                      fill="white"
                      stroke="currentColor"
                      className={color}
                      strokeWidth={n.tag ? 1.6 : 1.1}
                    />
                    <text
                      x={n.x}
                      y={n.y - 1}
                      textAnchor="middle"
                      fontSize="11"
                      fontFamily="Inter, sans-serif"
                      className="fill-ink"
                      style={{ pointerEvents: "none" }}
                    >
                      {n.label.length > 22 ? n.label.slice(0, 20) + "…" : n.label}
                    </text>
                    {/* activation bar */}
                    <rect x={n.x - 60} y={n.y + 6} width={120} height={3} className="fill-ink/10" />
                    <rect
                      x={n.x - 60}
                      y={n.y + 6}
                      width={120 * n.activation}
                      height={3}
                      className="fill-indigo"
                    />
                    <text
                      x={n.x + 64}
                      y={n.y + 10}
                      textAnchor="end"
                      fontSize="7.5"
                      fontFamily="JetBrains Mono"
                      className="fill-muted-foreground"
                      style={{ pointerEvents: "none" }}
                    >
                      a={n.activation.toFixed(2)}
                    </text>
                    {n.tag && (
                      <text
                        x={n.x}
                        y={n.y + 30}
                        textAnchor="middle"
                        fontSize="8"
                        fontFamily="JetBrains Mono"
                        className={n.tag === "relief" ? "fill-teal" : "fill-rust"}
                        style={{ pointerEvents: "none" }}
                      >
                        {n.tag === "relief" ? "short-term relief" : "long-term impairment"}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
            <div className="absolute bottom-2 right-3 text-[9px] font-mono uppercase tracking-widest text-muted-foreground pointer-events-none">
              drag nodes · click edges · slide weights
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="border hairline bg-card p-5">
              <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground mb-2">
                § Loop legend
              </div>
              <ul className="text-sm space-y-1.5">
                <li className="flex items-center gap-2">
                  <span className="w-3 h-3 border border-teal bg-paper" /> short-term relief edge
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-3 h-3 border border-rust bg-paper" /> long-term impairment edge
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-3 h-3 border border-ink bg-paper" /> standard mechanism node
                </li>
              </ul>
            </div>

            <div className="border hairline bg-card p-5">
              <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-indigo mb-2">
                § Computational translation
              </div>
              <p className="text-sm leading-relaxed">
                This loop can be represented as a time-based mechanism graph where each node changes
                based on incoming weighted edges. Short-term-relief edges produce immediate
                negative-reinforcement gains; long-term-impairment edges accumulate cost across
                iterations.
              </p>
              <p className="mt-2 text-xs text-muted-foreground italic">
                The goal is educational modeling, not clinical prediction.
              </p>
              <pre className="mt-3 bg-ink text-paper text-[11px] p-3 overflow-x-auto font-mono">{`x_{t+1} = σ( Σ wᵢⱼ · xⱼ,t ) + ε
relief_gain  ←  edges tagged "relief"
cost         ←  edges tagged "impairment"`}</pre>
            </div>
          </div>

          {/* Time-step preview */}
          <div className="border hairline bg-card p-5">
            <div className="flex items-baseline justify-between border-b hairline pb-2 mb-3">
              <div className="text-[10px] font-mono uppercase tracking-wide text-muted-foreground">
                § Time-step simulation (illustrative)
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber">
                educational model only
              </span>
            </div>
            <TimeSeriesChart />
            <div className="mt-3 text-[11px] font-mono text-muted-foreground">
              Short-term relief peaks at t≈2, then decays; long-term impairment accumulates and
              overtakes relief by t≈4. This is an illustrative trajectory — not a clinical
              prediction.
            </div>
          </div>

          {/* From Formulation to Model */}
          <div className="border hairline bg-card p-5">
            <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground mb-2">
              § From formulation to model
            </div>
            <p className="text-sm text-foreground/85 leading-relaxed">
              This loop can be represented as a time-indexed mechanism graph. Nodes represent
              psychological or neuropsychological processes, edges represent directional influence,
              and weights represent educational hypotheses. This is not clinical prediction.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TimeSeriesChart() {
  const W = 700,
    H = 200,
    pad = 24;
  const xs = loopTimeSeries.map((d) => d.t);
  const series = [
    { key: "threat", color: "stroke-rust", label: "social-evaluative threat" },
    { key: "anxiety", color: "stroke-amber", label: "anticipatory anxiety" },
    { key: "avoidance", color: "stroke-indigo", label: "avoidance" },
    { key: "relief", color: "stroke-teal", label: "short-term relief" },
    { key: "impair", color: "stroke-ink", label: "long-term impairment" },
  ] as const;
  const xScale = (t: number) => pad + (t / Math.max(...xs)) * (W - pad * 2);
  const yScale = (v: number) => H - pad - v * (H - pad * 2);

  return (
    <div className="space-y-2 overflow-x-auto">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-[200px]">
        {/* axes */}
        <line x1={pad} y1={H - pad} x2={W - pad} y2={H - pad} className="stroke-ink/30" />
        <line x1={pad} y1={pad} x2={pad} y2={H - pad} className="stroke-ink/30" />
        {series.map((s) => {
          const d = loopTimeSeries
            .map((p, i) => `${i === 0 ? "M" : "L"}${xScale(p.t)},${yScale(p[s.key])}`)
            .join(" ");
          return <path key={s.key} d={d} fill="none" strokeWidth={1.6} className={s.color} />;
        })}
        {/* x labels */}
        {loopTimeSeries.map((p) => (
          <text
            key={p.t}
            x={xScale(p.t)}
            y={H - pad + 12}
            textAnchor="middle"
            fontSize="9"
            fontFamily="JetBrains Mono"
            className="fill-muted-foreground"
          >
            t{p.t}
          </text>
        ))}
      </svg>
      <div className="flex flex-wrap gap-3 text-[10px] font-mono">
        {series.map((s) => (
          <span key={s.key} className="flex items-center gap-1.5">
            <span className={`inline-block w-3 h-0.5 ${s.color.replace("stroke-", "bg-")}`} />
            {s.label}
          </span>
        ))}
      </div>
    </div>
  );
}
