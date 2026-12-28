import type {
  AIComposerSubmission,
  EffortLevel,
} from "@/components/ui/ai-prompt-composer-with-model-selector";
import type { ChatMessage } from "@/types/chat";
import type { TraceNode } from "@/components/ui/ai-thinking-and-tool-calls";
import {
  TraceLog,
  readEventStream,
  runPortfolioTool,
  type PortfolioSection,
} from "@/lib/zae-agent";
import { ZAE_MAX_ROUNDS } from "../../api/_zae-tools.js";

/* The chat's side of Zae Server (api/zae-server.js). The page only knows the two
 * public models below; which engine answers is decided on the server. */

const ENDPOINT = "/api/zae-server";

/* ─────────────── Models ─────────────── */

export type ModelProvider = "zae" | "zai";

export interface ZaeModel {
  /** Same ids as MODELS in api/zae-server.js */
  id: string;
  name: string;
  provider: ModelProvider;
  /** One short line under the name in the model menu. */
  note: string;
  /** Can look at pictures the visitor attaches. */
  vision: boolean;
  defaultEffort: EffortLevel;
}

export const ZAE_MODELS: ZaeModel[] = [
  {
    id: "zae-1",
    name: "ZaeAI 1.0",
    provider: "zae",
    note: "Model utama Zae Labs",
    vision: false,
    defaultEffort: "Medium",
  },
  {
    id: "glm-4.6v",
    name: "GLM-4.6V",
    provider: "zai",
    note: "Bisa melihat gambar",
    vision: true,
    defaultEffort: "Medium",
  },
];

/** Unknown or older ids go to the main model. */
export function findZaeModel(id?: string): ZaeModel {
  return ZAE_MODELS.find((model) => model.id === id) ?? ZAE_MODELS[0];
}

/* ─────────────── Connection ─────────────── */

const KEY_STORAGE = "zae_server_key_v1";
const OLD_KEY_STORAGE = "kenari_api_key_v1";

/** A key the owner saved in this browser before. Only used while the server has none. */
function getOwnKey(): string {
  try {
    const old = localStorage.getItem(OLD_KEY_STORAGE);
    if (old !== null) {
      if (!localStorage.getItem(KEY_STORAGE)) localStorage.setItem(KEY_STORAGE, old);
      localStorage.removeItem(OLD_KEY_STORAGE);
      localStorage.removeItem("kenari_models_cache_v1");
    }
    return localStorage.getItem(KEY_STORAGE)?.trim() ?? "";
  } catch {
    return "";
  }
}

function requestHeaders(): Record<string, string> {
  const key = getOwnKey();
  return { "Content-Type": "application/json", ...(key ? { "x-zae-key": key } : {}) };
}

const isJson = (res: Response) =>
  (res.headers.get("content-type") || "").includes("application/json");

/** Zae Server is missing or has no key at all; the caller can answer another way. */
export class ServerNotConnected extends Error {
  constructor() {
    super("Zae Server belum tersambung.");
  }
}

/** The chosen model gave no answer at all; another model still can. */
export class ModelUnavailable extends Error {}

const toError = (error: { code?: string; message: string }): Error =>
  error.code === "model" || error.code === "engine"
    ? new ModelUnavailable(error.message)
    : new Error(error.message);

/* ─────────────── Attachments ─────────────── */

const IMAGE_SIDE = 1280;
const isPicture = (file?: File) => Boolean(file?.type.startsWith("image/"));

