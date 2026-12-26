import React, { useState } from "react";
import { ChatMessage } from "@/types/chat";
import {
  Copy,
  Check,
  User,
  FileText,
  Image as ImageIcon,
  Globe,
  Table as TableIcon,
  Info,
  Lightbulb,
  AlertTriangle,
  Flame,
  ShieldAlert,
  RotateCcw,
  KeyRound,
} from "lucide-react";
import { ModelProviderIcon } from "./model-provider-icon";
import { ReasoningText } from "@/components/ui/reasoning-text";
import {
  copyTextSafe,
  tryParseChartSpec,
  InteractiveChartBlock,
  DiagramBlock,
  RichCodeBlock,
  MathBlock,
} from "./rich-blocks";

interface ChatMessageItemProps {
  message: ChatMessage;
  onRegenerate?: () => void;
  onOpenKenariModal?: () => void;
}

export function ChatMessageItem({
  message,
  onRegenerate,
  onOpenKenariModal,
}: ChatMessageItemProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyTextSafe(message.content);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const isUser = message.role === "user";
  const allAttachments =
    message.attachedFiles && message.attachedFiles.length > 0
      ? message.attachedFiles
      : message.attachedFile
      ? [message.attachedFile]
      : [];

  return (
    <div
      className={`w-full py-2.5 sm:py-3 transition-colors ${
        isUser ? "flex justify-end" : "flex justify-start"
      }`}
    >
      <div
        className={`flex gap-3.5 w-full ${
          isUser
            ? "flex-row-reverse max-w-[88%] sm:max-w-[75%] md:max-w-[62%] lg:max-w-[52%] ml-auto"
            : "flex-row max-w-[98%] sm:max-w-[92%] md:max-w-[86%] mr-auto"
        }`}
      >
        {/* Avatar */}
        <div className="shrink-0 mt-0.5">
          {isUser ? (
            <div className="w-8 h-8 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center text-zinc-700 dark:text-zinc-300 shadow-xs border border-zinc-300/60 dark:border-white/10">
              <User size={15} />
            </div>
          ) : (
            <div className="w-8 h-8 rounded-xl bg-[#0d0d10] text-white flex items-center justify-center shadow-xs border border-zinc-300/30 dark:border-white/15">
              <ModelProviderIcon provider={message.modelProvider || "kenari"} size={16} />
            </div>
          )}
        </div>

        {/* Message Content Container */}
        <div className={`flex flex-col min-w-0 flex-1 ${isUser ? "items-end" : "items-start"}`}>
          {/* Metadata Header */}
          <div className="flex items-center flex-wrap gap-2 mb-1.5 text-xs text-zinc-500 dark:text-zinc-400">
            <span className="font-semibold text-zinc-800 dark:text-zinc-200">
              {isUser
                ? "You"
                : message.autoMode
                ? "Auto · ZaeAI"
                : message.modelName || "ZaeAI"}
            </span>
            {message.mode && (
              <span className="px-1.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-mono uppercase font-semibold">
                {message.mode}
              </span>
            )}
            {message.effort && (
              <span className="px-1.5 py-0.5 rounded-md bg-zinc-200/60 dark:bg-zinc-800 text-[10px] font-mono uppercase font-bold text-zinc-600 dark:text-zinc-300">
                {message.effort}
              </span>
            )}
            {message.useWebSearch && (
              <span className="inline-flex items-center gap-1 text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                <Globe size={11} />
                <span>Web</span>
              </span>
            )}
            <span className="text-[11px] opacity-70">{message.timestamp}</span>
          </div>

          {/* Attached file previews if present */}
          {allAttachments.length > 0 && (
            <div className="mb-2 flex flex-wrap gap-1.5">
              {allAttachments.map((att, idx) => (
                <div
                  key={`${att.name}-${idx}`}
                  className="p-1.5 px-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 flex items-center gap-2 text-xs text-zinc-700 dark:text-zinc-300"
                >
                  {att.isImage ? (
                    <ImageIcon size={14} className="text-cyan-500 shrink-0" />
                  ) : (
                    <FileText size={14} className="text-blue-500 shrink-0" />
                  )}
                  <span className="truncate max-w-60 font-medium">{att.name}</span>
                </div>
              ))}
            </div>
          )}

          {/* Bubble or Text Area */}
          <div
            className={`rounded-2xl text-sm leading-relaxed ${
              isUser
                ? "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 px-4 py-3 shadow-xs"
                : "w-full text-zinc-800 dark:text-zinc-200 py-1"
            }`}
          >
            {isUser ? (
              <p className="whitespace-pre-wrap font-medium">{message.content}</p>
            ) : (
              <RenderAssistantContent
                content={message.content}
                isStreaming={message.isStreaming}
                effort={message.effort}
              />
            )}
          </div>

          {/* Assistant Action Bar */}
          {!isUser && !message.isStreaming && message.content && (
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                title="Salin pesan"
              >
                {copied ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
                <span>{copied ? "Tersalin" : "Salin"}</span>
              </button>

              {onRegenerate && (
                <button
                  type="button"
                  onClick={onRegenerate}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                  title="Buat ulang jawaban"
                >
                  <RotateCcw size={12} />
                  <span>Ulangi</span>
                </button>
              )}

              {onOpenKenariModal &&
                (message.content.includes("Kenari AI") || message.content.includes("Kenari API Key")) && (
                  <button
                    type="button"
                    onClick={onOpenKenariModal}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 border border-emerald-500/25 transition-colors cursor-pointer"
                    title="Buka Pengaturan Kenari API Key"
                  >
                    <KeyRound size={12} />
                    <span>Atur Kenari API Key</span>
                  </button>
                )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface MarkdownSegment {
  type: "code" | "math" | "text";
  language?: string;
  closed?: boolean;
  content: string;
}

function splitMarkdownSegments(content: string): MarkdownSegment[] {
  const segments: MarkdownSegment[] = [];
  const blockRegex = /```([a-zA-Z0-9_.:-]*)\r?\n([\s\S]*?)```|\$\$([\s\S]+?)\$\$/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = blockRegex.exec(content)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ type: "text", content: content.slice(lastIndex, match.index) });
    }
    if (match[3] !== undefined) {
      segments.push({
        type: "math",
        content: match[3].trim(),
        closed: true,
      });
    } else {
      segments.push({
        type: "code",
        language: match[1] || "code",
        content: match[2].trimEnd(),
        closed: true,
      });
    }
    lastIndex = blockRegex.lastIndex;
  }

  const remaining = content.slice(lastIndex);
  const unclosedFence = remaining.match(/```([a-zA-Z0-9_.:-]*)\r?\n?([\s\S]*)$/);
  if (unclosedFence && unclosedFence.index !== undefined) {
    const beforeFence = remaining.slice(0, unclosedFence.index);
    if (beforeFence) {
      segments.push({ type: "text", content: beforeFence });
    }
    segments.push({
      type: "code",
      language: unclosedFence[1] || "code",
      content: unclosedFence[2],
      closed: false,
    });
  } else if (remaining) {
    segments.push({ type: "text", content: remaining });
  }

  return segments;
}

function splitTableRow(rowLine: string): string[] {
  const trimmed = rowLine.trim().replace(/^\|/, "").replace(/\|$/, "");
  const cells: string[] = [];
  let current = "";
  for (let i = 0; i < trimmed.length; i++) {
    if (trimmed[i] === "\\" && trimmed[i + 1] === "|") {
      current += "|";
      i++;
    } else if (trimmed[i] === "|") {
      cells.push(current.trim());
      current = "";
    } else {
      current += trimmed[i];
    }
  }
  cells.push(current.trim());
  return cells;
}

function isTableSeparatorLine(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed.includes("|") && !trimmed.includes("-")) return false;
  const cells = splitTableRow(trimmed);
  return cells.length > 0 && cells.every((c) => /^:?-{2,}:?$/.test(c));
}

function parseTableAlignments(separatorLine: string): Array<"left" | "center" | "right"> {
  return splitTableRow(separatorLine).map((cell) => {
    const t = cell.trim();
    if (t.startsWith(":") && t.endsWith(":")) return "center";
    if (t.endsWith(":")) return "right";
    return "left";
  });
}

function MarkdownTable({
  headers,
  alignments,
  rows,
}: {
  headers: string[];
  alignments: Array<"left" | "center" | "right">;
  rows: string[][];
}) {
  const [copiedCsv, setCopiedCsv] = useState(false);

  const handleCopyCsv = async () => {
    const escapeCsv = (val: string) =>
      val.includes(",") || val.includes('"') || val.includes("\n")
        ? `"${val.replace(/"/g, '""')}"`
        : val;
    const csvLines = [
      headers.map(escapeCsv).join(","),
      ...rows.map((r) => headers.map((_, i) => escapeCsv(r[i] ?? "")).join(",")),
    ];
    const ok = await copyTextSafe(csvLines.join("\n"));
    if (ok) {
      setCopiedCsv(true);
      setTimeout(() => setCopiedCsv(false), 1800);
    }
  };

  return (
    <div className="my-3 rounded-2xl overflow-hidden border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#111216] shadow-xs">
      <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-200/80 dark:border-white/[0.08] bg-zinc-100/70 dark:bg-zinc-900/60 text-xs">
        <div className="flex items-center gap-2 font-semibold text-zinc-700 dark:text-zinc-300">
          <TableIcon size={13} className="text-emerald-500" />
          <span>Tabel ({rows.length} baris)</span>
        </div>
        <button
          type="button"
          onClick={handleCopyCsv}
          className="inline-flex items-center gap-1.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white cursor-pointer"
        >
          {copiedCsv ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
          <span>{copiedCsv ? "CSV Tersalin" : "Salin CSV"}</span>
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs sm:text-[13px]">
          <thead>
            <tr className="bg-zinc-50 dark:bg-zinc-900/40 border-b border-zinc-200 dark:border-white/10">
              {headers.map((header, idx) => (
                <th
                  key={idx}
                  style={{ textAlign: alignments[idx] || "left" }}
                  className="px-3.5 py-2.5 font-semibold text-zinc-900 dark:text-zinc-100 whitespace-nowrap"
                >
                  <FormattedInlineText text={header} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200/70 dark:divide-white/[0.06]">
            {rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className="hover:bg-zinc-50/90 dark:hover:bg-white/[0.03] transition-colors"
              >
                {headers.map((_, cIdx) => (
                  <td
                    key={cIdx}
                    style={{ textAlign: alignments[cIdx] || "left" }}
                    className="px-3.5 py-2.5 text-zinc-700 dark:text-zinc-300"
                  >
                    <FormattedInlineText text={row[cIdx] ?? ""} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const CALLOUT_STYLES: Record<
  string,
  { border: string; bg: string; labelColor: string; label: string; icon: React.ComponentType<{ size?: number | string; className?: string }> }
> = {
  NOTE: {
    border: "border-blue-500/40",
    bg: "bg-blue-500/10",
    labelColor: "text-blue-600 dark:text-blue-400",
    label: "Catatan",
    icon: Info,
  },
  TIP: {
    border: "border-emerald-500/40",
    bg: "bg-emerald-500/10",
    labelColor: "text-emerald-600 dark:text-emerald-400",
    label: "Tips",
    icon: Lightbulb,
  },
  IMPORTANT: {
    border: "border-violet-500/40",
    bg: "bg-violet-500/10",
    labelColor: "text-violet-600 dark:text-violet-400",
    label: "Penting",
    icon: Flame,
  },
  WARNING: {
    border: "border-amber-500/40",
    bg: "bg-amber-500/10",
    labelColor: "text-amber-600 dark:text-amber-400",
    label: "Peringatan",
    icon: AlertTriangle,
  },
  CAUTION: {
    border: "border-red-500/40",
    bg: "bg-red-500/10",
    labelColor: "text-red-600 dark:text-red-400",
    label: "Perhatian",
    icon: ShieldAlert,
  },
};

function RenderMarkdownTextBlock({ text }: { text: string }) {
  const lines = text.split(/\r?\n/);
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Horizontal Rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      elements.push(<hr key={`hr-${i}`} className="my-3 border-zinc-200 dark:border-white/10" />);
      i++;
      continue;
    }

    // GFM Table detection (header row with `|` followed by separator row `|---|`)
    if (
      trimmed.includes("|") &&
      i + 1 < lines.length &&
      isTableSeparatorLine(lines[i + 1])
    ) {
      const startIdx = i;
      const headers = splitTableRow(lines[i]);
      const alignments = parseTableAlignments(lines[i + 1]);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().includes("|") && lines[i].trim() !== "") {
        rows.push(splitTableRow(lines[i]));
        i++;
      }
      elements.push(
        <MarkdownTable
          key={`tbl-${startIdx}`}
          headers={headers}
          alignments={alignments}
          rows={rows}
        />
      );
      continue;
    }

    // Headings (# to ######)
    const headingMatch = trimmed.match(/^(#{1,6})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const headingClasses =
        level === 1
          ? "text-lg font-bold text-zinc-950 dark:text-white mt-3.5 mb-1.5"
          : level === 2
          ? "text-base font-bold text-zinc-900 dark:text-white mt-3 mb-1"
          : level === 3
          ? "text-sm font-bold text-zinc-900 dark:text-zinc-100 mt-2.5 mb-1"
          : "text-sm font-semibold text-zinc-800 dark:text-zinc-200 mt-2 mb-1";
      elements.push(
        <h4 key={`h-${i}`} className={headingClasses}>
          <FormattedInlineText text={headingMatch[2]} />
        </h4>
      );
      i++;
      continue;
    }

    // Blockquotes & GitHub Callout Alerts
    if (trimmed.startsWith(">")) {
      const quoteLines: string[] = [];
      const startIdx = i;
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }

      const alertMatch = quoteLines[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]$/i);
      if (alertMatch) {
        const alertType = alertMatch[1].toUpperCase();
        const cfg = CALLOUT_STYLES[alertType] || CALLOUT_STYLES.NOTE;
        const AlertIcon = cfg.icon;
        const bodyLines = quoteLines.slice(1);
        elements.push(
          <div
            key={`alert-${startIdx}`}
            className={`my-3 rounded-2xl border ${cfg.border} ${cfg.bg} px-4 py-3 space-y-1`}
          >
            <div className={`flex items-center gap-1.5 text-xs font-bold ${cfg.labelColor}`}>
              <AlertIcon size={14} />
              <span>{cfg.label}</span>
            </div>
            <div className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-200 space-y-1">
              {bodyLines.map((bLine, bIdx) => (
                <p key={bIdx}>
                  <FormattedInlineText text={bLine} />
                </p>
              ))}
            </div>
          </div>
        );
      } else {
        elements.push(
          <blockquote
            key={`q-${startIdx}`}
            className="border-l-2 border-emerald-500 pl-3 my-2 text-zinc-600 dark:text-zinc-400 italic space-y-1"
          >
            {quoteLines.map((qLine, qIdx) => (
              <p key={qIdx}>
                <FormattedInlineText text={qLine} />
              </p>
            ))}
          </blockquote>
        );
      }
      continue;
    }

    // Checklists / Task Lists (- [x] or - [ ])
    if (/^[-*]\s+\[(?:x|X| )\]\s+/.test(trimmed)) {
      const tasks: Array<{ checked: boolean; text: string }> = [];
      const startIdx = i;
      while (i < lines.length && /^[-*]\s+\[(?:x|X| )\]\s+/.test(lines[i].trim())) {
        const t = lines[i].trim();
        const checked = /^[-*]\s+\[(?:x|X)\]/.test(t);
        tasks.push({ checked, text: t.replace(/^[-*]\s+\[(?:x|X| )\]\s+/, "") });
        i++;
      }
      elements.push(
        <ul key={`chk-${startIdx}`} className="space-y-1.5 my-2">
          {tasks.map((task, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-sm">
              <span
                className={`mt-0.5 w-4 h-4 rounded-md border flex items-center justify-center shrink-0 ${
                  task.checked
                    ? "bg-emerald-500 border-emerald-500 text-white"
                    : "border-zinc-300 dark:border-zinc-600 bg-transparent"
                }`}
              >
                {task.checked && <Check size={11} strokeWidth={3} />}
              </span>
              <span
                className={
                  task.checked
                    ? "line-through text-zinc-400 dark:text-zinc-500"
                    : "text-zinc-700 dark:text-zinc-300"
                }
              >
                <FormattedInlineText text={task.text} />
              </span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Unordered Lists (- or *)
    if (/^[-*]\s+/.test(trimmed)) {
      const listLines: string[] = [];
      const startIdx = i;
      while (
        i < lines.length &&
        /^[-*]\s+/.test(lines[i].trim()) &&
        !/^[-*]\s+\[(?:x|X| )\]\s+/.test(lines[i].trim())
      ) {
        listLines.push(lines[i].trim().replace(/^[-*]\s+/, ""));
        i++;
      }
      elements.push(
        <ul
          key={`ul-${startIdx}`}
          className="space-y-1.5 my-2 pl-5 list-disc text-zinc-700 dark:text-zinc-300"
        >
          {listLines.map((item, lIdx) => (
            <li key={lIdx} className="pl-1">
              <FormattedInlineText text={item} />
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered Lists (1. ...)
    if (/^\d+\.\s+/.test(trimmed)) {
      const listLines: string[] = [];
      const startIdx = i;
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        listLines.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i++;
      }
      elements.push(
        <ol
          key={`ol-${startIdx}`}
          className="space-y-1.5 my-2 pl-5 list-decimal text-zinc-700 dark:text-zinc-300"
        >
          {listLines.map((item, lIdx) => (
            <li key={lIdx} className="pl-1">
              <FormattedInlineText text={item} />
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Collect contiguous paragraph lines until blank line or structural block
    const paraLines: string[] = [];
    const startIdx = i;
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !/^(#{1,6}\s+|[-*]\s+|\d+\.\s+|>\s?|(-{3,}|\*{3,}|_{3,})$)/.test(lines[i].trim()) &&
      !(lines[i].trim().includes("|") && i + 1 < lines.length && isTableSeparatorLine(lines[i + 1]))
    ) {
      paraLines.push(lines[i]);
      i++;
    }
    // Always consume a line no branch accepted, otherwise this loop never ends
    if (paraLines.length === 0) {
      paraLines.push(lines[i]);
      i++;
    }
    elements.push(
      <p key={`p-${startIdx}`} className="whitespace-pre-wrap">
        <FormattedInlineText text={paraLines.join("\n")} />
      </p>
    );
  }

  return <div className="space-y-2">{elements}</div>;
}

const REASONING_PHRASES_DEFAULT = [
  "Memahami konteks",
  "Membaca detail permintaan",
  "Menghubungkan informasi",
  "Menyusun jawaban",
];

const REASONING_PHRASES_DEEP = [
  "Menganalisis konteks secara mendalam",
  "Mengevaluasi struktur solusi",
  "Memverifikasi detail teknis",
  "Menyusun respons terbaik",
];

function RenderAssistantContent({
  content,
  isStreaming,
  effort,
}: {
  content: string;
  isStreaming?: boolean;
  effort?: string;
}) {
  const isDeepEffort =
    effort === "Ultracode" || effort === "Max" || effort === "Extra";

  if (isStreaming && !content.trim()) {
    return (
      <div data-reasoning-active="true" className="py-1.5">
        <ReasoningText
          phrases={isDeepEffort ? REASONING_PHRASES_DEEP : REASONING_PHRASES_DEFAULT}
          variant={isDeepEffort ? "scramble" : "cascade"}
          interval={1500}
          shimmerDuration={1.8}
          className="text-zinc-500 dark:text-zinc-400"
        />
      </div>
    );
  }

  const segments = splitMarkdownSegments(content);

  return (
    <div className="space-y-3 font-normal leading-relaxed">
      {isStreaming && (
        <div data-reasoning-active="true" className="pb-1">
          <ReasoningText
            phrases={isDeepEffort ? REASONING_PHRASES_DEEP : REASONING_PHRASES_DEFAULT}
            variant="swap"
            interval={2000}
            className="text-xs"
          />
        </div>
      )}
      {segments.map((segment, index) => {
        if (segment.type === "math") {
          return <MathBlock key={index} formula={segment.content} />;
        }

        if (segment.type === "code") {
          const langLower = (segment.language || "code").toLowerCase();

          // Render Interactive Chart when language is chart/recharts/graph or valid chart JSON
          if (
            segment.closed &&
            (langLower === "chart" ||
              langLower === "recharts" ||
              langLower === "graph" ||
              langLower === "json-chart" ||
              langLower === "json")
          ) {
            const chartSpec = tryParseChartSpec(segment.content);
            if (chartSpec) {
              return (
                <InteractiveChartBlock
                  key={index}
                  spec={chartSpec}
                  rawJson={segment.content}
                />
              );
            }
          }

          // Render Diagram when language is mermaid or flowchart
          if (segment.closed && (langLower === "mermaid" || langLower === "flowchart")) {
            return <DiagramBlock key={index} code={segment.content} />;
          }

          return (
            <RichCodeBlock
              key={index}
              code={segment.content}
              language={segment.language || "code"}
            />
          );
        }

        return <RenderMarkdownTextBlock key={index} text={segment.content} />;
      })}

      {isStreaming && (
        <span className="inline-block w-2 h-4 ml-1 bg-emerald-500 animate-pulse align-middle" />
      )}
    </div>
  );
}

function FormattedInlineText({ text }: { text: string }) {
  // Format image ![alt](url), link [label](url), bold **text**, inline `code`, strike ~~text~~, inline math $...$, italic *...*
  const parts = text.split(
    /(!\[[^\]]*\]\(https?:\/\/[^)]+\)|\[[^\]]+\]\(https?:\/\/[^)]+\)|\*\*[^*]+\*\*|`[^`]+`|~~[^~]+~~|\$[^$\n]+\$|\*[^*\n]+\*)/g
  );

  return (
    <>
      {parts.map((p, i) => {
        const imgMatch = p.match(/^!\[([^\]]*)\]\((https?:\/\/[^)]+)\)$/);
        if (imgMatch) {
          return (
            <img
              key={i}
              src={imgMatch[2]}
              alt={imgMatch[1]}
              className="my-2 max-h-64 rounded-xl border border-zinc-200 dark:border-white/10"
            />
          );
        }
        const linkMatch = p.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
        if (linkMatch) {
          return (
            <a
              key={i}
              href={linkMatch[2]}
              target="_blank"
              rel="noreferrer"
              className="text-emerald-600 dark:text-emerald-400 underline hover:opacity-80"
            >
              {linkMatch[1]}
            </a>
          );
        }
        if (p.startsWith("**") && p.endsWith("**") && p.length > 4) {
          return (
            <strong key={i} className="font-semibold text-zinc-950 dark:text-white">
              {p.slice(2, -2)}
            </strong>
          );
        }
        if (p.startsWith("`") && p.endsWith("`") && p.length > 2) {
          return (
            <code
              key={i}
              className="px-1.5 py-0.5 rounded-md text-xs font-mono bg-zinc-100 dark:bg-zinc-800/80 text-emerald-600 dark:text-emerald-400 border border-zinc-200 dark:border-white/5"
            >
              {p.slice(1, -1)}
            </code>
          );
        }
        if (p.startsWith("~~") && p.endsWith("~~") && p.length > 4) {
          return (
            <del key={i} className="line-through opacity-70">
              {p.slice(2, -2)}
            </del>
          );
        }
        if (p.startsWith("$") && p.endsWith("$") && p.length > 2) {
          return (
            <span
              key={i}
              className="px-1.5 py-0.5 rounded-md font-serif bg-zinc-100/80 dark:bg-white/[0.06] text-zinc-900 dark:text-zinc-100"
            >
              {p.slice(1, -1)}
            </span>
          );
        }
        if (p.startsWith("*") && p.endsWith("*") && p.length > 2) {
          return (
            <em key={i} className="italic">
              {p.slice(1, -1)}
            </em>
          );
        }
        return <span key={i}>{p}</span>;
      })}
    </>
  );
}
