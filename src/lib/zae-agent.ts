import type { TraceNode } from "@/components/ui/ai-thinking-and-tool-calls";
import { ZAE_MAX_ROUNDS } from "../../api/_zae-tools.js";

/* The working part behind "thinking" and "tool calls" in Zae AI. Every step the
 * chat shows is recorded here while it happens; nothing is played back. */

const ZAE_CHAT_ENDPOINT = "/api/zae-chat";
const OFFLINE_REPLY =
  "Aku lagi nggak bisa nyambung ke otak AI-ku nih, cek koneksi atau coba lagi sebentar ya.";

/** One part of the portfolio as the chat can read it. */
export interface PortfolioSection {
  /** Same ids as ZAE_SECTIONS in api/_zae-tools.js */
  id: string;
  title: string;
  items: { title: string; text?: string; href?: string }[];
}

/* ─────────────── Trace: what the assistant did, in order ─────────────── */

/** "**Heading**\n\ntext" → one line per paragraph, without a half-written bold mark. */
function toSentences(text: string): string[] {
  const parts = text
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);
  const last = parts.length - 1;
  if (last >= 0 && (parts[last].match(/\*\*/g) ?? []).length % 2 === 1) {
    parts[last] = parts[last].replace(/\*\*(?!.*\*\*)/, "");
  }
  return parts.filter(Boolean);
}

export class TraceLog {
  private nodes: TraceNode[] = [];
  private thought = "";
  private thoughtStart = 0;
  private thoughtIndex = -1;
  private count = 0;

  constructor(private onChange: (nodes: TraceNode[]) => void) {}

  private set(index: number, patch: Partial<TraceNode>) {
    this.nodes = this.nodes.map((node, i) => (i === index ? { ...node, ...patch } : node));
    this.onChange(this.nodes);
  }

  private add(node: TraceNode): number {
    this.nodes = [...this.nodes, { ...node, id: `step-${this.count++}`, status: "running" }];
    this.onChange(this.nodes);
    return this.nodes.length - 1;
  }

  /** Next piece of the model's own thinking. */
  think(piece: string) {
    if (!piece) return;
    this.thought += piece;
    const sentences = toSentences(this.thought);
    if (sentences.length === 0) return;
    if (this.thoughtIndex < 0) {
      this.thoughtStart = Date.now();
      this.thoughtIndex = this.add({ type: "reasoning", sentences });
    } else {
      this.set(this.thoughtIndex, { sentences });
    }
  }

  endThought() {
    if (this.thoughtIndex >= 0) {
      this.set(this.thoughtIndex, {
        status: "completed",
        durationSeconds: (Date.now() - this.thoughtStart) / 1000,
      });
    }
    this.thought = "";
    this.thoughtIndex = -1;
  }

  /** Records a step and returns the function that closes it. */
  step(node: TraceNode): (result: Partial<TraceNode>) => void {
    this.endThought();
    const index = this.add(node);
    return (result) => this.set(index, { status: "completed", ...result });
  }
}

/* ─────────────── Tools (they only read what the page already shows) ─────────────── */

export interface ToolCall {
  id?: string;
  name: string;
  args: Record<string, unknown>;
  signature?: string;
}

const lineOf = (item: PortfolioSection["items"][number]) =>
  [item.title, item.text, item.href].filter(Boolean).join(" — ");

const words = (text: string) => text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];

function searchPortfolio(portfolio: PortfolioSection[], query: string) {
  const wanted = [...new Set(words(query))].filter((w) => w.length > 1);
  if (wanted.length === 0) return [];
  return portfolio
    .flatMap((section) =>
      section.items.map((item) => {
        const text = `${section.id} ${section.title} ${lineOf(item)}`.toLowerCase();
        return { section, item, score: wanted.filter((w) => text.includes(w)).length };
      })
    )
    .filter((hit) => hit.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8);
}