/** A smaller JPEG copy, so a few photos fit in one request. */
async function shrinkImage(file: File): Promise<string> {
  const picture = await createImageBitmap(file);
  const scale = Math.min(1, IMAGE_SIDE / Math.max(picture.width, picture.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(picture.width * scale));
  canvas.height = Math.max(1, Math.round(picture.height * scale));
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas tidak tersedia.");
  context.fillStyle = "#fff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(picture, 0, 0, canvas.width, canvas.height);
  picture.close();
  return canvas.toDataURL("image/jpeg", 0.85);
}

type MessageContent = string | Array<{ type: string; text?: string; image_url?: { url: string } }>;

async function buildUserContent(
  submitData: AIComposerSubmission,
  trace: TraceLog
): Promise<MessageContent> {
  const { prompt, attachedFiles, files } = submitData;
  if (attachedFiles.length === 0 && files.length === 0) return prompt;

  const textParts: string[] = [
    prompt || `Tolong periksa ${files.length || attachedFiles.length} file lampiran berikut.`,
  ];
  const imageParts: Array<{ type: "image_url"; image_url: { url: string } }> = [];

  for (let i = 0; i < Math.max(files.length, attachedFiles.length); i++) {
    const file = files[i];
    const name = file?.name || attachedFiles[i];
    if (!name) continue;
    const isImage = isPicture(file);
    const done = trace.step({
      type: "tool",
      toolName: "read",
      primary: isImage ? "Lihat" : "Baca",
      args: { path: name },
    });

    if (file && isImage) {
      try {
        imageParts.push({ type: "image_url", image_url: { url: await shrinkImage(file) } });
        done({ details: [{ text: `Gambar dilampirkan (${Math.ceil(file.size / 1024)} KB)` }] });
      } catch {
        done({ status: "failed", details: [{ text: "Gambar gagal dibaca.", tone: "error" }] });
        textParts.push(`[Lampiran gambar yang gagal dibaca: ${name}]`);
      }
      continue;
    }

    const isTextLike =
      file &&
      (file.type.startsWith("text/") ||
        /\.(txt|md|json|csv|ts|tsx|js|jsx|py|html|css|yml|yaml|xml|sql|log)$/i.test(name));

    if (file && isTextLike && file.size <= 200 * 1024) {
      try {
        const rawText = await file.text();
        const isLong = rawText.length > 12000;
        const shown = isLong ? `${rawText.slice(0, 12000)}\n...(terpotong)` : rawText;
        textParts.push(`[Isi lampiran ${name}]:\n\`\`\`\n${shown}\n\`\`\``);
        const total = rawText.length.toLocaleString("id-ID");
        done({
          details: [
            { text: isLong ? `12.000 dari ${total} karakter dibaca` : `${total} karakter dibaca` },
          ],
        });
        continue;
      } catch {
        // Fallback below
      }
    }

    textParts.push(`[Lampiran file: ${name}]`);
    done({
      status: "failed",
      details: [{ text: "Isinya tidak bisa dibaca, cuma nama file yang dikirim.", tone: "error" }],
    });
  }

  const combinedText = textParts.join("\n\n").trim();
  return imageParts.length > 0
    ? [{ type: "text", text: combinedText }, ...imageParts]
    : combinedText;
}

/** Earlier messages as text; the last pictures go along again, so "what about this part?" works. */
async function buildHistory(
  history: ChatMessage[],
  filesOf: (messageId: string) => File[],
  withPictures: boolean
): Promise<ServerMessage[]> {
  const recent = history.slice(-6);
  const pictured = withPictures
    ? [...recent].reverse().find((message) => filesOf(message.id).some(isPicture))
    : undefined;
  const pictures = pictured
    ? await Promise.all(
        filesOf(pictured.id).filter(isPicture).map((file) => shrinkImage(file).catch(() => ""))
      )
    : [];
  return recent.flatMap((message): ServerMessage[] => {
    const images = message === pictured ? pictures.filter(Boolean) : [];
    if (images.length > 0) {
      return [
        {
          role: "user",
          content: [
            { type: "text", text: message.content.trim() || "Ini gambarnya." },
            ...images.map((url) => ({ type: "image_url", image_url: { url } })),
          ],
        },
      ];
    }
    return message.content.trim() ? [{ role: message.role, content: message.content }] : [];
  });
}

/* ─────────────── Chat ─────────────── */

interface ServerMessage {
  role: "user" | "assistant" | "tool";
  content: MessageContent;
  tool_calls?: Array<{
    id: string;
    type: "function";
    function: { name: string; arguments: string };
  }>;
  tool_call_id?: string;
}

export interface ServerChatOptions {
  submitData: AIComposerSubmission;
  historyMessages?: ChatMessage[];
  /** Files that came with an earlier message, while the page still has them. */
  filesOf?: (messageId: string) => File[];
  onText: (text: string) => void;
  /** Steps taken so far: thinking, files read, tools used. */
  onTrace?: (nodes: TraceNode[]) => void;
  /** What the portfolio tools can read. Without it the model gets no tools. */
  portfolio?: PortfolioSection[];
  signal?: AbortSignal;
}

/** Streams one answer, running the portfolio tools the model asks for along the way. */
export async function streamServerChat({
  submitData,
  historyMessages = [],
  filesOf = () => [],
  onText,
  onTrace,
  portfolio = [],
  signal,
}: ServerChatOptions): Promise<void> {
  const trace = new TraceLog((nodes) => onTrace?.(nodes));
  const model = findZaeModel(submitData.modelId);
  const messages = await buildHistory(
    historyMessages,
    filesOf,
    model.vision && !submitData.files.some(isPicture)
  );
  messages.push({ role: "user", content: await buildUserContent(submitData, trace) });

  let answer = "";

  // One request per round; a round that asks for tools is followed by another one.
  for (let round = 0; round <= ZAE_MAX_ROUNDS; round++) {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: requestHeaders(),
      signal,
      body: JSON.stringify({
        model: model.id,
        mode: submitData.mode,
        effort: submitData.effort,
        tools: portfolio.length > 0,
        messages,
      }),
    });
    if (!response.ok || !(response.headers.get("content-type") || "").includes("event-stream")) {
      throw await serverError(response);
    }

    const before = answer ? `${answer}\n\n` : "";
    const reply = await readReply(
      response,
      (text) => {
        answer = before + text;
        onText(answer);
      },
      trace,
      signal
    );
    if (signal?.aborted) return;
    if (reply.error || !reply.finished) {
      const reason = reply.error ?? {
        message: "Jawabannya terputus karena terlalu lama. Coba tekan Ulangi.",
      };
      if (!answer) throw toError(reason);
      onText(`${answer}\n\n*${reason.message}*`);
      return;
    }
    if (reply.calls.length === 0 || round === ZAE_MAX_ROUNDS) {
      if (!answer) throw new Error("Jawabannya kosong. Coba tekan Ulangi.");
      return;
    }

    messages.push({
      role: "assistant",
      content: reply.text,
      tool_calls: reply.calls.map((call) => ({
        id: call.id,
        type: "function",
        function: { name: call.name, arguments: call.rawArgs || "{}" },
      })),
    });
    for (const call of reply.calls) {
      let args: Record<string, unknown> = {};
      try {
        args = JSON.parse(call.rawArgs || "{}");
      } catch {
        // Broken arguments: the tool answers that nothing matched
      }
      messages.push({
        role: "tool",
        tool_call_id: call.id,
        content: runPortfolioTool({ id: call.id, name: call.name, args }, portfolio, trace),
      });
    }
  }
}

