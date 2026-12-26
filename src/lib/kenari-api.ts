import {
  AIComposerSubmission,
  EffortLevel,
} from "@/components/ui/ai-prompt-composer-with-model-selector";
import { ChatMessage } from "@/types/chat";

const KENARI_STORAGE_KEY = "kenari_api_key_v1";
const KENARI_MODELS_CACHE_KEY = "kenari_models_cache_v1";
export const KENARI_UPDATED_EVENT = "zaeai:kenari-updated";

export function notifyKenariUpdated(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(KENARI_UPDATED_EVENT));
  }
}

export type ModelProvider =
  | "qwen"
  | "openai"
  | "anthropic"
  | "google"
  | "deepseek"
  | "kimi"
  | "glm"
  | "meta"
  | "mistral"
  | "xai"
  | "perplexity"
  | "cohere"
  | "kenari";

export interface KenariCatalogModel {
  id: string;
  name: string;
  provider: ModelProvider;
  providerLabel: string;
  isFree?: boolean;
  contextLength?: number;
  defaultEffort: EffortLevel;
  efforts: EffortLevel[];
}

export const DEFAULT_FAVORITE_MODEL_IDS = [
  "qwen3.8-max",
  "claude-sonnet-5-5",
  "claude-fable-5",
  "gpt-6-2-astra",
  "gemini-3-8-flash",
  "deepseek-v4-pro",
];

/**
 * Infer authentic model provider from Kenari model ID and metadata
 */
export function detectProviderFromModelId(id: string, ownedBy = ""): ModelProvider {
  const lower = `${id} ${ownedBy}`.toLowerCase();
  const slug = id.split("/").pop()?.toLowerCase() || lower;

  if (lower.includes("qwen") || lower.includes("alibaba") || lower.includes("qwq")) {
    return "qwen";
  }
  if (
    lower.includes("claude") ||
    lower.includes("anthropic") ||
    slug.startsWith("fable") ||
    slug.startsWith("sonnet") ||
    slug.startsWith("opus") ||
    slug.startsWith("haiku")
  ) {
    return "anthropic";
  }
  if (
    lower.includes("gpt") ||
    lower.includes("openai") ||
    /^o[134](-|$)/.test(slug) ||
    slug.startsWith("chatgpt")
  ) {
    return "openai";
  }
  if (lower.includes("gemini") || lower.includes("google") || lower.includes("gemma")) {
    return "google";
  }
  if (lower.includes("deepseek")) {
    return "deepseek";
  }
  if (lower.includes("kimi") || lower.includes("moonshot")) {
    return "kimi";
  }
  if (lower.includes("glm") || lower.includes("zhipu") || lower.includes("z-ai") || lower.includes("chatglm")) {
    return "glm";
  }
  if (lower.includes("llama") || lower.includes("meta")) {
    return "meta";
  }
  if (
    lower.includes("mistral") ||
    lower.includes("mixtral") ||
    lower.includes("codestral") ||
    lower.includes("pixtral") ||
    lower.includes("devstral")
  ) {
    return "mistral";
  }
  if (lower.includes("grok") || lower.includes("x-ai") || lower.includes("xai")) {
    return "xai";
  }
  if (lower.includes("sonar") || lower.includes("perplexity")) {
    return "perplexity";
  }
  if (lower.includes("command") || lower.includes("cohere")) {
    return "cohere";
  }
  return "kenari";
}

export function getProviderDisplayName(provider: ModelProvider): string {
  switch (provider) {
    case "qwen":
      return "Alibaba Qwen";
    case "anthropic":
      return "Anthropic";
    case "openai":
      return "OpenAI";
    case "google":
      return "Google";
    case "deepseek":
      return "DeepSeek";
    case "kimi":
      return "Moonshot AI";
    case "glm":
      return "Zhipu AI";
    case "meta":
      return "Meta";
    case "mistral":
      return "Mistral AI";
    case "xai":
      return "xAI";
    case "perplexity":
      return "Perplexity";
    case "cohere":
      return "Cohere";
    default:
      return "Kenari AI";
  }
}

