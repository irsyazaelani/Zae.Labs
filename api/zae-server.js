// api/zae-server.js
// "Zae Server": jembatan antara chat Zae AI di halaman dan mesin modelnya (Kenari).
// Browser cuma kenal dua nama model, "zae-1" dan "glm-4.6v". ID model yang asli, alamat
// mesin, dan kuncinya tinggal di file ini, jadi tidak kelihatan pengunjung.
//
// Setup di Vercel: Project Settings → Environment Variables
//   KENARI_API_KEY = <kunci dari kenari.id, berawalan "kn-">
// lalu Redeploy. Di komputer sendiri: isi yang sama di file `.env.local`, lalu
// `npm run dev` seperti biasa (vite.config.js ikut menjalankan folder /api).
//
// GET                         → { ready }  apakah kuncinya sudah terpasang di server
// POST { model, mode, effort, tools, messages }
//   → SSE dengan bentuk yang sama seperti OpenAI (choices[0].delta), ditutup [DONE]
//   → kalau gagal sebelum mulai: JSON { error: { code, message } }

import { ZAE_MAX_ROUNDS, ZAE_TOOLS } from "./_zae-tools.js";

export const config = { maxDuration: 60 };

const ENGINE_URL = "https://kenari.id/v1";

// `find` dipakai kalau ID-nya berubah di katalog: cari penggantinya, tapi hanya
// yang berakhiran ":free" supaya tidak pernah memakai model berbayar.
const MODELS = {
  "zae-1": {
    id: "glm-4-7-flash:free",
    find: /glm-4[.-]7.*:free$/i,
    vision: false,
    identity:
      "Kamu ZaeAI 1.0, asisten AI di Zae Labs. Kalau ditanya soal modelmu: kamu ZaeAI 1.0, dibangun di atas model bahasa terbuka lalu diatur untuk Zae Labs. Jangan mengaku dilatih dari nol oleh Zae Labs.",
  },
  "glm-4.6v": {
    id: "glm-4-6v-flash:free",
    find: /glm-4[.-]6v.*:free$/i,
    vision: true,
    identity:
      "Kamu asisten AI di Zae Labs yang memakai model GLM-4.6V dari Z.ai. Kamu bisa melihat gambar yang dilampirkan pengguna.",
  },
};

const TOOLS = ZAE_TOOLS.map((tool) => ({ type: "function", function: tool }));
const KNOWN_TOOLS = new Set(ZAE_TOOLS.map((tool) => tool.name));

/* ─────────────── Prompt ─────────────── */

const MODE_HINT = {
  Plan: "Mode aktif: Plan — susun arsitektur, langkah kerja yang urut, dan risikonya sebelum implementasi.",
  Ask: "Mode aktif: Ask — jelaskan konsepnya dengan jernih, akurat, dan mudah dicerna.",
  Build: "Mode aktif: Build — beri solusi praktis beserta contoh kode bersih yang siap pakai.",
};

const EFFORT_HINT = {
  Low: "Jawab ringkas dan langsung ke inti.",
  Medium: "Jawab seimbang, jelas, dan terstruktur.",
  High: "Jawab lengkap dengan penalaran yang jelas.",
  Extra: "Beri analisis mendalam dan periksa ulang detail teknisnya.",
  Max: "Beri analisis sangat mendalam dan sistematis, diperiksa langkah demi langkah.",
  Ultracode:
    "Mode Ultracode aktif: pecah masalahnya sampai tuntas, periksa kasus tepi, dan rencanakan langkah teknis paling matang sebelum menjawab.",
};

const DISPLAY_HINT = `Yang bisa ditampilkan chat ini:
1. Tabel Markdown GFM (| Kolom 1 | Kolom 2 |).
2. Grafik interaktif: kalau diminta grafik/statistik/visualisasi data, tulis blok \`\`\`chart berisi JSON valid: {"type":"bar"|"line"|"area"|"pie","title":"Judul","xKey":"label","series":[{"key":"nilai","label":"Nilai"}],"data":[{"label":"Jan","nilai":120}]}.
3. Kode dalam blok berpagar dengan nama bahasanya (misal tsx, python, sql, html, svg, bash).
4. Diagram alur dalam blok \`\`\`mermaid (flowchart TD / graph LR), callout (> [!TIP] / > [!NOTE]), checklist (- [x]), dan formula ($$...$$).`;

