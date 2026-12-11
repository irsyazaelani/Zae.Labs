import React, { useState, useMemo } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import {
  Copy,
  Check,
  BarChart3,
  LineChart as LineChartIcon,
  AreaChart as AreaChartIcon,
  PieChart as PieChartIcon,
  Code2,
  Eye,
  Download,
  WrapText,
  GitBranch,
} from "lucide-react";

export async function copyTextSafe(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall back to execCommand copy below
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus({ preventScroll: true });
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

const CHART_PALETTE = [
  "#10b981", // Emerald
  "#3b82f6", // Blue
  "#8b5cf6", // Violet
  "#f59e0b", // Amber
  "#ec4899", // Pink
  "#06b6d4", // Cyan
];

export type ChartKind = "bar" | "line" | "area" | "pie";

export interface ParsedChartSpec {
  type: ChartKind;
  title?: string;
  xKey: string;
  series: Array<{ key: string; label: string; color: string }>;
  data: Array<Record<string, string | number>>;
}

export function tryParseChartSpec(rawCode: string): ParsedChartSpec | null {
  try {
    const parsed = JSON.parse(rawCode.trim()) as Record<string, unknown>;
    if (!parsed || typeof parsed !== "object") return null;

    // Support Chart.js-like { labels: [...], datasets: [{ label, data }] }
    if (Array.isArray(parsed.labels) && Array.isArray(parsed.datasets)) {
      const labels = parsed.labels as Array<string | number>;
      const datasets = parsed.datasets as Array<{
        label?: string;
        data?: number[];
        backgroundColor?: string;
        borderColor?: string;
      }>;
      if (labels.length === 0 || datasets.length === 0) return null;

      const rows: Array<Record<string, string | number>> = labels.map((lbl, idx) => {
        const row: Record<string, string | number> = { label: String(lbl) };
        datasets.forEach((ds, dIdx) => {
          const key = ds.label || `Series ${dIdx + 1}`;
          row[key] = Number(ds.data?.[idx] ?? 0);
        });
        return row;
      });

      const series = datasets.map((ds, dIdx) => {
        const key = ds.label || `Series ${dIdx + 1}`;
        return {
          key,
          label: key,
          color: ds.borderColor || ds.backgroundColor || CHART_PALETTE[dIdx % CHART_PALETTE.length],
        };
      });

      const rawType = String(parsed.type || "bar").toLowerCase();
      const chartType: ChartKind =
        rawType === "line" || rawType === "area" || rawType === "pie" ? rawType : "bar";

      return {
        type: chartType,
        title: typeof parsed.title === "string" ? parsed.title : undefined,
        xKey: "label",
        series,
        data: rows,
      };
    }

    // Standard Recharts-ready payload { data: [...], xKey?, series?, type?, title? }
    const dataArr = Array.isArray(parsed.data)
      ? (parsed.data as Array<Record<string, unknown>>)
      : Array.isArray(parsed)
      ? (parsed as Array<Record<string, unknown>>)
      : null;

    if (!dataArr || dataArr.length === 0) return null;
    const first = dataArr[0];
    if (!first || typeof first !== "object") return null;

    const keys = Object.keys(first);
    const inferredXKey =
      typeof parsed.xKey === "string" && keys.includes(parsed.xKey)
        ? parsed.xKey
        : keys.find((k) => typeof first[k] === "string") || keys[0];

    const numericKeys = keys.filter(
      (k) => k !== inferredXKey && typeof first[k] === "number"
    );

    let series: Array<{ key: string; label: string; color: string }> = [];
    if (Array.isArray(parsed.series) && parsed.series.length > 0) {
      series = (parsed.series as Array<Record<string, unknown>>)
        .filter((s) => typeof s.key === "string")
        .map((s, idx) => ({
          key: String(s.key),
          label: typeof s.label === "string" ? s.label : String(s.key),
          color:
            typeof s.color === "string"
              ? s.color
              : CHART_PALETTE[idx % CHART_PALETTE.length],
        }));
    } else if (numericKeys.length > 0) {
      series = numericKeys.map((k, idx) => ({
        key: k,
        label: k.charAt(0).toUpperCase() + k.slice(1),
        color: CHART_PALETTE[idx % CHART_PALETTE.length],
      }));
    }

    if (series.length === 0) return null;

    const sanitizedData: Array<Record<string, string | number>> = dataArr.map((item) => {
      const cleanRow: Record<string, string | number> = {
        [inferredXKey]: String(item[inferredXKey] ?? ""),
      };
      for (const s of series) {
        cleanRow[s.key] = Number(item[s.key] ?? 0);
      }
      return cleanRow;
    });

    const rawType = String(parsed.type || "bar").toLowerCase();
    const chartType: ChartKind =
      rawType === "line" || rawType === "area" || rawType === "pie" ? rawType : "bar";

    return {
      type: chartType,
      title: typeof parsed.title === "string" ? parsed.title : undefined,
      xKey: inferredXKey,
      series,
      data: sanitizedData,
    };
  } catch {
    return null;
  }
}

export function InteractiveChartBlock({
  spec,
  rawJson,
}: {
  spec: ParsedChartSpec;
  rawJson: string;
}) {
  const [chartType, setChartType] = useState<ChartKind>(spec.type);
  const [showRawJson, setShowRawJson] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyTextSafe(rawJson);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="my-3 rounded-2xl overflow-hidden border border-zinc-200 dark:border-white/10 bg-zinc-50/70 dark:bg-[#111216] shadow-sm">
      {/* Header Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-zinc-200/80 dark:border-white/[0.08] bg-zinc-100/70 dark:bg-zinc-900/60">
        <div className="flex items-center gap-2 min-w-0">
          <BarChart3 size={15} className="text-emerald-500 shrink-0" />
          <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate">
            {spec.title || "Visualisasi Grafik Data"}
          </span>
        </div>

        <div className="flex items-center gap-1 flex-wrap">
          {(
            [
              { id: "bar", label: "Bar", icon: BarChart3 },
              { id: "line", label: "Line", icon: LineChartIcon },
              { id: "area", label: "Area", icon: AreaChartIcon },
              { id: "pie", label: "Pie", icon: PieChartIcon },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = chartType === item.id && !showRawJson;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setChartType(item.id);
                  setShowRawJson(false);
                }}
                title={`Tampilkan sebagai ${item.label} Chart`}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30"
                    : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200/60 dark:hover:bg-white/[0.06]"
                }`}
              >
                <Icon size={12} />
                <span className="hidden sm:inline">{item.label}</span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setShowRawJson((prev) => !prev)}
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${
              showRawJson
                ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950"
                : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200/60 dark:hover:bg-white/[0.06]"
            }`}
          >
            <Code2 size={12} />
            <span>JSON</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200/60 dark:hover:bg-white/[0.06] cursor-pointer"
            title="Salin data JSON"
          >
            {copied ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
          </button>
        </div>
      </div>

      {/* Chart Canvas or Raw Data */}
      {showRawJson ? (
        <pre className="p-4 overflow-x-auto text-xs font-mono leading-relaxed bg-[#0c0d0e] text-zinc-300 max-h-72">
          <code>{rawJson}</code>
        </pre>
      ) : (
        <div className="p-4 h-72 w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            {chartType === "bar" ? (
              <BarChart data={spec.data} margin={{ top: 8, right: 12, left: 0, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.18)" />
                <XAxis dataKey={spec.xKey} tick={{ fontSize: 11, fill: "#94a3b8" }} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#18181b",
                    borderColor: "rgba(255,255,255,0.12)",
                    borderRadius: "12px",
                    fontSize: "12px",
                    color: "#f4f4f5",
                  }}
                />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
                {spec.series.map((s) => (
                  <Bar
                    key={s.key}
                    dataKey={s.key}
                    name={s.label}
                    fill={s.color}
                    radius={[6, 6, 0, 0]}
                  />
                ))}
              </BarChart>
            ) : chartType === "line" ? (
              <LineChart data={spec.data} margin={{ top: 8, right: 12, left: 0, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.18)" />
                <XAxis dataKey={spec.xKey} tick={{ fontSize: 11, fill: "#94a3b8" }} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#18181b",
                    borderColor: "rgba(255,255,255,0.12)",
                    borderRadius: "12px",
                    fontSize: "12px",
                    color: "#f4f4f5",
                  }}
                />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
                {spec.series.map((s) => (
                  <Line
                    key={s.key}
                    type="monotone"
                    dataKey={s.key}
                    name={s.label}
                    stroke={s.color}
                    strokeWidth={2.4}
                    dot={{ r: 3.5 }}
                    activeDot={{ r: 5.5 }}
                  />
                ))}
              </LineChart>
            ) : chartType === "area" ? (
              <AreaChart data={spec.data} margin={{ top: 8, right: 12, left: 0, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.18)" />
                <XAxis dataKey={spec.xKey} tick={{ fontSize: 11, fill: "#94a3b8" }} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#18181b",
                    borderColor: "rgba(255,255,255,0.12)",
                    borderRadius: "12px",
                    fontSize: "12px",
                    color: "#f4f4f5",
                  }}
                />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
                {spec.series.map((s) => (
                  <Area
                    key={s.key}
                    type="monotone"
                    dataKey={s.key}
                    name={s.label}
                    stroke={s.color}
                    fill={s.color}
                    fillOpacity={0.22}
                    strokeWidth={2.2}
                  />
                ))}
              </AreaChart>
            ) : (
              <PieChart>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#18181b",
                    borderColor: "rgba(255,255,255,0.12)",
                    borderRadius: "12px",
                    fontSize: "12px",
                    color: "#f4f4f5",
                  }}
                />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
                <Pie
                  data={spec.data}
                  dataKey={spec.series[0].key}
                  nameKey={spec.xKey}
                  cx="50%"
                  cy="50%"
                  outerRadius={86}
                  innerRadius={40}
                  paddingAngle={3}
                  label
                >
                  {spec.data.map((_, idx) => (
                    <Cell
                      key={`cell-${idx}`}
                      fill={CHART_PALETTE[idx % CHART_PALETTE.length]}
                    />
                  ))}
                </Pie>
              </PieChart>
            )}
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

