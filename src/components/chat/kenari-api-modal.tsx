import React, { useState, useEffect, useRef } from "react";
import {
  getKenariApiKey,
  setKenariApiKey,
  clearKenariModelsCache,
  hasKenariApiKey,
  installAndVerifyKenariKey,
  getCachedKenariModels,
} from "@/lib/kenari-api";
import {
  KeyRound,
  Check,
  Eye,
  EyeOff,
  ExternalLink,
  X,
  ShieldCheck,
  Trash2,
  Server,
  Loader2,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

interface KenariApiModalProps {
  isOpen: boolean;
  onClose: () => void;
  onKeySaved?: () => void;
  isDark?: boolean;
}

export function KenariApiModal({ isOpen, onClose, onKeySaved, isDark = true }: KenariApiModalProps) {
  if (!isOpen) return null;
  return <KenariApiModalDialog onClose={onClose} onKeySaved={onKeySaved} isDark={isDark} />;
}

function KenariApiModalDialog({
  onClose,
  onKeySaved,
  isDark = true,
}: {
  onClose: () => void;
  onKeySaved?: () => void;
  isDark?: boolean;
}) {
  const [apiKey, setApiKey] = useState(() => getKenariApiKey());
  const [showKey, setShowKey] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [hasExistingKey, setHasExistingKey] = useState(() => hasKenariApiKey());
  const [loadedModelCount, setLoadedModelCount] = useState(() => getCachedKenariModels().length);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error" | "info";
    text: string;
  } | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onCloseRef.current();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const handleSave = async (closeAfterSave = true) => {
    if (isVerifying) return;
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);

    setIsVerifying(true);
    setFeedback(null);
    setIsSaved(false);

    try {
      const result = await installAndVerifyKenariKey(apiKey, { persistOnOffline: true });
      if (!result.ok) {
        setFeedback({ type: "error", text: result.message });
        setHasExistingKey(hasKenariApiKey());
        return;
      }

      setHasExistingKey(true);
      setLoadedModelCount(result.modelCount);
      setIsSaved(true);
      setFeedback({
        type: result.connected ? "success" : "info",
        text: result.message,
      });
      if (onKeySaved) onKeySaved();

      if (closeAfterSave && result.connected) {
        closeTimerRef.current = setTimeout(() => {
          setIsSaved(false);
          onCloseRef.current();
        }, 700);
      }
    } finally {
      setIsVerifying(false);
    }
  };

  const handleClear = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    clearKenariModelsCache();
    setKenariApiKey("");
    setApiKey("");
    setHasExistingKey(false);
    setLoadedModelCount(0);
    setIsSaved(false);
    setFeedback({
      type: "info",
      text: "API Key dihapus dan daftar model dikosongkan.",
    });
    if (onKeySaved) onKeySaved();
  };

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="kenari-modal-title"
      className={`${isDark ? "dark" : ""} fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm select-text`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-3xl bg-white dark:bg-[#0c0e14] border border-zinc-200 dark:border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.4)] p-6 space-y-5 text-zinc-900 dark:text-zinc-100 animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 dark:bg-emerald-500/15 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shadow-xs">
              <KeyRound size={20} />
            </div>
            <div>
              <h3 id="kenari-modal-title" className="text-base font-bold text-zinc-950 dark:text-white flex items-center gap-2">
                <span>Kenari AI API Key</span>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-medium bg-zinc-100 dark:bg-white/[0.07] text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-white/10">
                  v1
                </span>
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Hubungkan API Key dari{" "}
                <a href="https://kenari.id" target="_blank" rel="noreferrer" className="underline hover:text-emerald-500">
                  kenari.id
                </a>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pengaturan API Key"
            className="p-1.5 rounded-xl text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Status Card */}
        <div
          className={`p-3 rounded-2xl border text-xs flex items-center justify-between ${
            hasExistingKey
              ? "bg-emerald-500/10 border-emerald-500/25 text-emerald-700 dark:text-emerald-300"
              : "bg-amber-500/10 border-amber-500/25 text-amber-700 dark:text-amber-300"
          }`}
        >
          <div className="flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full ${hasExistingKey ? "bg-emerald-500 animate-pulse" : "bg-amber-500"}`} />
            <span className="font-semibold">
              {hasExistingKey
                ? loadedModelCount > 0
                  ? `Kenari AI Terpasang (${loadedModelCount} model)`
                  : "Kenari API Key Terpasang"
                : "API Key Belum Dipasang"}
            </span>
          </div>
          <span className="text-[11px] font-mono opacity-80">
            {hasExistingKey ? "Terpasang" : "Model Kosong"}
          </span>
        </div>

        {/* Validation / Live Sync Feedback */}
        {feedback && (
          <div
            role="status"
            className={`p-3 rounded-2xl border text-xs flex items-start gap-2 ${
              feedback.type === "error"
                ? "bg-red-500/10 border-red-500/30 text-red-600 dark:text-red-400"
                : feedback.type === "success"
                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300"
                : "bg-zinc-500/10 border-zinc-500/25 text-zinc-700 dark:text-zinc-300"
            }`}
          >
            {feedback.type === "error" ? (
              <AlertCircle size={15} className="shrink-0 mt-0.5" />
            ) : (
              <Check size={15} className="shrink-0 mt-0.5" />
            )}
            <span className="leading-relaxed">{feedback.text}</span>
          </div>
        )}

        {/* Input Form */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 flex items-center justify-between">
            <span>Kunci API (Prefix: kn-...)</span>
            {hasExistingKey && (
              <button
                type="button"
                onClick={handleClear}
                className="text-red-500 hover:text-red-600 text-[11px] inline-flex items-center gap-1 cursor-pointer"
              >
                <Trash2 size={11} />
                <span>Hapus Key</span>
              </button>
            )}
          </label>

          <div className="relative">
            <input
              type={showKey ? "text" : "password"}
              value={apiKey}
              onChange={(e) => {
                setApiKey(e.target.value);
                if (feedback) setFeedback(null);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  void handleSave(true);
                }
              }}
              placeholder="kn-xxxxxxxxxxxxxxxxxxxxxxxx"
              aria-label="Masukkan API Key Kenari"
              className="w-full px-4 py-3 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500/50 pr-12 transition-all placeholder:text-zinc-400 dark:placeholder:text-zinc-600"
            />
            <button
              type="button"
              onClick={() => setShowKey((prev) => !prev)}
              aria-label={showKey ? "Sembunyikan API Key" : "Tampilkan API Key"}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors cursor-pointer"
              title={showKey ? "Sembunyikan" : "Tampilkan"}
            >
              {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed pt-1">
            Daftar model akan otomatis dimuat dari{" "}
            <span className="font-mono text-zinc-700 dark:text-zinc-300">kenari.id/v1/models</span>{" "}
            setelah API Key dipasang, dan tetap kosong bila belum dipasang.
          </p>
        </div>

        {/* Technical Connection Info */}
        <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200/80 dark:border-white/[0.06] space-y-1.5 text-[11px] text-zinc-600 dark:text-zinc-400">
          <div className="font-medium text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5 pb-0.5">
            <Server size={13} className="text-zinc-500 dark:text-zinc-400" />
            <span>Detail Koneksi Gateway</span>
          </div>
          <div className="flex items-center justify-between font-mono">
            <span className="text-zinc-500">Base URL</span>
            <span className="text-zinc-800 dark:text-zinc-200">https://kenari.id/v1</span>
          </div>
          <div className="flex items-center justify-between font-mono">
            <span className="text-zinc-500">Katalog Model</span>
            <span className="text-zinc-800 dark:text-zinc-200">/v1/models (otomatis)</span>
          </div>
          <div className="flex items-center justify-between font-mono">
            <span className="text-zinc-500">Penyimpanan</span>
            <span className="text-zinc-800 dark:text-zinc-200">Browser localStorage</span>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-2 flex flex-wrap items-center justify-between gap-2.5 border-t border-zinc-200/60 dark:border-white/5">
          <a
            href="https://kenari.id"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:underline"
          >
            <span>Buka Dashboard kenari.id</span>
            <ExternalLink size={12} />
          </a>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={isVerifying || !apiKey.trim()}
              onClick={() => void handleSave(false)}
              title="Uji koneksi & muat daftar model Kenari"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800/80 hover:bg-zinc-200 dark:hover:bg-zinc-800 disabled:opacity-50 transition-colors cursor-pointer"
            >
              <RefreshCw size={12} className={isVerifying ? "animate-spin" : ""} />
              <span>Uji &amp; Muat Model</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              Tutup
            </button>
            <button
              type="button"
              disabled={isVerifying}
              onClick={() => void handleSave(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-70 text-white text-xs font-semibold shadow-xs transition-all cursor-pointer active:scale-95"
            >
              {isVerifying ? (
                <Loader2 size={14} className="animate-spin" />
              ) : isSaved ? (
                <Check size={14} />
              ) : (
                <ShieldCheck size={14} />
              )}
              <span>{isVerifying ? "Menghubungkan..." : isSaved ? "Terpasang!" : "Simpan Key"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