export function formatKenariModelName(rawId: string, apiName?: string): string {
  const isFree = rawId.endsWith(":free");
  if (apiName && apiName.trim()) {
    const cleaned = apiName
      .replace(/^[^:]+:\s*/i, "")
      .replace(/\s*\(free\)\s*$/i, "")
      .trim();
    if (cleaned) return cleaned;
  }

  const withoutPrefix = rawId.includes("/") ? rawId.split("/").slice(1).join("/") : rawId;
  const withoutFree = withoutPrefix.replace(/:free$/i, "");
  const parts = withoutFree.split(/[-_]+/).filter(Boolean);

  const formatted = parts
    .map((part) => {
      const p = part.toLowerCase();
      if (p === "gpt") return "GPT";
      if (p === "glm") return "GLM";
      if (p === "qwen") return "Qwen";
      if (p === "deepseek") return "DeepSeek";
      if (p === "grok") return "Grok";
      if (p === "kimi") return "Kimi";
      if (p === "ai") return "AI";
      if (/^v\d/.test(p)) return p.toUpperCase();
      if (/^\d+$/.test(part)) return part;
      return part.charAt(0).toUpperCase() + part.slice(1);
    })
    .join(" ");

  return formatted + (isFree ? "" : "");
}

interface RawKenariModelEntry {
  id: string;
  name?: string;
  owned_by?: string;
  context_length?: number;
  pricing?: {
    free?: boolean;
    prompt?: string | number;
    completion?: string | number;
  };
}

export function normalizeKenariModel(raw: RawKenariModelEntry): KenariCatalogModel {
  const provider = detectProviderFromModelId(raw.id, raw.owned_by || "");
  const isFree =
    raw.id.endsWith(":free") ||
    Boolean(raw.pricing?.free) ||
    (raw.pricing?.prompt === "0" && raw.pricing?.completion === "0");

  return {
    id: raw.id,
    name: formatKenariModelName(raw.id, raw.name),
    provider,
    providerLabel: getProviderDisplayName(provider),
    isFree,
    contextLength: raw.context_length,
    defaultEffort: raw.id.includes("lite") || raw.id.includes("flash") ? "Medium" : "High",
    efforts: ["Low", "Medium", "High", "Extra", "Max", "Ultracode"],
  };
}

export function clearKenariModelsCache(): void {
  try {
    localStorage.removeItem(KENARI_MODELS_CACHE_KEY);
  } catch {
    // Ignore storage removal failures
  }
}

export function getCachedKenariModels(): KenariCatalogModel[] {
  if (!hasKenariApiKey()) return [];
  try {
    const saved = localStorage.getItem(KENARI_MODELS_CACHE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return [];
}

export interface FetchKenariModelsResult {
  models: KenariCatalogModel[];
  source: "live" | "cache" | "empty";
  error?: string;
}

async function requestModelsFromKenari(apiKey: string): Promise<{
  models: KenariCatalogModel[] | null;
  statusCode?: number;
  error?: string;
}> {
  const attempts: Array<{ url: string; withAuth: boolean }> = [
    { url: "https://kenari.id/v1/models", withAuth: true },
    { url: "https://kenari.id/v1/models", withAuth: false },
    { url: "/api/kenari/models", withAuth: true },
  ];

  let lastStatus: number | undefined;
  let lastError: string | undefined;

  for (const attempt of attempts) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 7000);
      const headers: Record<string, string> = {};
      if (attempt.withAuth && apiKey) {
        headers.Authorization = `Bearer ${apiKey}`;
      }
      const res = await fetch(attempt.url, { headers, signal: controller.signal });
      clearTimeout(timeout);

      lastStatus = res.status;
      if (res.status === 401 || res.status === 403) {
        return {
          models: null,
          statusCode: res.status,
          error: `Autentikasi Kenari ditolak (${res.status}). Periksa kembali API Key Anda.`,
        };
      }
      if (!res.ok) continue;

      const json = (await res.json()) as { data?: RawKenariModelEntry[] };
      if (Array.isArray(json?.data) && json.data.length > 0) {
        const normalized = json.data
          .filter((item) => item && typeof item.id === "string" && item.id.trim().length > 0)
          .map(normalizeKenariModel);

        if (normalized.length > 0) {
          return { models: normalized, statusCode: 200 };
        }
      }
    } catch (err) {
      lastError = err instanceof Error ? err.message : "Gagal menghubungi server kenari.id";
    }
  }

  return { models: null, statusCode: lastStatus, error: lastError };
}

/**
 * Fetch ALL models dynamically from Kenari AI (https://kenari.id/v1/models).
 * When no Kenari API Key is installed or live models are unavailable, returns [] (never dummy models).
 */
export async function fetchKenariModels(): Promise<FetchKenariModelsResult> {
  const apiKey = getKenariApiKey();
  if (!apiKey || !hasKenariApiKey()) {
    return { models: [], source: "empty" };
  }

  const res = await requestModelsFromKenari(apiKey);
  if (res.models && res.models.length > 0) {
    try {
      localStorage.setItem(KENARI_MODELS_CACHE_KEY, JSON.stringify(res.models));
    } catch {
      // Ignore cache quota failures
    }
    return { models: res.models, source: "live" };
  }

  const cached = getCachedKenariModels();
  if (cached.length > 0) {
    return { models: cached, source: "cache", error: res.error };
  }

  return { models: [], source: "empty", error: res.error };
}