interface ParsedDiagram {
  direction: "LR" | "TD";
  nodes: Array<{ id: string; label: string; shape: "rect" | "round" | "diamond" }>;
  edges: Array<{ from: string; to: string; label?: string }>;
}

function parseSimpleFlowchart(code: string): ParsedDiagram | null {
  const lines = code
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("%%"));

  if (lines.length === 0) return null;
  const header = lines[0].toLowerCase();
  if (!header.startsWith("graph") && !header.startsWith("flowchart")) return null;

  const direction: "LR" | "TD" = header.includes("lr") || header.includes("rl") ? "LR" : "TD";
  const nodeMap = new Map<string, { id: string; label: string; shape: "rect" | "round" | "diamond" }>();
  const edges: Array<{ from: string; to: string; label?: string }> = [];

  const registerToken = (token: string): string => {
    const clean = token.trim();
    const match = clean.match(/^([A-Za-z0-9_-]+)(?:\[(.+?)\]|\((.+?)\)|\{(.+?)\})?$/);
    if (!match) return clean;
    const id = match[1];
    const shape: "rect" | "round" | "diamond" = match[3]
      ? "round"
      : match[4]
      ? "diamond"
      : "rect";
    const label = (match[2] || match[3] || match[4] || id).replace(/^["']|["']$/g, "");
    if (!nodeMap.has(id) || match[2] || match[3] || match[4]) {
      nodeMap.set(id, { id, label, shape });
    }
    return id;
  };

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].replace(/;$/, "");
    const edgeMatch = line.match(
      /^(.+?)\s*(?:-->|==>|-.->)\s*(?:\|([^|]+)\|\s*)?(.+)$/
    );
    if (edgeMatch) {
      const fromId = registerToken(edgeMatch[1]);
      const toId = registerToken(edgeMatch[3]);
      edges.push({ from: fromId, to: toId, label: edgeMatch[2]?.trim() });
    } else {
      registerToken(line);
    }
  }

  if (nodeMap.size === 0 || edges.length === 0) return null;
  return { direction, nodes: Array.from(nodeMap.values()), edges };
}