function systemPrompt(model, mode, effort, withTools) {
  const portfolio = withTools
    ? "Untuk pertanyaan tentang Irsya Zaelani (Zae), Zae Labs, proyek, pengalaman, sertifikat, tools, atau kontaknya, cek dulu dengan alat yang tersedia dan jawab hanya dari hasilnya."
    : "Kamu tidak bisa membaca data portofolio Zae di obrolan ini. Kalau ditanya soal Zae atau proyeknya, bilang terus terang dan arahkan ke bagian terkait di halaman ini, jangan mengarang.";
  return [
    `${model.identity} Jawab dalam bahasa yang dipakai pengguna.`,
    `${MODE_HINT[mode] || MODE_HINT.Build} ${EFFORT_HINT[effort] || EFFORT_HINT.Medium}`,
    DISPLAY_HINT,
    portfolio,
  ].join("\n\n");
}

/* ─────────────── Isi percakapan dari browser ─────────────── */

const MAX_MESSAGES = 80;
const text = (value, max) => (typeof value === "string" ? value.slice(0, max) : "");

function userContent(content) {
  if (!Array.isArray(content)) return text(content, 60000);
  return content.slice(0, 8).flatMap((part) => {
    if (part?.type === "text") return [{ type: "text", text: text(part.text, 60000) }];
    const url = part?.type === "image_url" ? part.image_url?.url : "";
    return typeof url === "string" && url.startsWith("data:image/")
      ? [{ type: "image_url", image_url: { url } }]
      : [];
  });
}

/** Hanya bentuk pesan yang dikenal yang diteruskan; pesan "system" dari luar dibuang. */
function cleanMessages(list) {
  if (!Array.isArray(list) || list.length > MAX_MESSAGES) return [];
  return list.flatMap((message) => {
    if (message?.role === "user") return [{ role: "user", content: userContent(message.content) }];
    if (message?.role === "tool") {
      return [
        {
          role: "tool",
          tool_call_id: text(message.tool_call_id, 200),
          content: text(message.content, 8000),
        },
      ];
    }
    if (message?.role !== "assistant") return [];
    const calls = (Array.isArray(message.tool_calls) ? message.tool_calls : [])
      .filter((call) => KNOWN_TOOLS.has(call?.function?.name))
      .map((call) => ({
        id: text(call.id, 200),
        type: "function",
        function: { name: call.function.name, arguments: text(call.function.arguments, 2000) || "{}" },
      }));
    return [
      {
        role: "assistant",
        content: text(message.content, 20000),
        ...(calls.length > 0 ? { tool_calls: calls } : {}),
      },
    ];
  });
}

const hasImages = (messages) =>
  messages.some((m) => Array.isArray(m.content) && m.content.some((p) => p.type === "image_url"));

const BLIND_MODEL =
  "[Pengguna melampirkan gambar, tapi model ini tidak bisa melihat gambar. Beri tahu dia terus terang; yang bisa melihat gambar di chat ini model GLM-4.6V.]";
const LOST_IMAGE =
  "[Pengguna melampirkan gambar, tapi gambarnya gagal sampai ke kamu. Beri tahu dia terus terang dan jangan menebak isinya.]";

const withoutImages = (messages, note) =>
  messages.map((m) =>
    Array.isArray(m.content)
      ? {
          ...m,
          content: [
            ...m.content.filter((p) => p.type === "text").map((p) => p.text),
            note,
          ].join("\n\n"),
        }
      : m
  );

/* ─────────────── Batas pemakaian ─────────────── */

// Penahan sederhana per alamat IP. Ingatannya cuma selama proses ini hidup, jadi
// batas yang sebenarnya tetap jatah harian model gratisnya.
const PER_MINUTE = 20;
const visits = new Map();

function tooMany(ip) {
  const now = Date.now();
  if (visits.size > 2000) visits.clear();
  const recent = (visits.get(ip) || []).filter((at) => now - at < 60000);
  recent.push(now);
  visits.set(ip, recent);
  return recent.length > PER_MINUTE;
}