async function serverError(response: Response): Promise<Error> {
  // A page instead of JSON means there is no server function at this address
  if (!isJson(response)) {
    return response.status === 413
      ? new Error("Lampirannya terlalu besar. Kurangi jumlah atau ukurannya.")
      : response.status >= 500
      ? new Error("Zae Server lagi gangguan. Coba lagi sebentar ya.")
      : new ServerNotConnected();
  }
  const error = (await response.json().catch(() => null))?.error;
  if (error?.code === "not_configured") return new ServerNotConnected();
  return toError(error?.message ? error : { message: "Zae Server lagi gangguan. Coba lagi sebentar ya." });
}

/** Some models write their thinking into the answer as <think>…</think>, and GLM can put
 *  <|begin_of_box|> marks around its answer. */
function splitThinkTag(reply: string): { thought: string; text: string } {
  const raw = reply.replace(/<\|(?:begin|end)_of_box\|>/g, "").replace(/<\|[a-z_]*\|?$/, "");
  const start = raw.match(/^\s*<think>/);
  if (!start) {
    // The tag itself can still be arriving
    return "<think>".startsWith(raw.trimStart()) ? { thought: "", text: "" } : { thought: "", text: raw };
  }
  const end = raw.indexOf("</think>");
  if (end < 0) return { thought: raw.slice(start[0].length).replace(/<[^>]*$/, ""), text: "" };
  return {
    thought: raw.slice(start[0].length, end),
    text: raw.slice(end + "</think>".length).trimStart(),
  };
}

interface StreamedCall {
  id: string;
  name: string;
  rawArgs: string;
}

interface ReplyDelta {
  content?: string;
  reasoning_content?: string;
  tool_calls?: Array<{
    index?: number;
    id?: string;
    function?: { name?: string; arguments?: string };
  }>;
}

/** Reads one streamed reply: thinking goes to the trace, text to `onText`. */
async function readReply(
  response: Response,
  onText: (text: string) => void,
  trace: TraceLog,
  signal?: AbortSignal
): Promise<{
  text: string;
  calls: StreamedCall[];
  error?: { code?: string; message: string };
  finished: boolean;
}> {
  const calls: StreamedCall[] = [];
  let raw = "";
  let text = "";
  let taggedThought = 0;
  let error: { code?: string; message: string } | undefined;
  let finished = false;

  const handleDelta = (delta: ReplyDelta) => {
    trace.think(delta.reasoning_content || "");
    if (delta.content) {
      raw += delta.content;
      const split = splitThinkTag(raw);
      trace.think(split.thought.slice(taggedThought));
      taggedThought = split.thought.length;
      if (split.text && split.text !== text) {
        trace.endThought();
        text = split.text;
        onText(text);
      }
    }
    for (const piece of delta.tool_calls || []) {
      const index = piece.index ?? calls.length;
      calls[index] ??= { id: "", name: "", rawArgs: "" };
      const call = calls[index];
      call.id = piece.id || call.id || `call_${index}`;
      call.name = piece.function?.name || call.name;
      call.rawArgs += piece.function?.arguments || "";
    }
  };

  try {
    await readEventStream(
      response.body!,
      (payload) => {
        if (payload === "[DONE]") {
          finished = true;
          return;
        }
        try {
          const chunk = JSON.parse(payload);
          if (chunk.error) error = chunk.error;
          if (chunk.choices?.[0]?.delta) handleDelta(chunk.choices[0].delta);
        } catch {
          // Ignore a broken line
        }
      },
      signal
    );
  } catch (err) {
    // A dropped connection keeps what has arrived; `finished` stays false
    if (!signal?.aborted) console.error("Zae Server stream:", err);
  }
  trace.endThought();
  return { text, calls: calls.filter((call) => call?.name), error, finished };
}