export function DiagramBlock({ code }: { code: string }) {
  const [showRaw, setShowRaw] = useState(false);
  const [copied, setCopied] = useState(false);
  const parsed = useMemo(() => parseSimpleFlowchart(code), [code]);

  const handleCopy = async () => {
    const ok = await copyTextSafe(code);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  // Compute clean horizontal or vertical SVG coordinates when parsed
  const svgLayout = useMemo(() => {
    if (!parsed) return null;
    const isLR = parsed.direction === "LR";
    const nodeW = 144;
    const nodeH = 44;
    const gap = isLR ? 64 : 46;

    const positions = new Map<string, { x: number; y: number }>();
    parsed.nodes.forEach((n, idx) => {
      positions.set(n.id, {
        x: isLR ? 24 + idx * (nodeW + gap) : 60,
        y: isLR ? 44 : 20 + idx * (nodeH + gap),
      });
    });

    const totalW = isLR
      ? 24 * 2 + parsed.nodes.length * nodeW + Math.max(0, parsed.nodes.length - 1) * gap
      : 264;
    const totalH = isLR
      ? 132
      : 20 * 2 + parsed.nodes.length * nodeH + Math.max(0, parsed.nodes.length - 1) * gap;

    return { positions, nodeW, nodeH, totalW, totalH, isLR };
  }, [parsed]);

  return (
    <div className="my-3 rounded-2xl overflow-hidden border border-zinc-200 dark:border-white/10 bg-zinc-50/70 dark:bg-[#111216] shadow-sm">
      <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-200/80 dark:border-white/[0.08] bg-zinc-100/70 dark:bg-zinc-900/60 text-xs">
        <div className="flex items-center gap-2 font-semibold text-zinc-800 dark:text-zinc-200">
          <GitBranch size={14} className="text-emerald-500" />
          <span>Diagram Alur</span>
        </div>
        <div className="flex items-center gap-1.5">
          {parsed && (
            <button
              type="button"
              onClick={() => setShowRaw((p) => !p)}
              className="px-2 py-1 rounded-lg text-[11px] font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200/60 dark:hover:bg-white/[0.06] cursor-pointer"
            >
              {showRaw ? "Diagram" : "Mermaid"}
            </button>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white cursor-pointer"
          >
            {copied ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>
      </div>

      {!parsed || !svgLayout || showRaw ? (
        <pre className="p-4 overflow-x-auto text-xs font-mono leading-relaxed bg-[#0c0d0e] text-zinc-300">
          <code>{code}</code>
        </pre>
      ) : (
        <div className="p-4 overflow-x-auto flex justify-center">
          <svg
            width={svgLayout.totalW}
            height={svgLayout.totalH}
            viewBox={`0 0 ${svgLayout.totalW} ${svgLayout.totalH}`}
            className="max-w-full h-auto"
          >
            <defs>
              <marker
                id="zae-arrow"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#10b981" />
              </marker>
            </defs>

            {parsed.edges.map((edge, idx) => {
              const p1 = svgLayout.positions.get(edge.from);
              const p2 = svgLayout.positions.get(edge.to);
              if (!p1 || !p2) return null;

              const x1 = svgLayout.isLR ? p1.x + svgLayout.nodeW : p1.x + svgLayout.nodeW / 2;
              const y1 = svgLayout.isLR ? p1.y + svgLayout.nodeH / 2 : p1.y + svgLayout.nodeH;
              const x2 = svgLayout.isLR ? p2.x - 4 : p2.x + svgLayout.nodeW / 2;
              const y2 = svgLayout.isLR ? p2.y + svgLayout.nodeH / 2 : p2.y - 4;

              return (
                <g key={idx}>
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#10b981"
                    strokeWidth="1.8"
                    markerEnd="url(#zae-arrow)"
                  />
                  {edge.label && (
                    <text
                      x={(x1 + x2) / 2}
                      y={(y1 + y2) / 2 - 6}
                      textAnchor="middle"
                      fill="#94a3b8"
                      fontSize="10"
                    >
                      {edge.label}
                    </text>
                  )}
                </g>
              );
            })}

            {parsed.nodes.map((node) => {
              const pos = svgLayout.positions.get(node.id);
              if (!pos) return null;
              return (
                <g key={node.id}>
                  <rect
                    x={pos.x}
                    y={pos.y}
                    width={svgLayout.nodeW}
                    height={svgLayout.nodeH}
                    rx={node.shape === "round" ? 22 : node.shape === "diamond" ? 4 : 10}
                    fill="#18181c"
                    stroke="rgba(16,185,129,0.45)"
                    strokeWidth="1.5"
                  />
                  <text
                    x={pos.x + svgLayout.nodeW / 2}
                    y={pos.y + svgLayout.nodeH / 2 + 4}
                    textAnchor="middle"
                    fill="#f4f4f6"
                    fontSize="11.5"
                    fontWeight="600"
                  >
                    {node.label.length > 20 ? `${node.label.slice(0, 19)}…` : node.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      )}
    </div>
  );
}

const KEYWORD_SET = new Set([
  "import",
  "export",
  "from",
  "default",
  "const",
  "let",
  "var",
  "function",
  "return",
  "if",
  "else",
  "for",
  "while",
  "switch",
  "case",
  "break",
  "async",
  "await",
  "try",
  "catch",
  "finally",
  "throw",
  "new",
  "class",
  "interface",
  "type",
  "extends",
  "implements",
  "true",
  "false",
  "null",
  "undefined",
  "def",
  "elif",
  "in",
  "not",
  "and",
  "or",
  "SELECT",
  "FROM",
  "WHERE",
  "INSERT",
  "INTO",
  "UPDATE",
  "DELETE",
  "JOIN",
  "ON",
  "GROUP",
  "BY",
  "ORDER",
  "AS",
]);

function highlightCodeLine(line: string): React.ReactNode[] {
  const tokenRegex =
    /(\/\/.*$|#.*$|"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|`(?:\\.|[^`])*`|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(<span key={keyIdx++}>{line.slice(lastIndex, match.index)}</span>);
    }

    const tok = match[0];
    if (tok.startsWith("//") || tok.startsWith("#")) {
      nodes.push(
        <span key={keyIdx++} className="text-zinc-500 italic">
          {tok}
        </span>
      );
    } else if (tok.startsWith('"') || tok.startsWith("'") || tok.startsWith("`")) {
      nodes.push(
        <span key={keyIdx++} className="text-emerald-400">
          {tok}
        </span>
      );
    } else if (/^\d/.test(tok)) {
      nodes.push(
        <span key={keyIdx++} className="text-amber-300">
          {tok}
        </span>
      );
    } else if (KEYWORD_SET.has(tok)) {
      nodes.push(
        <span key={keyIdx++} className="text-violet-400 font-medium">
          {tok}
        </span>
      );
    } else if (/^[A-Z]/.test(tok)) {
      nodes.push(
        <span key={keyIdx++} className="text-sky-300">
          {tok}
        </span>
      );
    } else {
      nodes.push(<span key={keyIdx++}>{tok}</span>);
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < line.length) {
    nodes.push(<span key={keyIdx++}>{line.slice(lastIndex)}</span>);
  }
  return nodes;
}

const LANG_EXT_MAP: Record<string, string> = {
  typescript: "ts",
  tsx: "tsx",
  javascript: "js",
  jsx: "jsx",
  python: "py",
  py: "py",
  sql: "sql",
  html: "html",
  css: "css",
  json: "json",
  bash: "sh",
  sh: "sh",
  svg: "svg",
};

export function RichCodeBlock({ code, language }: { code: string; language: string }) {
  const [copied, setCopied] = useState(false);
  const [wrapLines, setWrapLines] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);

  const normalizedLang = language.toLowerCase();
  const isPreviewable = normalizedLang === "html" || normalizedLang === "svg";
  const lines = useMemo(() => code.split(/\r?\n/), [code]);

  const handleCopyCode = async () => {
    const ok = await copyTextSafe(code);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadCode = () => {
    const ext = LANG_EXT_MAP[normalizedLang] || "txt";
    const blob = new Blob([code], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `zaeai-snippet.${ext}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const previewHtmlDoc = useMemo(() => {
    if (normalizedLang === "svg") {
      return `<!doctype html><html><body style="margin:0;display:flex;align-items:center;justify-content:center;min-height:100vh;background:#0f1115;color:#fff;">${code}</body></html>`;
    }
    return code;
  }, [code, normalizedLang]);

  return (
    <div className="relative my-3 rounded-2xl overflow-hidden border border-zinc-800 bg-[#0c0d0e] text-zinc-200 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 border-b border-zinc-800 bg-zinc-900/70 text-xs text-zinc-400 font-mono">
        <div className="flex items-center gap-2">
          <span className="font-semibold uppercase tracking-wider text-zinc-200">{language}</span>
          <span className="text-[10px] text-zinc-500">{lines.length} baris</span>
        </div>

        <div className="flex items-center gap-2">
          {isPreviewable && (
            <button
              type="button"
              onClick={() => setPreviewMode((p) => !p)}
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
                previewMode
                  ? "bg-emerald-500/20 text-emerald-400"
                  : "hover:text-white hover:bg-white/10"
              }`}
              title={previewMode ? "Lihat kode sumber" : "Pratinjau visual"}
            >
              {previewMode ? <Code2 size={12} /> : <Eye size={12} />}
              <span>{previewMode ? "Code" : "Preview"}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setWrapLines((p) => !p)}
            className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md transition-colors cursor-pointer ${
              wrapLines ? "bg-white/10 text-white" : "hover:text-white"
            }`}
            title="Toggle word wrap"
          >
            <WrapText size={12} />
            <span className="hidden sm:inline">Wrap</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadCode}
            className="inline-flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
            title="Unduh file"
          >
            <Download size={12} />
          </button>

          <button
            type="button"
            onClick={handleCopyCode}
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
            title="Salin kode"
          >
            {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>
      </div>

      {previewMode && isPreviewable ? (
        <div className="bg-white dark:bg-[#111318] p-2">
          <iframe
            title="ZaeAI Live Preview"
            sandbox="allow-scripts"
            srcDoc={previewHtmlDoc}
            className="w-full h-72 rounded-xl border border-zinc-200 dark:border-white/10 bg-white"
          />
        </div>
      ) : (
        <pre
          className={`p-4 overflow-x-auto text-xs font-mono leading-relaxed text-zinc-200 ${
            wrapLines ? "whitespace-pre-wrap break-words" : "whitespace-pre"
          }`}
        >
          <code>
            {lines.map((line, idx) => (
              <div key={idx} className="min-h-[1.35em]">
                {line ? highlightCodeLine(line) : "\n"}
              </div>
            ))}
          </code>
        </pre>
      )}
    </div>
  );
}

function readBalancedGroup(src: string, startIndex: number): [string, number] {
  if (src[startIndex] !== '{') {
    return [src[startIndex] || '', startIndex + 1];
  }
  let depth = 0;
  let i = startIndex;
  while (i < src.length) {
    if (src[i] === '{') depth++;
    else if (src[i] === '}') {
      depth--;
      if (depth === 0) {
        return [src.slice(startIndex + 1, i), i + 1];
      }
    }
    i++;
  }
  return [src.slice(startIndex + 1), src.length];
}

const TEX_SYMBOLS: Record<string, string> = {
  sum: '∑',
  prod: '∏',
  int: '∫',
  infty: '∞',
  times: '×',
  cdot: '·',
  pm: '±',
  approx: '≈',
  neq: '≠',
  leq: '≤',
  geq: '≥',
  to: '→',
  rightarrow: '→',
  leftarrow: '←',
  alpha: 'α',
  beta: 'β',
  gamma: 'γ',
  delta: 'δ',
  theta: 'θ',
  lambda: 'λ',
  mu: 'μ',
  pi: 'π',
  sigma: 'σ',
  omega: 'ω',
  Delta: 'Δ',
  Sigma: 'Σ',
  Omega: 'Ω',
};

function renderMathNodes(expr: string, keyPrefix = 'm'): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let i = 0;
  let part = 0;

  const pushText = (t: string) => {
    if (!t) return;
    nodes.push(<span key={`${keyPrefix}-${part++}`}>{t}</span>);
  };

  while (i < expr.length) {
    const ch = expr[i];
    if (ch === '\\') {
      const rest = expr.slice(i + 1);
      const cmdMatch = rest.match(/^([a-zA-Z]+)/);
      if (!cmdMatch) {
        pushText(expr[i + 1] || '');
        i += 2;
        continue;
      }
      const cmd = cmdMatch[1];
      let cursor = i + 1 + cmd.length;
      while (expr[cursor] === ' ') cursor++;

      if (cmd === 'frac' && expr[cursor] === '{') {
        const [num, afterNum] = readBalancedGroup(expr, cursor);
        while (expr[afterNum] === ' ') break;
        const nextIdx = expr.slice(afterNum).search(/\S/);
        const denStart = nextIdx >= 0 ? afterNum + nextIdx : afterNum;
        const [den, afterDen] = readBalancedGroup(expr, denStart);
        nodes.push(
          <span
            key={`${keyPrefix}-${part++}`}
            className="inline-flex flex-col items-center align-middle mx-1.5 leading-tight"
          >
            <span className="px-1.5 pb-0.5 text-[0.92em]">{renderMathNodes(num, `${keyPrefix}-n${part}`)}</span>
            <span className="w-full border-t border-zinc-400 dark:border-zinc-500 pt-0.5 px-1.5 text-[0.92em] text-center">
              {renderMathNodes(den, `${keyPrefix}-d${part}`)}
            </span>
          </span>
        );
        i = afterDen;
        continue;
      }

      if ((cmd === 'text' || cmd === 'mathrm' || cmd === 'mathbf') && expr[cursor] === '{') {
        const [inner, after] = readBalancedGroup(expr, cursor);
        nodes.push(
          <span
            key={`${keyPrefix}-${part++}`}
            className={`font-sans ${cmd === 'mathbf' ? 'font-semibold' : 'font-medium'}`}
          >
            {inner}
          </span>
        );
        i = after;
        continue;
      }

      if (cmd === 'sqrt' && expr[cursor] === '{') {
        const [inner, after] = readBalancedGroup(expr, cursor);
        nodes.push(
          <span key={`${keyPrefix}-${part++}`} className="inline-flex items-center">
            <span className="mr-0.5">√</span>
            <span className="border-t border-zinc-400 dark:border-zinc-500 px-1">
              {renderMathNodes(inner, `${keyPrefix}-r${part}`)}
            </span>
          </span>
        );
        i = after;
        continue;
      }

      if (TEX_SYMBOLS[cmd]) {
        nodes.push(
          <span key={`${keyPrefix}-${part++}`} className="mx-0.5">
            {TEX_SYMBOLS[cmd]}
          </span>
        );
        i = i + 1 + cmd.length;
        continue;
      }

      pushText(cmd);
      i = i + 1 + cmd.length;
      continue;
    }

    if ((ch === '_' || ch === '^') && i + 1 < expr.length) {
      const [inner, after] = readBalancedGroup(expr, i + 1);
      nodes.push(
        ch === '_' ? (
          <sub key={`${keyPrefix}-${part++}`} className="text-[0.75em] ml-0.5 not-italic">
            {renderMathNodes(inner, `${keyPrefix}-sub${part}`)}
          </sub>
        ) : (
          <sup key={`${keyPrefix}-${part++}`} className="text-[0.75em] ml-0.5 not-italic">
            {renderMathNodes(inner, `${keyPrefix}-sup${part}`)}
          </sup>
        )
      );
      i = after;
      continue;
    }

    let j = i;
    while (j < expr.length && expr[j] !== '\\' && expr[j] !== '_' && expr[j] !== '^') {
      j++;
    }
    pushText(expr.slice(i, j));
    i = j;
  }

  return nodes;
}

export function MathBlock({ formula }: { formula: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyTextSafe(formula);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="my-3 rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-zinc-900/60 px-4 py-4 flex items-center justify-between gap-3">
      <div className="overflow-x-auto overflow-y-hidden py-1.5 font-serif italic text-[17px] tracking-wide text-zinc-900 dark:text-zinc-100 mx-auto flex flex-wrap items-center justify-center gap-0.5 leading-normal">
        {renderMathNodes(formula)}
      </div>
      <button
        type="button"
        onClick={handleCopy}
        className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-100 cursor-pointer shrink-0"
        title="Salin formula"
      >
        {copied ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
      </button>
    </div>
  );
}