export interface VerifyKenariKeyResult {
  ok: boolean;
  connected: boolean;
  modelCount: number;
  models: KenariCatalogModel[];
  message: string;
}

/**
 * Save Kenari API Key, test connectivity to https://kenari.id/v1/models, and load live models immediately.
 */
export async function installAndVerifyKenariKey(
  rawKey: string,
  options?: { persistOnOffline?: boolean }
): Promise<VerifyKenariKeyResult> {
  const trimmed = rawKey.trim();
  if (!trimmed) {
    return {
      ok: false,
      connected: false,
      modelCount: 0,
      models: [],
      message: "Masukkan API Key Kenari terlebih dahulu.",
    };
  }
  if (trimmed.length < 8) {
    return {
      ok: false,
      connected: false,
      modelCount: 0,
      models: [],
      message: "API Key terlalu pendek (minimal 8 karakter, contoh: kn-...).",
    };
  }

  const res = await requestModelsFromKenari(trimmed);
  if (res.statusCode === 401 || res.statusCode === 403) {
    return {
      ok: false,
      connected: false,
      modelCount: 0,
      models: [],
      message: res.error || "API Key tidak valid atau ditolak server Kenari.",
    };
  }

  if (res.models && res.models.length > 0) {
    setKenariApiKey(trimmed);
    try {
      localStorage.setItem(KENARI_MODELS_CACHE_KEY, JSON.stringify(res.models));
    } catch {
      // Ignore storage errors
    }
    notifyKenariUpdated();
    return {
      ok: true,
      connected: true,
      modelCount: res.models.length,
      models: res.models,
      message: `API Key terpasang & terhubung! ${res.models.length} model live dari kenari.id dimuat.`,
    };
  }

  if (options?.persistOnOffline !== false) {
    setKenariApiKey(trimmed);
    notifyKenariUpdated();
    return {
      ok: true,
      connected: false,
      modelCount: 0,
      models: [],
      message:
        "API Key disimpan di browser, tetapi gagal menarik daftar model live dari kenari.id saat ini. Coba tekan Muat Ulang di pemilih model.",
    };
  }

  return {
    ok: false,
    connected: false,
    modelCount: 0,
    models: [],
    message: res.error || "Gagal menghubungi server kenari.id.",
  };
}

/**
 * Retrieve saved Kenari API key from localStorage or Vite environment variable
 */
export function getKenariApiKey(): string {
  try {
    const local = localStorage.getItem(KENARI_STORAGE_KEY);
    if (local && local.trim()) return local.trim();
  } catch {
    // Ignore localStorage access failures
  }

  const envKey = ((import.meta as ImportMeta & { env?: Record<string, string> }).env?.VITE_KENARI_API_KEY) || "";
  return envKey.trim();
}

/**
 * Persist or remove Kenari API key in localStorage and broadcast state change
 */
export function setKenariApiKey(key: string): void {
  try {
    if (key.trim()) {
      localStorage.setItem(KENARI_STORAGE_KEY, key.trim());
    } else {
      localStorage.removeItem(KENARI_STORAGE_KEY);
      localStorage.removeItem(KENARI_MODELS_CACHE_KEY);
    }
  } catch {
    // Ignore localStorage write failures
  }
  notifyKenariUpdated();
}

/**
 * Check if a valid Kenari API key is configured
 */
export function hasKenariApiKey(): boolean {
  const key = getKenariApiKey();
  return Boolean(key && key.length >= 8);
}

/**
 * Resolve Auto routing or forward the exact Kenari model ID directly
 */
export function mapToKenariModel(modelId: string, prompt = ""): string {
  if (!modelId || modelId === "auto") {
    const cached = getCachedKenariModels();
    const isTechnical = /code|refactor|bug|react|typescript|sql|api|grafik|chart/i.test(prompt);
    if (cached.length > 0) {
      const preferred = isTechnical
        ? cached.find((m) => m.provider === "qwen" || m.provider === "anthropic")
        : cached.find((m) => m.provider === "qwen" || m.provider === "deepseek");
      return preferred?.id || cached[0].id;
    }
    return isTechnical ? "qwen/qwen3-coder" : "qwen3.8-max";
  }
  return modelId;
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Gagal membaca gambar lampiran."));
    reader.readAsDataURL(file);
  });
}

