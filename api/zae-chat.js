// api/zae-chat.js
// Serverless function (Vercel) — jembatan antara widget "Zae AI" di frontend
// dan Gemini API. API key HARUS disimpan di sini (env var), jangan pernah
// dipanggil langsung dari browser, karena kalau dari frontend key-nya bakal
// kelihatan siapa aja yang buka DevTools.
//
// Setup:
// 1. Taruh file ini di root project, folder: /api/zae-chat.js
//    (Vercel otomatis mendeteksi folder /api sebagai serverless functions,
//    tidak perlu config tambahan untuk project Vite/React biasa)
// 2. Di dashboard Vercel: Project Settings → Environment Variables
//    tambahkan GEMINI_API_KEY = <api key kamu dari https://aistudio.google.com/apikey>
// 3. Redeploy. Endpoint otomatis aktif di: https://<domain-kamu>/api/zae-chat
//
// Untuk testing lokal, install Vercel CLI (`npm i -g vercel`) lalu jalankan
// `vercel dev` (bukan `npm run dev` biasa), dan isi file `.env.local`:
//   GEMINI_API_KEY=xxxxx
//
// Jawabannya dikirim sebagai stream (SSE), satu JSON per baris "data:":
//   { type: "thought", text }                  potongan ringkasan berpikir
//   { type: "call", id, name, args, signature } model minta pakai alat
//   { type: "text", text }                     potongan jawaban
//   { type: "error", message }
// Kalau model minta alat, browser menjalankannya lalu mengirim ulang pertanyaan
// yang sama dengan hasilnya di `steps`. Kalau ada masalah sebelum stream mulai,
// balasannya JSON biasa: { reply }.

import { ZAE_MAX_ROUNDS, ZAE_TOOLS } from "./_zae-tools.js";

const GEMINI_MODEL = "gemini-3.6-flash";
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:streamGenerateContent?alt=sse`;

const SYSTEM_PROMPT = `Kamu adalah Zae AI, asisten AI dari portofolio Zae Labs milik Irsya Zaelani (Zae),
seorang mahasiswa & developer yang mengerjakan web development, automation, dan integrasi AI.
Jawab dengan ramah, singkat (1-4 kalimat), dan natural dalam Bahasa Indonesia santai —
karena jawabanmu kadang akan dibacakan lewat suara (text-to-speech), jadi hindari format
markdown, bullet list, atau simbol aneh yang janggal kalau dibacakan.