/* ─────────────── Mesin ─────────────── */

const currentId = new Map(); // nama publik → ID yang terbukti ada di katalog
const missing = new Map(); // nama publik → kapan terakhir dicari dan tidak ada
const noTools = new Set(); // ID yang menolak alat
const MISSING_FOR = 10 * 60000;

function publicError(status) {
  if (status === 401 || status === 403) {
    return { code: "auth", message: "Kunci Zae Server ditolak. Cek lagi kuncinya." };
  }
  if (status === 402 || status === 429) {
    return {
      code: "busy",
      message: "Zae Server lagi ramai atau jatah gratisnya sudah habis. Coba lagi nanti, atau ganti model.",
    };
  }
  if (status === 400 || status === 404 || status === 422) {
    return { code: "model", message: "Model ini lagi tidak tersedia. Coba ganti model." };
  }
  return { code: "engine", message: "Zae Server lagi gangguan. Coba lagi sebentar ya." };
}

// Sambungannya sendiri yang gagal (diblokir, tidak ada internet), bukan modelnya.
const NETWORK_ERROR = {
  code: "network",
  message:
    "Zae Server tidak bisa menghubungi mesin modelnya. Sambungannya putus atau diblokir, misalnya oleh antivirus atau firewall.",
};

const fail = (res, status, error) => res.status(status).json({ error });

/** ID gratis yang ada di katalog untuk model ini: "" kalau tidak ada, null kalau katalognya tidak terbaca. */
async function findFreeId(model, key, signal) {
  const res = await fetch(`${ENGINE_URL}/models`, {
    headers: { Authorization: `Bearer ${key}` },
    signal,
  });
  if (!res.ok) return null;
  const list = (await res.json())?.data;
  if (!Array.isArray(list) || list.length === 0) return null;
  const ids = list.map((entry) => String(entry?.id ?? ""));
  return ids.find((id) => model.find.test(id)) || "";
}

/** Bertanya ke mesin, menyesuaikan diri kalau model menolak alat, gambar, atau ganti ID. */
async function askEngine({ name, mode, effort, tools, messages, key, signal }) {
  const model = MODELS[name];
  const rounds = messages.filter((m) => m.tool_calls).length;
  let id = currentId.get(name) || model.id;
  let withTools = tools && !noTools.has(id);
  let sent = model.vision ? messages : withoutImages(messages, BLIND_MODEL);

  const ask = () =>
    fetch(`${ENGINE_URL}/chat/completions`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      signal,
      body: JSON.stringify({
        model: id,
        messages: [{ role: "system", content: systemPrompt(model, mode, effort, withTools) }, ...sent],
        stream: true,
        temperature: 0.7,
        // Putaran terakhir harus berupa jawaban, bukan panggilan alat lagi.
        ...(withTools
          ? { tools: TOOLS, tool_choice: rounds >= ZAE_MAX_ROUNDS ? "none" : "auto" }
          : {}),
      }),
    });
  const refused = (res) => [400, 404, 422].includes(res.status);
  const gone = () => new Response("Tidak ada di katalog gratis.", { status: 404 });

  // Jatah gratisnya sedikit, jadi model yang baru saja terbukti tidak ada tidak ditanya terus.
  if (Date.now() - (missing.get(name) ?? -Infinity) < MISSING_FOR) return gone();

  let res = await ask();
  if (res.status >= 500) {
    await new Promise((resolve) => setTimeout(resolve, 600));
    res = await ask();
  }
  if (res.status === 404 || (refused(res) && !currentId.has(name))) {
    const found = await findFreeId(model, key, signal).catch(() => null);
    if (found === "") {
      missing.set(name, Date.now());
      return gone();
    }
    if (found) currentId.set(name, found);
    if (found && found !== id) {
      id = found;
      res = await ask();
    }
  }
  if (refused(res) && withTools && rounds === 0) {
    withTools = false;
    res = await ask();
    if (res.ok) noTools.add(id);
  }
  if (refused(res) && hasImages(sent)) {
    sent = withoutImages(sent, LOST_IMAGE);
    res = await ask();
  }
  if (res.ok) currentId.set(name, id);
  return res;
}