async function buildUserMessageContent(
  submitData: AIComposerSubmission
): Promise<string | Array<{ type: string; text?: string; image_url?: { url: string } }>> {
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

    if (file && file.type.startsWith("image/") && file.size <= 4 * 1024 * 1024) {
      try {
        const dataUrl = await readFileAsDataUrl(file);
        imageParts.push({ type: "image_url", image_url: { url: dataUrl } });
        continue;
      } catch {
        textParts.push(`[Lampiran gambar: ${name}]`);
        continue;
      }
    }

    const isTextLike =
      file &&
      (file.type.startsWith("text/") ||
        /\.(txt|md|json|csv|ts|tsx|js|jsx|py|html|css|yml|yaml|xml|sql|log)$/i.test(name));

    if (file && isTextLike && file.size <= 200 * 1024) {
      try {
        const rawText = await file.text();
        const truncated =
          rawText.length > 12000 ? `${rawText.slice(0, 12000)}\n...(terpotong)` : rawText;
        textParts.push(`[Isi lampiran ${name}]:\n\`\`\`\n${truncated}\n\`\`\``);
        continue;
      } catch {
        // Fallback below
      }
    }

    textParts.push(`[Lampiran file: ${name}]`);
  }

  const combinedText = textParts.join("\n\n").trim();
  if (imageParts.length > 0) {
    return [{ type: "text", text: combinedText }, ...imageParts];
  }
  return combinedText;
}

export interface StreamKenariOptions {
  submitData: AIComposerSubmission;
  historyMessages?: ChatMessage[];
  onChunk: (chunk: string) => void;
  signal?: AbortSignal;
}

/**
 * Stream real AI completion from Kenari AI (https://kenari.id/v1)
 */