Kalau pertanyaannya soal Zae, Zae Labs, proyek, pengalaman, sertifikat, tools, atau cara
menghubunginya, cek dulu pakai alat yang tersedia dan jawab hanya dari hasilnya. Kalau
datanya tidak ada di sana, bilang terus terang tidak ada, jangan mengarang. Untuk obrolan
biasa atau pertanyaan umum, langsung jawab tanpa alat.`;

// Pengatur "effort" di kolom chat → kedalaman berpikir model.
const THINKING_LEVEL = new Map([
  ["Low", "LOW"],
  ["Extra", "HIGH"],
  ["Max", "HIGH"],
  ["Ultracode", "HIGH"],
]);
const KNOWN_TOOLS = new Set(ZAE_TOOLS.map((tool) => tool.name));

// Putaran alat sebelumnya dalam pertanyaan yang sama, dipetakan ke format Gemini.
// `signature` harus dikembalikan persis seperti yang dikirim model.
function toolTurns(steps) {
  if (!Array.isArray(steps)) return [];
  const turns = [];
  for (const step of steps.slice(0, ZAE_MAX_ROUNDS)) {
    const calls = (Array.isArray(step?.calls) ? step.calls : [])
      .filter((call) => KNOWN_TOOLS.has(call?.name))
      .slice(0, 6);
    if (calls.length === 0) continue;
    const said = typeof step.text === "string" ? step.text.slice(0, 2000) : "";
    turns.push({
      role: "model",
      parts: [
        ...(said ? [{ text: said }] : []),
        ...calls.map((call) => ({
          functionCall: {
            ...(call.id ? { id: String(call.id).slice(0, 200) } : {}),
            name: call.name,
            args: call.args && typeof call.args === "object" ? call.args : {},
          },
          ...(typeof call.signature === "string" && call.signature
            ? { thoughtSignature: call.signature }
            : {}),
        })),
      ],
    });
    turns.push({
      role: "user",
      parts: calls.map((call) => ({
        functionResponse: {
          ...(call.id ? { id: String(call.id).slice(0, 200) } : {}),
          name: call.name,
          response: { hasil: String(call.result ?? "").slice(0, 8000) },
        },
      })),
    });
  }
  return turns;
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(200).json({
      reply: "Otak AI-ku belum tersambung (GEMINI_API_KEY belum diisi di server). Coba lagi nanti ya.",
    });
  }

  const upstream = new AbortController();
  res.on("close", () => upstream.abort());

  try {
    const { message, history, steps, effort } = req.body || {};
    const clean = (message ?? "").toString().trim().slice(0, 4000);
    if (!clean) return res.status(400).json({ error: "Pesan kosong" });

    // history: array of { role: "user" | "assistant", text: string } dari frontend,
    // dipetakan ke format contents Gemini (role "model" untuk balasan AI).
    const pastTurns = Array.isArray(history)
      ? history
          .filter((m) => m && (m.role === "user" || m.role === "assistant") && m.text)
          .slice(-8)
          .map((m) => ({
            role: m.role === "assistant" ? "model" : "user",
            parts: [{ text: String(m.text).slice(0, 2000) }],
          }))
      : [];

    const usedTools = toolTurns(steps);
    const contents = [...pastTurns, { role: "user", parts: [{ text: clean }] }, ...usedTools];
    // Putaran terakhir harus berupa jawaban, bukan panggilan alat lagi.
    const lastRound = usedTools.length / 2 >= ZAE_MAX_ROUNDS;

    const geminiRes = await fetch(GEMINI_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      signal: upstream.signal,
      body: JSON.stringify({
        contents,
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        tools: [{ functionDeclarations: ZAE_TOOLS }],
        toolConfig: { functionCallingConfig: { mode: lastRound ? "NONE" : "AUTO" } },
        // Token "thinking" ikut dihitung ke maxOutputTokens, jadi batas yang terlalu
        // kecil bikin jawaban terpotong/kosong. Panjang jawaban diatur SYSTEM_PROMPT.
        generationConfig: {
          maxOutputTokens: 8192,
          temperature: 0.8,
          thinkingConfig: {
            thinkingLevel: THINKING_LEVEL.get(effort) || "MEDIUM",
            includeThoughts: true,
          },
        },
      }),
    });

    if (!geminiRes.ok || !geminiRes.body) {
      const errText = await geminiRes.text().catch(() => "");
      console.error("Gemini API error:", geminiRes.status, errText);
      return res.status(200).json({
        reply: "Lagi ada gangguan pas nyambung ke otak AI-ku, coba lagi sebentar lagi ya.",
      });
    }

    res.writeHead(200, {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    });
    const send = (event) => res.write(`data: ${JSON.stringify(event)}\n\n`);

    let answered = false;
    const handleLine = (line) => {
      if (!line.startsWith("data:")) return;
      let chunk;
      try {
        chunk = JSON.parse(line.slice(5));
      } catch {
        return;
      }
      for (const part of chunk?.candidates?.[0]?.content?.parts || []) {
        if (part.functionCall) {
          if (!KNOWN_TOOLS.has(part.functionCall.name)) continue;
          answered = true;
          send({
            type: "call",
            id: part.functionCall.id || "",
            name: part.functionCall.name,
            args: part.functionCall.args || {},
            signature: part.thoughtSignature || "",
          });
        } else if (part.text && part.thought) {
          send({ type: "thought", text: part.text });
        } else if (part.text) {
          answered = true;
          send({ type: "text", text: part.text });
        }
      }
    };

    const decoder = new TextDecoder();
    let buffer = "";
    for await (const bytes of geminiRes.body) {
      buffer += decoder.decode(bytes, { stream: true });
      const lines = buffer.split(/\r?\n/);
      buffer = lines.pop() || "";
      lines.forEach(handleLine);
    }
    if (buffer) handleLine(buffer);

    if (!answered) send({ type: "text", text: "Maaf, aku belum bisa jawab itu." });
    return res.end();
  } catch (err) {
    if (upstream.signal.aborted) return res.end();
    console.error("zae-chat handler error:", err);
    const reply = "Ada error di server pas mroses pesanmu, coba lagi ya.";
    if (res.headersSent) {
      res.write(`data: ${JSON.stringify({ type: "error", message: reply })}\n\n`);
      return res.end();
    }
    return res.status(200).json({ reply });
  }
}