/** Runs one tool call, shows it in the trace and returns the text for the model. */
export function runPortfolioTool(
  call: ToolCall,
  portfolio: PortfolioSection[],
  trace: TraceLog
): string {
  if (call.name === "cari_portofolio") {
    const query = String(call.args.kata_kunci ?? "").trim();
    const done = trace.step({
      type: "search",
      toolName: "search",
      primary: "Cari",
      secondary: query || "(kosong)",
    });
    const hits = searchPortfolio(portfolio, query);
    if (hits.length === 0) {
      done({ details: [{ text: "Tidak ada yang cocok.", tone: "muted" }] });
      return `Tidak ada hasil untuk "${query}".`;
    }
    done({ details: hits.map((h) => ({ text: `${h.section.title} · ${h.item.title}` })) });
    return hits.map((h) => `[${h.section.title}] ${lineOf(h.item)}`).join("\n");
  }

  if (call.name === "baca_bagian") {
    const id = String(call.args.bagian ?? "").trim().toLowerCase();
    const section = portfolio.find((s) => s.id === id);
    const done = trace.step({
      type: "tool",
      toolName: "read",
      primary: "Baca",
      args: { path: section?.title ?? (id || "bagian") },
    });
    if (!section) {
      done({ status: "failed", details: [{ text: "Bagian ini tidak ada.", tone: "error" }] });
      return `Bagian "${id}" tidak ada. Pilihan: ${portfolio.map((s) => s.id).join(", ")}.`;
    }
    done({ details: section.items.map((item) => ({ text: item.title })) });
    return section.items.map((item) => `- ${lineOf(item)}`).join("\n");
  }

  trace.step({ type: "tool", primary: "Alat", secondary: call.name })({ status: "failed" });
  return `Alat "${call.name}" tidak tersedia.`;
}

/* ─────────────── Server-sent events ─────────────── */

/** Calls `onData` with the payload of every "data:" line. */
export async function readEventStream(
  body: ReadableStream<Uint8Array>,
  onData: (payload: string) => void,
  signal?: AbortSignal
) {
  const reader = body.getReader();
  const decoder = new TextDecoder("utf-8");
  let buffer = "";
  const handle = (raw: string) => {
    const line = raw.trim();
    if (line.startsWith("data:")) onData(line.slice(5).trim());
  };
  while (true) {
    if (signal?.aborted) {
      await reader.cancel().catch(() => {});
      return;
    }
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() || "";
    lines.forEach(handle);
  }
  if (buffer) handle(buffer);
}

/* ─────────────── Zae AI's own brain (api/zae-chat.js) ─────────────── */

export interface ZaeReplyOptions {
  message: string;
  history: Array<{ role: "user" | "assistant"; text: string }>;
  effort?: string;
  portfolio: PortfolioSection[];
  onText: (text: string) => void;
  onTrace: (nodes: TraceNode[]) => void;
  signal?: AbortSignal;
}

export async function streamZaeReply({
  message,
  history,
  effort,
  portfolio,
  onText,
  onTrace,
  signal,
}: ZaeReplyOptions): Promise<void> {
  const trace = new TraceLog(onTrace);
  const steps: Array<{ text: string; calls: Array<ToolCall & { result: string }> }> = [];
  let answer = "";
  const say = (piece: string) => {
    answer += piece;
    onText(answer);
  };

  try {
    // One request per round; the server answers without tools in the last one.
    for (let round = 0; round <= ZAE_MAX_ROUNDS; round++) {
      const res = await fetch(ZAE_CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, history, effort, steps }),
        signal,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      if (!res.body || !(res.headers.get("content-type") || "").includes("text/event-stream")) {
        const data = await res.json();
        onText(data.reply || "Maaf, aku belum bisa jawab itu.");
        return;
      }

      const calls: ToolCall[] = [];
      let said = "";
      await readEventStream(
        res.body,
        (payload) => {
          const event = JSON.parse(payload);
          if (event.type === "thought") {
            trace.think(event.text);
          } else if (event.type === "text") {
            trace.endThought();
            // Something was said before the tool ran: start the answer on a new line.
            if (!said && answer) say("\n\n");
            said += event.text;
            say(event.text);
          } else if (event.type === "call") {
            calls.push(event);
          } else if (event.type === "error") {
            throw new Error(event.message);
          }
        },
        signal
      );
      trace.endThought();
      if (signal?.aborted) return;
      if (calls.length === 0 || round === ZAE_MAX_ROUNDS) {
        if (!answer) onText("Maaf, aku belum bisa jawab itu.");
        return;
      }
      steps.push({
        text: said,
        calls: calls.map((call) => ({
          ...call,
          result: runPortfolioTool(call, portfolio, trace),
        })),
      });
    }
  } catch (err) {
    if (signal?.aborted) return;
    console.error("Zae AI error:", err);
    trace.endThought();
    onText(answer ? `${answer}\n\n${OFFLINE_REPLY}` : OFFLINE_REPLY);
  }
}