export async function streamKenariChat({
  submitData,
  historyMessages = [],
  onChunk,
  signal,
}: StreamKenariOptions): Promise<string> {
  const apiKey = getKenariApiKey();

  if (!apiKey) {
    throw new Error(
      "API Key Kenari belum diatur. Masukkan API key dari https://kenari.id (berawalan 'kn-') pada pengaturan."
    );
  }

  const kenariModel = mapToKenariModel(submitData.modelId, submitData.prompt);
  const effortLower = submitData.effort.toLowerCase();
  const effortHint =
    effortLower === "low"
      ? "Berikan jawaban yang ringkas, langsung ke inti, dan efisien."
      : effortLower === "ultracode"
      ? "Mode Ultracode aktif: lakukan dekomposisi masalah secara menyeluruh, verifikasi edge-case, dan rencanakan langkah teknis paling matang sebelum menjawab."
      : effortLower === "max"
      ? "Berikan analisis yang sangat mendalam, sistematis, dan terverifikasi langkah demi langkah."
      : effortLower === "extra" || effortLower === "xhigh"
      ? "Berikan analisis mendalam dengan verifikasi ekstra pada detail teknis."
      : effortLower === "high"
      ? "Berikan penjelasan komprehensif dengan penalaran yang jelas."
      : "Berikan jawaban seimbang, jelas, dan terstruktur.";

  const modeHint =
    submitData.mode === "Plan"
      ? "Mode aktif: Plan — fokus menyusun arsitektur, langkah kerja terurut, serta identifikasi risiko sebelum implementasi."
      : submitData.mode === "Ask"
      ? "Mode aktif: Ask — berikan penjelasan konseptual yang jernih, akurat, dan mudah dicerna."
      : "Mode aktif: Build — berikan solusi praktis beserta contoh kode siap pakai yang bersih.";

  const richCapabilitiesHint = `
Kemampuan tampilan antarmuka ZaeAI yang didukung penuh:
1. Tabel Markdown standar GFM (| Kolom 1 | Kolom 2 |) dengan alignment yang rapi.
2. Grafik interaktif: Bila pengguna meminta grafik/chart/statistik/visualisasi data, tulis blok fenced \`\`\`chart berisi JSON valid: {"type":"bar"|"line"|"area"|"pie","title":"Judul","xKey":"label","series":[{"key":"nilai","label":"Nilai"}],"data":[{"label":"Jan","nilai":120}]}.
3. Kode pemrograman dengan blok fenced beranotasi bahasa (misal tsx, python, sql, html, svg, bash).
4. Diagram alur dengan blok fenced \`\`\`mermaid (flowchart TD / graph LR) serta callout (> [!TIP] / > [!NOTE]), checklist (- [x]), dan formula ($$...$$).`.trim();

  const formattedMessages: Array<{
    role: string;
    content: string | Array<{ type: string; text?: string; image_url?: { url: string } }>;
  }> = [
    {
      role: "system",
      content: `Anda adalah ZaeAI, asisten teknis di ruang kerja pengguna. ${modeHint} ${effortHint}\n\n${richCapabilitiesHint}`,
    },
  ];

  // Include recent conversation history for rich multi-turn context
  const recentHistory = historyMessages.slice(-6);
  for (const msg of recentHistory) {
    if ((msg.role === "user" || msg.role === "assistant") && msg.content.trim()) {
      formattedMessages.push({
        role: msg.role,
        content: msg.content,
      });
    }
  }

  const currentUserContent = await buildUserMessageContent(submitData);
  formattedMessages.push({
    role: "user",
    content: currentUserContent,
  });

  const payload = JSON.stringify({
    model: kenariModel,
    messages: formattedMessages,
    stream: true,
    temperature: 0.7,
  });

  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${apiKey}`,
  };

  const chatEndpoints = [
    "https://kenari.id/v1/chat/completions",
    "/api/kenari/chat/completions",
  ];

  let response: Response | null = null;
  let lastFetchError: unknown = null;

  for (const endpoint of chatEndpoints) {
    try {
      const attempt = await fetch(endpoint, {
        method: "POST",
        headers,
        body: payload,
        signal,
      });
      if (attempt.ok) {
        response = attempt;
        break;
      }
      // Keep the primary endpoint's failure; a missing proxy route must not mask it
      if (endpoint !== chatEndpoints[0] && (response || lastFetchError)) break;
      // Fall back to alternate endpoint only for transport/gateway/missing proxy routes
      if ([404, 502, 503, 504].includes(attempt.status)) {
        response = attempt;
        continue;
      }
      response = attempt;
      break;
    } catch (err) {
      if (signal?.aborted || (err instanceof DOMException && err.name === "AbortError")) {
        return "";
      }
      lastFetchError = err;
    }
  }

  if (!response) {
    throw lastFetchError instanceof Error
      ? lastFetchError
      : new Error("Gagal terhubung ke server Kenari AI.");
  }

  if (!response.ok) {
    let errorDetail = "";
    try {
      const errJson = await response.json();
      errorDetail = errJson.error?.message || JSON.stringify(errJson);
    } catch {
      errorDetail = `HTTP ${response.status} ${response.statusText}`;
    }

    if (response.status === 401) {
      throw new Error(
        `Autentikasi Kenari AI gagal (401). Pastikan API key Anda benar dan berawalan 'kn-'. Detail: ${errorDetail}`
      );
    } else if (response.status === 402) {
      throw new Error(
        "Saldo atau kuota Kenari AI Anda telah habis (402). Silakan top-up via QRIS di https://kenari.id."
      );
    } else {
      throw new Error(`Kenari AI error (${response.status}): ${errorDetail}`);
    }
  }

  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    const json = await response.json();
    const fullText =
      json?.choices?.[0]?.message?.content ??
      json?.choices?.[0]?.text ??
      "";
    if (fullText) {
      onChunk(fullText);
      return fullText;
    }
    throw new Error(json?.error?.message || "Kenari AI mengembalikan jawaban kosong. Coba lagi.");
  }

  if (!response.body) {
    throw new Error("Respon Kenari AI tidak menyediakan readable stream.");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder("utf-8");
  let accumulatedText = "";
  let buffer = "";
  let streamError = "";

  const processLine = (rawLine: string) => {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith(":") || trimmed === "data: [DONE]") return;
    if (trimmed.startsWith("data:")) {
      const jsonStr = trimmed.slice(5).trim();
      try {
        const parsed = JSON.parse(jsonStr);
        if (parsed.error) streamError = parsed.error.message || "Stream terputus.";
        const delta = parsed.choices?.[0]?.delta?.content;
        if (delta) {
          accumulatedText += delta;
          onChunk(accumulatedText);
        }
      } catch {
        // Ignore partial or malformed SSE JSON frame
      }
    }
  };

  try {
    while (true) {
      if (signal?.aborted) {
        await reader.cancel().catch(() => {});
        break;
      }
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() || "";

      for (const line of lines) {
        processLine(line);
      }
    }

    if (buffer.trim() && !signal?.aborted) {
      processLine(buffer);
    }
  } catch (err) {
    if (signal?.aborted || (err instanceof DOMException && err.name === "AbortError")) {
      return accumulatedText;
    }
    throw err;
  }

  if (!accumulatedText && !signal?.aborted) {
    throw new Error(streamError || "Kenari AI mengembalikan jawaban kosong. Coba lagi.");
  }
  return accumulatedText;
}