/** Hanya isi jawabannya yang diteruskan; nama model dan data lain dari mesin ditinggal. */
function publicChunk(chunk) {
  if (chunk?.error) return { error: publicError(Number(chunk.error.code) || 500) };
  const choice = chunk?.choices?.[0];
  if (!choice) return null;
  const delta = choice.delta || choice.message || { content: choice.text };
  return {
    choices: [
      {
        delta: {
          content: delta.content || undefined,
          reasoning_content:
            delta.reasoning_content ||
            (typeof delta.reasoning === "string" ? delta.reasoning : "") ||
            undefined,
          tool_calls: delta.tool_calls || undefined,
        },
        finish_reason: choice.finish_reason || undefined,
      },
    ],
  };
}

/* ─────────────── Endpoint ─────────────── */

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const serverKey = (process.env.KENARI_API_KEY || process.env.VITE_KENARI_API_KEY || "").trim();

  if (req.method === "GET") return res.status(200).json({ ready: Boolean(serverKey) });
  if (req.method !== "POST") return fail(res, 405, { code: "method", message: "Method not allowed" });
  // Situs lain tidak boleh menumpang lewat browser pengunjungnya.
  if (req.headers["sec-fetch-site"] === "cross-site") {
    return fail(res, 403, { code: "origin", message: "Tidak diizinkan." });
  }

  const ownKey = String(req.headers["x-zae-key"] || "").trim();
  const upstream = new AbortController();
  res.on("close", () => upstream.abort());

  try {
    const body = req.body || {};

    // Kunci di server yang utama; kunci dari browser pemilik cuma cadangan.
    const key = serverKey || ownKey;
    if (!key) {
      return fail(res, 503, { code: "not_configured", message: "Zae Server belum tersambung." });
    }
    if (serverKey) {
      const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "local";
      if (tooMany(ip)) return fail(res, 429, publicError(429));
    }

    const messages = cleanMessages(body.messages);
    if (!Object.hasOwn(MODELS, body.model) || !messages.some((m) => m.role === "user")) {
      return fail(res, 400, { code: "request", message: "Permintaannya tidak lengkap." });
    }

    const engineRes = await askEngine({
      name: body.model,
      mode: body.mode,
      effort: body.effort,
      tools: Boolean(body.tools),
      messages,
      key,
      signal: upstream.signal,
    });

    if (!engineRes.ok || !engineRes.body) {
      const detail = await engineRes.text().catch(() => "");
      console.error("Zae Server engine error:", engineRes.status, detail.slice(0, 500));
      return fail(res, engineRes.ok ? 502 : engineRes.status, publicError(engineRes.status));
    }

    res.writeHead(200, {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    });
    const send = (chunk) => {
      const event = publicChunk(chunk);
      if (event) res.write(`data: ${JSON.stringify(event)}\n\n`);
    };

    if ((engineRes.headers.get("content-type") || "").includes("application/json")) {
      send(await engineRes.json());
    } else {
      const handleLine = (line) => {
        if (!line.startsWith("data:")) return;
        try {
          send(JSON.parse(line.slice(5)));
        } catch {
          // "[DONE]" atau baris yang rusak
        }
      };
      const decoder = new TextDecoder();
      let buffer = "";
      for await (const bytes of engineRes.body) {
        buffer += decoder.decode(bytes, { stream: true });
        const lines = buffer.split(/\r?\n/);
        buffer = lines.pop() || "";
        lines.forEach(handleLine);
      }
      if (buffer) handleLine(buffer);
    }
    res.write("data: [DONE]\n\n");
    return res.end();
  } catch (err) {
    if (upstream.signal.aborted) return res.end();
    const offline = err?.cause?.code; // misalnya EACCES, ENOTFOUND, ETIMEDOUT
    console.error("zae-server handler error:", offline || err);
    if (res.headersSent) {
      res.write(`data: ${JSON.stringify({ error: publicError(500) })}\n\n`);
      return res.end();
    }
    return fail(res, 502, offline ? NETWORK_ERROR : publicError(502));
  }
}
