import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { mechanisms, categories, type Category } from "@/lib/atlas-data";
import { CORE_MECHANISM_IDS, type GraphViewMode } from "@/lib/content/graph-core-mechanisms";
import {
  mechEdges,
  graphLayout,
  edgeColor,
  edgeTextColor,
  edgeKinds,
  falsificationTests,
  competingExplanations,
  evidenceBadges,
  mechanismBadges,
  type EdgeKind,
} from "@/lib/extra-data";
import { FalsificationCard, EducationalOnlyBadge } from "@/components/FalsificationCard";

export const Route = createFileRoute("/graph")({
  head: () => ({
    meta: [
      { title: "Mechanism Graph Explorer — Open Mechanism Lab" },
      {
        name: "description",
        content:
          "Interactive academic knowledge map of clinical and neuropsychological mechanisms.",
      },
    ],
  }),
  component: GraphPage,
});

function GraphPage() {
  const [selected, setSelected] = useState<string>("avoidance-reinforcement");
  const [viewMode, setViewMode] = useState<GraphViewMode>("core");
  const [activeCluster, setActiveCluster] = useState<Category>("Affective");
  const [hovered, setHovered] = useState<string | null>(null);
  const [hoveredEdge, setHoveredEdge] = useState<number | null>(null);
  const [activeKinds, setActiveKinds] = useState<EdgeKind[]>([...edgeKinds]);
  const [positions, setPositions] = useState<Record<string, { x: number; y: number }>>(() =>
    Object.fromEntries(Object.entries(graphLayout).map(([k, v]) => [k, { x: v.x, y: v.y }])),
  );
  const [showLabels, setShowLabels] = useState(true);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const dragRef = useRef<{ id: string; dx: number; dy: number } | null>(null);

  const m = mechanisms.find((x) => x.id === selected)!;

  const visibleIds = useMemo(() => {
    if (viewMode === "full") return new Set(mechanisms.map((x) => x.id));
    if (viewMode === "core") return new Set(CORE_MECHANISM_IDS);
    if (viewMode === "neighbors") {
      const s = new Set<string>([selected]);
      mechEdges.forEach((e) => {
        if (e.from === selected || e.to === selected) {
          s.add(e.from);
          s.add(e.to);
        }
      });
      return s;
    }
    return new Set(mechanisms.filter((x) => x.categories.includes(activeCluster)).map((x) => x.id));
  }, [viewMode, selected, activeCluster]);

  const edgesByKind = useMemo(
    () => mechEdges.filter((e) => activeKinds.includes(e.kind)),
    [activeKinds],
  );

  const displayEdges = useMemo(
    () => edgesByKind.filter((e) => visibleIds.has(e.from) && visibleIds.has(e.to)),
    [edgesByKind, visibleIds],
  );

  const incident = useMemo(
    () => displayEdges.filter((e) => e.from === selected || e.to === selected),
    [displayEdges, selected],
  );

  const arrangeVisible = (ids: string[]) => {
    const cx = 500;
    const cy = 300;
    const r = Math.min(250, 60 + ids.length * 9);
    setPositions((prev) => {
      const next = { ...prev };
      ids.forEach((id, i) => {
        const angle = (i / ids.length) * Math.PI * 2 - Math.PI / 2;
        next[id] = {
          x: Math.round(cx + Math.cos(angle) * r),
          y: Math.round(cy + Math.sin(angle) * r),
        };
      });
      return next;
    });
  };

  useEffect(() => {
    if (viewMode === "full") return;
    arrangeVisible([...visibleIds]);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- layout refresh on view change only
  }, [viewMode, activeCluster]);

  const toggleKind = (k: EdgeKind) => {
    setActiveKinds((prev) => (prev.includes(k) ? prev.filter((x) => x !== k) : [...prev, k]));
  };

  const badges = mechanismBadges[selected] ?? [];
  const tests = falsificationTests[selected] ?? [];
  const competing = competingExplanations[selected] ?? [];

  const clusters = useMemo(() => {
    const colors = [
      "fill-rust/[0.05] stroke-rust/30",
      "fill-indigo/[0.05] stroke-indigo/30",
      "fill-teal/[0.05] stroke-teal/30",
      "fill-amber/[0.05] stroke-amber/30",
      "fill-ink/[0.03] stroke-ink/20",
    ];
    const groups = new Map<string, string[]>();
    mechanisms.forEach((m) => {
      const label = m.categories[0] ?? "Other";
      groups.set(label, [...(groups.get(label) ?? []), m.id]);
    });
    return [...groups.entries()].map(([label, ids], i) => ({
      label,
      ids,
      color: colors[i % colors.length],
    }));
  }, []);

  const toSvg = (e: React.PointerEvent) => {
    const svg = svgRef.current!;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const ctm = svg.getScreenCTM()!.inverse();
    return pt.matrixTransform(ctm);
  };

  const onNodeDown = (id: string) => (e: React.PointerEvent<SVGGElement>) => {
    (e.target as Element).setPointerCapture?.(e.pointerId);
    const p = toSvg(e);
    const pos = positions[id];
    dragRef.current = { id, dx: p.x - pos.x, dy: p.y - pos.y };
    setSelected(id);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!dragRef.current) return;
    const p = toSvg(e);
    const { id, dx, dy } = dragRef.current;
    setPositions((prev) => ({
      ...prev,
      [id]: { x: Math.max(40, Math.min(960, p.x - dx)), y: Math.max(40, Math.min(540, p.y - dy)) },
    }));
  };
  const onUp = () => {
    dragRef.current = null;
  };

  const clusterBounds = (ids: string[]) => {
    const pts = ids.map((i) => positions[i]).filter(Boolean);
    if (!pts.length) return null;
    const xs = pts.map((p) => p.x),
      ys = pts.map((p) => p.y);
    const minX = Math.min(...xs) - 46,
      maxX = Math.max(...xs) + 46;
    const minY = Math.min(...ys) - 46,
      maxY = Math.max(...ys) + 50;
    return { x: minX, y: minY, w: maxX - minX, h: maxY - minY, cx: (minX + maxX) / 2, cy: minY };
  };

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <div className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground">
          <span>§ 02 · Graph</span>
          <EducationalOnlyBadge />
        </div>
        <h1 className="font-serif text-5xl text-ink">Mechanism Graph Explorer</h1>
        <p className="text-foreground/75 max-w-2xl">
          An academic knowledge map of the processes the atlas catalogues.{" "}
          <span className="text-ink">Drag</span> nodes to rearrange,{" "}
          <span className="text-ink">click</span> to inspect,{" "}
          <span className="text-ink">hover</span> edges to read the relationship.
        </p>
        <div className="text-xs font-serif italic text-ink/70">
          Not problems solved — mechanisms mapped.
        </div>
      </header>

      {/* View mode */}
      <div className="border hairline bg-card p-4 space-y-3">
        <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground">
          Graph view
        </div>
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["core", "Core map (15)"],
              ["neighbors", "Selected + neighbors"],
              ["cluster", "Category cluster"],
              ["full", "Full graph (60)"],
            ] as const
          ).map(([mode, label]) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={`text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 border transition-colors ${viewMode === mode ? "bg-ink text-paper border-ink" : "hairline hover:border-ink"}`}
            >
              {label}
            </button>
          ))}
        </div>
        {viewMode === "cluster" && (
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActiveCluster(c)}
                className={`text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 border transition-colors ${activeCluster === c ? "bg-indigo text-paper border-indigo" : "hairline hover:border-ink"}`}
              >
                {c}
              </button>
            ))}
          </div>
        )}
        <p className="text-sm text-foreground/75 tracking-normal">
          Default view shows 15 core teaching mechanisms. Switch to neighbors to study one node at a
          time, or open the full graph when you need the complete map.
        </p>
      </div>

      {/* Edge legend / filters */}
      <div className="border hairline bg-card p-4">
        <div className="flex items-baseline justify-between mb-3">
          <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground">
            Relationship filter · {displayEdges.length}/{mechEdges.length} edges visible
          </div>
          <div className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-widest">
            <button
              onClick={() => setShowLabels((v) => !v)}
              className="border hairline px-2 py-0.5 hover:border-ink"
            >
              {showLabels ? "Hide" : "Show"} labels
            </button>
            <button
              onClick={() =>
                setPositions(
                  Object.fromEntries(
                    Object.entries(graphLayout).map(([k, v]) => [k, { x: v.x, y: v.y }]),
                  ),
                )
              }
              className="border hairline px-2 py-0.5 hover:border-ink"
            >
              Reset layout
            </button>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {edgeKinds.map((k) => {
            const on = activeKinds.includes(k);
            return (
              <button
                key={k}
                onClick={() => toggleKind(k)}
                className={`flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 border transition-colors ${on ? "bg-paper border-ink" : "hairline opacity-50 hover:opacity-100"}`}
              >
                <span
                  className={`inline-block w-4 h-px ${edgeColor[k].replace("stroke-", "bg-")}`}
                />
                <span className={edgeTextColor[k]}>{k}</span>
              </button>
            );
          })}
        </div>
        <div className="mt-3 flex flex-wrap gap-3 text-[10px] font-mono uppercase tracking-widest">
          {clusters.map((c) => (
            <span key={c.label} className="flex items-center gap-1.5">
              <span className={`inline-block w-3 h-3 border ${c.color}`} />
              {c.label}
            </span>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_380px] gap-6">
        {/* Graph canvas */}
        <div className="border hairline bg-paper grid-bg overflow-hidden relative">
          <div className="absolute top-2 left-3 text-[9px] font-mono uppercase tracking-widest text-muted-foreground z-10 pointer-events-none">
            Fig. 1 · Mechanism network · n={visibleIds.size} nodes · k={displayEdges.length} edges
            {viewMode !== "full" ? ` · ${viewMode} view` : ""}
          </div>
          <svg
            ref={svgRef}
            viewBox="0 0 1000 600"
            className="w-full h-[640px] select-none touch-none"
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerLeave={onUp}
          >
            <defs>
              {edgeKinds.map((k) => (
                <marker
                  key={k}
                  id={`arr-${k.replace(/\s+/g, "-")}`}
                  viewBox="0 0 10 10"
                  refX="9"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto"
                >
                  <path d="M0,0 L10,5 L0,10 z" className={`fill-current ${edgeTextColor[k]}`} />
                </marker>
              ))}
              <filter id="nodeShadow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="2" />
                <feOffset dx="0" dy="1" result="off" />
                <feComponentTransfer>
                  <feFuncA type="linear" slope="0.18" />
                </feComponentTransfer>
                <feMerge>
                  <feMergeNode />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Cluster regions */}
            {clusters.map((c) => {
              const clusterIds = c.ids.filter((id) => visibleIds.has(id));
              if (clusterIds.length < 2 || viewMode === "core" || viewMode === "neighbors")
                return null;
              const b = clusterBounds(clusterIds);
              if (!b) return null;
              return (
                <g key={c.label}>
                  <rect
                    x={b.x}
                    y={b.y}
                    width={b.w}
                    height={b.h}
                    rx={28}
                    className={c.color}
                    strokeWidth={1}
                    strokeDasharray="3 4"
                  />
                  <text
                    x={b.cx}
                    y={b.y - 6}
                    textAnchor="middle"
                    fontSize="9"
                    fontFamily="JetBrains Mono"
                    className="fill-muted-foreground tracking-widest uppercase"
                  >
                    {c.label}
                  </text>
                </g>
              );
            })}

            {/* Edges */}
            {displayEdges.map((e, i) => {
              const a = positions[e.from],
                b = positions[e.to];
              if (!a || !b) return null;
              const isIncident = e.from === selected || e.to === selected;
              const isHover = hoveredEdge === i;
              const mx = (a.x + b.x) / 2,
                my = (a.y + b.y) / 2 - 28;
              const dashed = e.kind === "may be confused with" || e.kind === "mimics";
              const showLabel = showLabels && (isIncident || isHover);
              return (
                <g
                  key={i}
                  opacity={isIncident || isHover ? 1 : hovered ? 0.18 : 0.32}
                  onPointerEnter={() => setHoveredEdge(i)}
                  onPointerLeave={() => setHoveredEdge((c) => (c === i ? null : c))}
                >
                  {/* invisible thick hit-area */}
                  <path
                    d={`M${a.x},${a.y} Q${mx},${my} ${b.x},${b.y}`}
                    stroke="transparent"
                    strokeWidth={14}
                    fill="none"
                  />
                  <path
                    d={`M${a.x},${a.y} Q${mx},${my} ${b.x},${b.y}`}
                    className={edgeColor[e.kind]}
                    fill="none"
                    strokeWidth={isIncident ? 2.2 : isHover ? 2 : 1.1}
                    strokeDasharray={dashed ? "4 3" : undefined}
                    markerEnd={`url(#arr-${e.kind.replace(/\s+/g, "-")})`}
                  />
                  {showLabel && (
                    <g>
                      <rect
                        x={mx - 46}
                        y={my - 9}
                        width={92}
                        height={14}
                        rx={2}
                        className="fill-paper stroke-ink/20"
                        strokeWidth={0.5}
                      />
                      <text
                        x={mx}
                        y={my + 1}
                        textAnchor="middle"
                        fontSize="8.5"
                        fontFamily="JetBrains Mono"
                        className={`${edgeTextColor[e.kind]} uppercase tracking-wider`}
                      >
                        {e.kind}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Nodes */}
            {mechanisms.map((node) => {
              if (!visibleIds.has(node.id)) return null;
              const p = positions[node.id];
              if (!p) return null;
              const isSel = node.id === selected;
              const isHov = hovered === node.id;
              const isNeighbor = incident.some((e) => e.from === node.id || e.to === node.id);
              const ring = graphLayout[node.id]?.ring;
              const r = ring === "core" ? 30 : 24;
              const dim = !!hovered && !isHov && !isNeighbor && !isSel;
              return (
                <g
                  key={node.id}
                  onPointerDown={onNodeDown(node.id)}
                  onPointerEnter={() => setHovered(node.id)}
                  onPointerLeave={() => setHovered((h) => (h === node.id ? null : h))}
                  className="cursor-grab active:cursor-grabbing"
                  style={{ opacity: dim ? 0.35 : 1, transition: "opacity 160ms ease" }}
                >
                  {isSel && (
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={r + 10}
                      className="fill-indigo/10 stroke-indigo/40"
                      strokeDasharray="2 3"
                    />
                  )}
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={r + 6}
                    fill="white"
                    stroke="white"
                    strokeWidth={6}
                    opacity={0.95}
                  />
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={r}
                    filter="url(#nodeShadow)"
                    fill={isSel ? "currentColor" : "white"}
                    className={
                      isSel
                        ? "text-ink"
                        : isNeighbor
                          ? "text-indigo"
                          : isHov
                            ? "text-indigo"
                            : "text-ink"
                    }
                    stroke="currentColor"
                    strokeWidth={isSel ? 2.2 : isHov ? 1.6 : 1}
                  />
                  <text
                    x={p.x}
                    y={p.y + 4}
                    textAnchor="middle"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                    className={isSel ? "fill-paper" : "fill-ink"}
                    style={{ pointerEvents: "none" }}
                  >
                    {node.code}
                  </text>
                  {splitNodeName(node.name).map((line, li) => (
                    <text
                      key={li}
                      x={p.x}
                      y={p.y + r + 14 + li * 13}
                      textAnchor="middle"
                      fontSize={viewMode === "full" ? "9.5" : "11"}
                      fontFamily="Inter, sans-serif"
                      className="fill-ink"
                      style={{ pointerEvents: "none" }}
                    >
                      {line}
                    </text>
                  ))}
                </g>
              );
            })}
          </svg>
          <div className="absolute bottom-2 right-3 text-[9px] font-mono uppercase tracking-widest text-muted-foreground pointer-events-none">
            drag · click · hover edges for labels
          </div>
        </div>

        {/* Side panel */}
        <aside className="border hairline bg-card p-5 space-y-5">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
              {m.code}
            </div>
            <h2 className="font-serif text-2xl text-ink mt-1 leading-snug">{m.name}</h2>
            <div className="mt-2 flex flex-wrap gap-1">
              {m.categories.map((c) => (
                <span
                  key={c}
                  className="text-[10px] font-mono uppercase tracking-wider border hairline px-1.5 py-0.5 text-muted-foreground"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>

          <Panel title="Definition">
            <p className="text-sm">{m.definition}</p>
            <p className="mt-2 text-xs text-muted-foreground italic">{m.studentExplanation}</p>
          </Panel>

          <Panel title="In fictional student cases">
            <p className="text-sm">{m.fictionalCaseExample}</p>
          </Panel>

          <Panel title="Falsification question">
            <p className="text-sm">{m.falsificationQuestion}</p>
          </Panel>

          <Panel title="Related symptoms">
            <ul className="text-sm space-y-0.5">
              {m.symptoms.map((s) => (
                <li key={s}>· {s}</li>
              ))}
            </ul>
          </Panel>

          <Panel title="Educational disorder context">
            <div className="text-sm">{m.clinicalRelevance}</div>
            <div className="mt-2 text-[10px] font-mono text-amber tracking-normal">
              Educational only · not a diagnostic claim
            </div>
          </Panel>

          <Panel title="Neuropsychological relevance">
            <p className="text-sm">{m.neuropsychRelevance}</p>
          </Panel>

          <Panel title="Assessment tools">
            <div className="flex flex-wrap gap-1">
              {m.assessments.map((a) => (
                <span key={a} className="text-[11px] font-mono border hairline px-1.5 py-0.5">
                  {a}
                </span>
              ))}
            </div>
          </Panel>

          <Panel title="Evidence badges">
            <div className="flex flex-wrap gap-1">
              {badges.map((b) => {
                const def = evidenceBadges.find((x) => x.id === b)!;
                return (
                  <span
                    key={b}
                    className={`text-[10px] font-mono uppercase tracking-wider border px-1.5 py-0.5 ${def.color}`}
                  >
                    {def.label}
                  </span>
                );
              })}
            </div>
          </Panel>

          <Panel title="Incident relationships">
            <ul className="space-y-1 text-xs">
              {incident.map((e, i) => {
                const other = e.from === selected ? e.to : e.from;
                const direction = e.from === selected ? "→" : "←";
                const otherName = mechanisms.find((x) => x.id === other)?.name ?? other;
                return (
                  <li key={i} className="flex items-baseline gap-2">
                    <span className={`font-mono ${edgeTextColor[e.kind]}`}>
                      {direction} {e.kind}
                    </span>
                    <button
                      onClick={() => setSelected(other)}
                      className="hover:text-indigo underline-offset-2 hover:underline"
                    >
                      {otherName}
                    </button>
                  </li>
                );
              })}
              {incident.length === 0 && (
                <li className="text-muted-foreground italic">No edges in current filter.</li>
              )}
            </ul>
          </Panel>

          <Panel title="Competing mechanisms">
            <ul className="text-sm space-y-0.5">
              {competing.map((c) => (
                <li key={c}>· {c}</li>
              ))}
            </ul>
          </Panel>

          <Panel title="Falsification questions">
            <div className="space-y-2">
              {tests.slice(0, 2).map((t, i) => (
                <FalsificationCard key={i} {...t} idx={i} />
              ))}
            </div>
          </Panel>

          <Panel title="Open research questions">
            <ol className="text-sm space-y-1">
              <li>1. What is the cleanest isolating measurement for this mechanism?</li>
              <li>2. Where does it lie on the trait-to-state continuum?</li>
              <li>
                3. Which interventions move this mechanism most reliably in research settings?
              </li>
            </ol>
          </Panel>

          {m.notes.length > 0 && (
            <Panel title="Editorial notes">
              <div className="space-y-2">
                {m.notes.map((n, i) => (
                  <div key={i} className="border-l-2 border-teal pl-3 text-sm">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      {n.author}
                    </div>
                    {n.text}
                  </div>
                ))}
              </div>
            </Panel>
          )}

          <div className="border-t hairline pt-4 flex gap-2">
            <Link
              to="/atlas/$id"
              params={{ id: m.id }}
              className="text-xs uppercase tracking-widest bg-ink text-paper px-3 py-1.5 hover:bg-indigo"
            >
              Open full entry →
            </Link>
            <Link
              to="/submit"
              className="text-xs uppercase tracking-widest border hairline px-3 py-1.5 hover:border-ink"
            >
              Suggest edit
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-2">
      <h4 className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground border-b hairline pb-1">
        {title}
      </h4>
      <div>{children}</div>
    </section>
  );
}

function splitNodeName(name: string): string[] {
  if (name.length <= 22) return [name];
  const words = name.split(/[\s/]+/);
  if (words.length < 2) return [name];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}
