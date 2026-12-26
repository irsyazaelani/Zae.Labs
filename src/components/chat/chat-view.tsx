import React, { useState, useEffect, useRef, useCallback } from "react";
import { ChatProject, ChatThread, ChatMessage } from "@/types/chat";
import { ChatSidebar } from "./chat-sidebar";
import { ChatMessageItem } from "./chat-message-item";
import AIComposer, {
  AIComposerSubmission,
  ComposerMode,
  EffortLevel,
} from "@/components/ui/ai-prompt-composer-with-model-selector";
import { AttachedFile } from "@/components/ui/ai-mascot-input";
import {
  KENARI_UPDATED_EVENT,
  getCachedKenariModels,
  hasKenariApiKey,
  streamKenariChat,
} from "@/lib/kenari-api";
import { KenariApiModal } from "./kenari-api-modal";
import {
  Menu,
  PanelLeft,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Plus,
  Sun,
  Moon,
  KeyRound,
} from "lucide-react";

const THREADS_STORAGE_KEY = "zaeai_threads_v1";
const LEGACY_THREADS_KEY = "roboweb_threads_v3";
const ACTIVE_THREAD_KEY = "zaeai_active_thread_v1";
const PROJECTS_STORAGE_KEY = "zaeai_projects_v1";

const INITIAL_THREADS: ChatThread[] = [
  {
    id: "thread-default",
    title: "Obrolan Baru",
    updatedAt: "Barusan",
    messages: [],
  },
];

function loadInitialThreads(): ChatThread[] {
  try {
    const saved =
      localStorage.getItem(THREADS_STORAGE_KEY) ??
      localStorage.getItem(LEGACY_THREADS_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        // A reply interrupted by a page reload can never finish, so clear its streaming flag
        return parsed.map((t: ChatThread) => ({
          ...t,
          messages: (Array.isArray(t.messages) ? t.messages : []).map((m) =>
            m.isStreaming ? { ...m, isStreaming: false } : m
          ),
        }));
      }
    }
  } catch {
    // Ignore malformed saved threads
  }
  return INITIAL_THREADS;
}

function loadInitialProjects(): ChatProject[] {
  try {
    const saved = localStorage.getItem(PROJECTS_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Ignore malformed projects data
  }
  return [];
}

function mapAttachedFiles(submitData: AIComposerSubmission): AttachedFile[] {
  if (submitData.files.length > 0) {
    return submitData.files.map((f) => ({
      name: f.name,
      isImage: f.type.startsWith("image/"),
    }));
  }
  return submitData.attachedFiles.map((name) => ({
    name,
    isImage: /\.(png|jpe?g|gif|webp|svg|bmp)$/i.test(name),
  }));
}

export interface ChatViewProps {
  embedded?: boolean;
  minimal?: boolean;
  onFallbackReply?: (
    message: string,
    history: Array<{ role: "user" | "assistant"; text: string }>
  ) => Promise<string>;
}

export function ChatView({ embedded = false, minimal = false, onFallbackReply }: ChatViewProps = {}) {
  const [threads, setThreads] = useState<ChatThread[]>(() =>
    minimal
      ? [
          {
            id: "thread-minimal",
            title: "Obrolan Baru",
            updatedAt: "Barusan",
            messages: [],
          },
        ]
      : loadInitialThreads()
  );
  const [projects, setProjects] = useState<ChatProject[]>(() =>
    minimal ? [] : loadInitialProjects()
  );
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const [activeThreadId, setActiveThreadId] = useState<string>(() => {
    if (minimal) return "thread-minimal";
    try {
      const savedActive = localStorage.getItem(ACTIVE_THREAD_KEY);
      if (savedActive && threads.some((t) => t.id === savedActive)) {
        return savedActive;
      }
    } catch {
      // Ignore storage errors
    }
    return threads[0]?.id || "thread-default";
  });

  const [navState, setNavState] = useState<{ history: string[]; index: number }>(() => ({
    history: [activeThreadId],
    index: 0,
  }));

  const [isDesktopSidebarOpen, setIsDesktopSidebarOpen] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isHeaderMenuOpen, setIsHeaderMenuOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [thoughtCount, setThoughtCount] = useState(0);
  const [isKenariModalOpen, setIsKenariModalOpen] = useState(false);
  const [isKenariActive, setIsKenariActive] = useState(() => hasKenariApiKey());
  const [loadedModelCount, setLoadedModelCount] = useState(() => getCachedKenariModels().length);

  // Persistent composer selections across welcome/active/thread transitions
  const [composerMode, setComposerMode] = useState<ComposerMode>("Build");
  const [composerModelId, setComposerModelId] = useState<string>("qwen3.8-max");
  const [composerAutoMode, setComposerAutoMode] = useState<boolean>(false);
  const [composerEfforts, setComposerEfforts] = useState<Record<string, EffortLevel>>({});

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const savedTheme = localStorage.getItem("theme");
      return savedTheme ? savedTheme === "dark" : true;
    } catch {
      return true;
    }
  });

  const chatRootRef = useRef<HTMLDivElement>(null);
  const feedScrollRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const headerMenuRef = useRef<HTMLDivElement>(null);

  // Sync theme to document element when standalone; scope to .zae-chat-root when embedded
  useEffect(() => {
    if (minimal) return;
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // Ignore storage errors
    }
    if (embedded) return;
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark, embedded, minimal]);

  // Persist threads, projects, and active selection to localStorage
  useEffect(() => {
    if (minimal) return;
    try {
      localStorage.setItem(THREADS_STORAGE_KEY, JSON.stringify(threads));
    } catch {
      // Ignore storage quota issues
    }
  }, [threads, minimal]);

  useEffect(() => {
    if (minimal) return;
    try {
      localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(projects));
    } catch {
      // Ignore storage quota issues
    }
  }, [projects, minimal]);

  useEffect(() => {
    if (minimal) return;
    try {
      localStorage.setItem(ACTIVE_THREAD_KEY, activeThreadId);
    } catch {
      // Ignore storage errors
    }
  }, [activeThreadId, minimal]);

  useEffect(() => {
    if (!isHeaderMenuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (headerMenuRef.current && !headerMenuRef.current.contains(e.target as Node)) {
        setIsHeaderMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsHeaderMenuOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [isHeaderMenuOpen]);

  const activeThread = threads.find((t) => t.id === activeThreadId) || threads[0];
  const resolvedThreadId = activeThread?.id || "thread-default";
  const messages = activeThread ? activeThread.messages : [];
  const lastMessageContent = messages[messages.length - 1]?.content || "";

  useEffect(() => {
    const syncKenari = () => {
      setIsKenariActive(hasKenariApiKey());
      setLoadedModelCount(getCachedKenariModels().length);
    };
    window.addEventListener(KENARI_UPDATED_EVENT, syncKenari);
    return () => window.removeEventListener(KENARI_UPDATED_EVENT, syncKenari);
  }, []);

  // Auto-scroll inside the chat feed container without scrolling the outer page
  useEffect(() => {
    if (messages.length === 0) return;
    const el = feedScrollRef.current;
    if (el) {
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    }
  }, [resolvedThreadId, messages.length, lastMessageContent, isGenerating]);

  const abortActiveGeneration = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
  }, []);

  // Stop any in-flight request when the chat unmounts
  useEffect(() => abortActiveGeneration, [abortActiveGeneration]);

  const pushNavHistory = useCallback((threadId: string) => {
    setNavState((prev) => {
      if (prev.history[prev.index] === threadId) return prev;
      const sliced = prev.history.slice(0, prev.index + 1);
      return {
        history: [...sliced, threadId],
        index: sliced.length,
      };
    });
  }, []);

  const handleNewChat = useCallback(
    (projectId?: string) => {
      abortActiveGeneration();
      if (
        activeThread &&
        activeThread.messages.length === 0 &&
        (activeThread.projectId ?? null) === (projectId ?? null)
      ) {
        setIsGenerating(false);
        return;
      }

      const newId = `thread-${Date.now()}`;
      const newThread: ChatThread = {
        id: newId,
        title: "Obrolan Baru",
        updatedAt: "Barusan",
        projectId,
        messages: [],
      };
      setThreads((prev) => [newThread, ...prev]);
      setActiveThreadId(newId);
      pushNavHistory(newId);
      setIsGenerating(false);
    },
    [abortActiveGeneration, activeThread, pushNavHistory]
  );

  // Keyboard shortcut Ctrl+K for new chat (scoped to chat focus when embedded)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (embedded && !chatRootRef.current?.contains(document.activeElement)) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        handleNewChat(selectedProjectId || undefined);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNewChat, selectedProjectId, embedded]);

  const handleSelectThread = (id: string) => {
    if (id !== resolvedThreadId) {
      abortActiveGeneration();
      setIsGenerating(false);
    }
    setActiveThreadId(id);
    pushNavHistory(id);
  };

  const handleDeleteThread = (id: string) => {
    if (id === resolvedThreadId) {
      abortActiveGeneration();
      setIsGenerating(false);
    }
    const remainingThreads = threads.filter((t) => t.id !== id);
    const fallback: ChatThread = remainingThreads[0] ?? {
      id: `thread-${Date.now()}`,
      title: "Obrolan Baru",
      updatedAt: "Barusan",
      messages: [],
    };
    const nextActiveId = id === resolvedThreadId ? fallback.id : resolvedThreadId;

    setThreads((prev) => {
      const filtered = prev.filter((t) => t.id !== id);
      return filtered.length > 0 ? filtered : [fallback];
    });
    setActiveThreadId(nextActiveId);

    // Keep the history cursor on the thread that is actually shown
    setNavState((prev) => {
      const before = prev.history.slice(0, prev.index + 1).filter((hId) => hId !== id);
      const after = prev.history.slice(prev.index + 1).filter((hId) => hId !== id);
      if (before[before.length - 1] !== nextActiveId) before.push(nextActiveId);
      return { history: [...before, ...after], index: before.length - 1 };
    });
  };

  const handleCreateProject = (name: string) => {
    const newProject: ChatProject = {
      id: `proj-${Date.now()}`,
      name,
      createdAt: "Barusan",
    };
    setProjects((prev) => [newProject, ...prev]);
  };

  const handleEffortChange = (targetModelId: string, effort: EffortLevel) => {
    setComposerEfforts((prev) => ({ ...prev, [targetModelId]: effort }));
  };

  const handleDeleteProject = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    setThreads((prev) =>
      prev.map((t) => (t.projectId === id ? { ...t, projectId: undefined } : t))
    );
    if (selectedProjectId === id) {
      setSelectedProjectId(null);
    }
  };

  const handleClearCurrentMessages = () => {
    abortActiveGeneration();
    setIsGenerating(false);
    setThreads((prev) =>
      prev.map((t) =>
        t.id === resolvedThreadId
          ? { ...t, messages: [], title: "Obrolan Baru", updatedAt: "Barusan" }
          : t
      )
    );
  };

  const handleCancelGeneration = () => {
    abortActiveGeneration();
    setIsGenerating(false);
    setThreads((prev) =>
      prev.map((t) =>
        t.id === resolvedThreadId
          ? {
              ...t,
              messages: t.messages.map((m) => (m.isStreaming ? { ...m, isStreaming: false } : m)),
            }
          : t
      )
    );
  };

  const canGoBack = navState.index > 0;
  const canGoForward = navState.index < navState.history.length - 1;

  const handleNavBack = () => {
    if (!canGoBack) return;
    const targetId = navState.history[navState.index - 1];
    if (threads.some((t) => t.id === targetId)) {
      abortActiveGeneration();
      setIsGenerating(false);
      setNavState((prev) => ({ ...prev, index: prev.index - 1 }));
      setActiveThreadId(targetId);
    }
  };

  const handleNavForward = () => {
    if (!canGoForward) return;
    const targetId = navState.history[navState.index + 1];
    if (threads.some((t) => t.id === targetId)) {
      abortActiveGeneration();
      setIsGenerating(false);
      setNavState((prev) => ({ ...prev, index: prev.index + 1 }));
      setActiveThreadId(targetId);
    }
  };

  const handleToggleSidebarPanel = () => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setIsMobileSidebarOpen((prev) => !prev);
    } else {
      setIsDesktopSidebarOpen((prev) => !prev);
    }
  };

  const executeAssistantReply = async (
    targetThreadId: string,
    assistantMessageId: string,
    submitData: AIComposerSubmission,
    historySnapshot: ChatMessage[]
  ) => {
    const controller = new AbortController();
    abortControllerRef.current = controller;
    setThoughtCount((prev) => prev + 1);
    setIsGenerating(true);

    const setAssistantContent = (contentText: string) => {
      setThreads((prev) =>
        prev.map((t) =>
          t.id === targetThreadId
            ? {
                ...t,
                messages: t.messages.map((m) =>
                  m.id === assistantMessageId ? { ...m, content: contentText } : m
                ),
              }
            : t
        )
      );
    };

    try {
      if (!hasKenariApiKey()) {
        if (onFallbackReply) {
          const mappedHistory = historySnapshot
            .filter((m) => (m.role === "user" || m.role === "assistant") && m.content.trim())
            .map((m) => ({
              role: m.role as "user" | "assistant",
              text: m.content,
            }));
          const reply = await onFallbackReply(submitData.prompt, mappedHistory);
          if (!controller.signal.aborted) {
            setAssistantContent(reply);
          }
          return;
        }
        await new Promise((r) => setTimeout(r, 420));
        if (!controller.signal.aborted) {
          setAssistantContent(
            "**Kenari AI API Key belum dipasang.**\n\nSilakan pasang API Key Kenari Anda terlebih dahulu melalui tombol **Kenari API** di kanan atas (atau klik **Atur Kenari API Key** di bawah) agar daftar model `kenari.id` dimuat dan obrolan berjalan dengan Kenari AI."
          );
        }
        return;
      }

      if (!submitData.autoMode && !submitData.modelId) {
        await new Promise((r) => setTimeout(r, 320));
        if (!controller.signal.aborted) {
          setAssistantContent(
            "**Model Kenari AI belum tersedia.**\n\nKlik pemilih model lalu tekan tombol **Muat Model / Refresh** untuk mengambil daftar model live dari `kenari.id`, atau periksa pengaturan API Key Anda."
          );
        }
        return;
      }

      await streamKenariChat({
        submitData,
        historyMessages: historySnapshot,
        onChunk: setAssistantContent,
        signal: controller.signal,
      });
    } catch (err: unknown) {
      if (!controller.signal.aborted) {
        const errorMsg = err instanceof Error ? err.message : String(err);
        setAssistantContent(
          `**Kenari AI Error**: ${errorMsg}\n\n*Periksa kembali API Key Anda melalui tombol **Kenari API** di pojok kanan atas.*`
        );
      }
    } finally {
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
        // Only the latest request may clear the flag; an aborted one can settle later
        setIsGenerating(false);
      }
      setThreads((prev) =>
        prev.map((t) =>
          t.id === targetThreadId
            ? {
                ...t,
                messages: t.messages.map((m) =>
                  m.id === assistantMessageId ? { ...m, isStreaming: false } : m
                ),
              }
            : t
        )
      );
    }
  };

  const handleExportWorkspace = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      projects,
      threads,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `zaeai-riwayat-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleResetWorkspace = () => {
    abortActiveGeneration();
    setIsGenerating(false);
    setThoughtCount(0);
    setSelectedProjectId(null);
    setProjects([]);
    const freshThread: ChatThread = {
      id: `thread-${Date.now()}`,
      title: "Obrolan Baru",
      updatedAt: "Barusan",
      messages: [],
    };
    setThreads([freshThread]);
    setActiveThreadId(freshThread.id);
    setNavState({ history: [freshThread.id], index: 0 });
  };

  const handleSendMessage = async (submitData: AIComposerSubmission) => {
    if (!submitData.prompt.trim() && submitData.attachedFiles.length === 0) return;

    abortActiveGeneration();

    const targetThreadId = resolvedThreadId;
    const baseTimestamp = Date.now();
    const userMessageId = `msg-user-${baseTimestamp}`;
    const assistantMessageId = `msg-ai-${baseTimestamp + 1}`;
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, "0")}:${now
      .getMinutes()
      .toString()
      .padStart(2, "0")}`;

    const serializedAttachments = mapAttachedFiles(submitData);

    const userMsg: ChatMessage = {
      id: userMessageId,
      role: "user",
      content: submitData.prompt,
      timestamp: timeStr,
      modelId: submitData.modelId,
      modelName: submitData.modelName,
      mode: submitData.mode,
      autoMode: submitData.autoMode,
      effort: submitData.effort,
      attachedFiles: serializedAttachments,
    };

    const useBuiltinFallback = !hasKenariApiKey() && Boolean(onFallbackReply);
    const initialAiMsg: ChatMessage = {
      id: assistantMessageId,
      role: "assistant",
      content: "",
      timestamp: timeStr,
      modelId: useBuiltinFallback ? "zae-ai" : submitData.modelId,
      modelName: useBuiltinFallback
        ? "Zae AI"
        : submitData.autoMode
        ? "Auto"
        : submitData.modelName,
      modelProvider: useBuiltinFallback ? "google" : submitData.modelProvider || "kenari",
      mode: submitData.mode,
      autoMode: useBuiltinFallback ? false : submitData.autoMode,
      effort: submitData.effort,
      isStreaming: true,
    };

    const promptPreview =
      submitData.prompt || submitData.attachedFiles[0] || "Obrolan Baru";
    const updatedTitle =
      messages.length === 0
        ? promptPreview.slice(0, 32) + (promptPreview.length > 32 ? "..." : "")
        : activeThread?.title || "Obrolan Baru";

    const historySnapshot = activeThread ? activeThread.messages : [];

    setThreads((prev) =>
      prev.map((t) => {
        if (t.id === targetThreadId) {
          return {
            ...t,
            title: updatedTitle,
            updatedAt: timeStr,
            projectId: t.projectId ?? selectedProjectId ?? undefined,
            messages: [...t.messages, userMsg, initialAiMsg],
          };
        }
        return t;
      })
    );

    await executeAssistantReply(targetThreadId, assistantMessageId, submitData, historySnapshot);
  };

  const handleRegenerateMessage = async (assistantMessageId: string) => {
    const msgIdx = messages.findIndex((m) => m.id === assistantMessageId);
    if (msgIdx < 0) return;

    const prevUserMsg = [...messages.slice(0, msgIdx)]
      .reverse()
      .find((m) => m.role === "user");
    if (!prevUserMsg) return;

    abortActiveGeneration();

    const targetThreadId = resolvedThreadId;
    const historySnapshot = messages.slice(0, msgIdx - 1);
    // The composer falls back to another model when its saved ID is not in the live catalog
    const catalog = getCachedKenariModels();
    const regenModelId =
      catalog.length === 0 || catalog.some((m) => m.id === composerModelId)
        ? composerModelId
        : prevUserMsg.modelId && prevUserMsg.modelId !== "auto"
        ? prevUserMsg.modelId
        : catalog[0].id;
    const activeEffort = composerEfforts[regenModelId] || prevUserMsg.effort || "High";

    setThreads((prev) =>
      prev.map((t) =>
        t.id === targetThreadId
          ? {
              ...t,
              messages: t.messages.map((m) =>
                m.id === assistantMessageId
                  ? {
                      ...m,
                      content: "",
                      isStreaming: true,
                      modelId: composerAutoMode ? "auto" : regenModelId || m.modelId,
                    }
                  : m
              ),
            }
          : t
      )
    );

    await executeAssistantReply(
      targetThreadId,
      assistantMessageId,
      {
        prompt: prevUserMsg.content,
        mode: composerMode,
        modelId: composerAutoMode ? "auto" : regenModelId,
        modelName: composerAutoMode ? "Auto" : prevUserMsg.modelName || "Kenari AI",
        modelProvider: "kenari",
        effort: activeEffort as EffortLevel,
        autoMode: composerAutoMode,
        attachedFiles: prevUserMsg.attachedFiles?.map((a) => a.name) || [],
        files: [],
      },
      historySnapshot
    );
  };

  if (minimal) {
    return (
      <div
        ref={chatRootRef}
        data-slot="zae-ai-minimal"
        className="zae-chat-root relative flex flex-col items-center w-full max-w-[780px] mx-auto text-left font-sans select-text bg-transparent"
      >
        {messages.length > 0 && (
          <div className="w-full rounded-[22px] border border-ink/15 bg-surface/90 backdrop-blur-md shadow-[0_20px_54px_rgb(var(--shade)/0.22)] mb-3 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-ink/10">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/75">
                ZaeAI
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsKenariModalOpen(true)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
                    isKenariActive
                      ? "bg-emerald-500/15 text-emerald-700 border-emerald-500/35"
                      : "bg-ink/5 text-ink/75 border-ink/15 hover:text-ink"
                  }`}
                >
                  <KeyRound size={11} />
                  <span>Kenari API</span>
                </button>
                <button
                  type="button"
                  onClick={handleClearCurrentMessages}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium text-ink/75 hover:text-ink bg-ink/5 border border-ink/15 transition-colors cursor-pointer"
                  title="Reset chat"
                >
                  <RotateCcw size={11} />
                  <span>Reset</span>
                </button>
              </div>
            </div>
            <div
              ref={feedScrollRef}
              className="max-h-[360px] overflow-y-auto px-4 sm:px-5 py-4 space-y-3"
            >
              {messages.map((message) => (
                <ChatMessageItem
                  key={message.id}
                  message={message}
                  onRegenerate={
                    message.role === "assistant"
                      ? () => void handleRegenerateMessage(message.id)
                      : undefined
                  }
                  onOpenKenariModal={() => setIsKenariModalOpen(true)}
                />
              ))}
              <div ref={messagesEndRef} />
            </div>
          </div>
        )}

        <div className="w-full">
          <AIComposer
            embedded={true}
            fullWidth={true}
            theme="light"
            mode={composerMode}
            onModeChange={setComposerMode}
            modelId={composerModelId}
            onModelChange={setComposerModelId}
            autoMode={composerAutoMode}
            onAutoModeChange={setComposerAutoMode}
            modelEfforts={composerEfforts}
            onEffortChange={handleEffortChange}
            showRobot={true}
            showWelcome={false}
            alwaysShowRobot={true}
            placeholder="Plan, Build, Automate / @ for context"
            isProcessing={isGenerating}
            thoughtCount={thoughtCount}
            showUpgradeBanner={false}
            showWalkthroughControl={false}
            onOpenKenariModal={() => setIsKenariModalOpen(true)}
            isKenariConnected={isKenariActive}
            onSubmit={handleSendMessage}
            onCancel={handleCancelGeneration}
          />
        </div>

        <KenariApiModal
          isOpen={isKenariModalOpen}
          onClose={() => setIsKenariModalOpen(false)}
          onKeySaved={() => setIsKenariActive(hasKenariApiKey())}
          isDark={false}
        />
      </div>
    );
  }

  return (
    <div
      ref={chatRootRef}
      className={`zae-chat-root ${isDark ? "dark" : ""} relative flex flex-col w-full text-left bg-zinc-100 dark:bg-[#121213] text-zinc-900 dark:text-zinc-100 overflow-hidden font-sans select-text ${
        embedded
          ? "h-[640px] sm:h-[680px] rounded-[24px] border border-zinc-200/80 dark:border-white/[0.12] shadow-[0_24px_70px_rgba(0,0,0,0.55)]"
          : "h-screen"
      }`}
    >
      {/* Unified Top Chrome Bar */}
      <header className="shrink-0 h-12 px-2.5 sm:px-3.5 flex items-center justify-between gap-2 z-30 bg-zinc-100 dark:bg-[#121213]">
        <div className="flex items-center gap-1 flex-1 min-w-0">
          {/* App Menu (≡) — desktop dropdown; mobile uses PanelLeft drawer toggle */}
          <div ref={headerMenuRef} className="relative hidden md:block">
            <button
              type="button"
              onClick={() => {
                if (typeof window !== "undefined" && window.innerWidth < 768) {
                  setIsMobileSidebarOpen((prev) => !prev);
                } else {
                  setIsHeaderMenuOpen((prev) => !prev);
                }
              }}
              className="p-2 rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200/70 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
              title="Menu Utama"
              aria-label="Menu Utama"
            >
              <Menu size={16} />
            </button>

            {isHeaderMenuOpen && (
              <div className="hidden md:block absolute left-0 top-10 z-50 w-52 p-1.5 rounded-2xl bg-white dark:bg-[#1e1e22] border border-zinc-200 dark:border-white/10 shadow-2xl text-xs space-y-0.5">
                <button
                  type="button"
                  onClick={() => {
                    handleNewChat(selectedProjectId || undefined);
                    setIsHeaderMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/[0.07] cursor-pointer"
                >
                  <Plus size={14} />
                  <span>Tugas baru</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsDesktopSidebarOpen((prev) => !prev);
                    setIsHeaderMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/[0.07] cursor-pointer"
                >
                  <PanelLeft size={14} />
                  <span>{isDesktopSidebarOpen ? "Sembunyikan Sidebar" : "Tampilkan Sidebar"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsKenariModalOpen(true);
                    setIsHeaderMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/[0.07] cursor-pointer"
                >
                  <KeyRound size={14} />
                  <span>Atur Kenari API Key</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsDark((prev) => !prev);
                    setIsHeaderMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/[0.07] cursor-pointer"
                >
                  {isDark ? <Sun size={14} /> : <Moon size={14} />}
                  <span>{isDark ? "Tema Terang" : "Tema Gelap"}</span>
                </button>
              </div>
            )}
          </div>

          {/* Sidebar Drawer Toggle (◫) */}
          <button
            type="button"
            onClick={handleToggleSidebarPanel}
            className="p-2 rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200/70 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
            title="Toggle Riwayat Percakapan"
            aria-label="Toggle Riwayat Percakapan"
          >
            <PanelLeft size={16} />
          </button>

          {/* Back / Forward Navigation Arrows (← →) */}
          <button
            type="button"
            onClick={handleNavBack}
            disabled={!canGoBack}
            className={`hidden sm:inline-flex p-2 rounded-lg transition-colors ${
              canGoBack
                ? "text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200/70 dark:hover:bg-white/[0.06] cursor-pointer"
                : "text-zinc-400/50 dark:text-zinc-600 cursor-default"
            }`}
            title="Sebelumnya"
            aria-label="Navigasi sebelumnya"
          >
            <ArrowLeft size={15} />
          </button>

          <button
            type="button"
            onClick={handleNavForward}
            disabled={!canGoForward}
            className={`hidden sm:inline-flex p-2 rounded-lg transition-colors ${
              canGoForward
                ? "text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200/70 dark:hover:bg-white/[0.06] cursor-pointer"
                : "text-zinc-400/50 dark:text-zinc-600 cursor-default"
            }`}
            title="Berikutnya"
            aria-label="Navigasi berikutnya"
          >
            <ArrowRight size={15} />
          </button>

          {/* Brand & Active Topic Pill */}
          <div className="ml-1 inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-white/80 dark:bg-white/[0.04] border border-zinc-200/80 dark:border-white/[0.08] text-xs font-medium min-w-0 max-w-full overflow-hidden">
            <span className="font-bold text-zinc-900 dark:text-white shrink-0">ZaeAI</span>
            <span className="hidden sm:inline text-zinc-300 dark:text-zinc-600 shrink-0">/</span>
            <span className="hidden sm:inline font-semibold text-zinc-600 dark:text-zinc-300 truncate max-w-28 md:max-w-72">
              {activeThread?.title || "Obrolan Baru"}
            </span>
          </div>
        </div>

        {/* Right Header Utilities */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsKenariModalOpen(true)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer active:scale-95 ${
              isKenariActive
                ? "bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/30 dark:border-emerald-500/40"
                : "bg-white/80 dark:bg-white/[0.04] text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-white/10 hover:border-emerald-500/40 hover:text-emerald-500"
            }`}
            title="Atur Kunci API Kenari AI (kenari.id)"
          >
            <KeyRound size={13} className={isKenariActive ? "text-emerald-500" : ""} />
            <span className="hidden sm:inline">Kenari API</span>
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isKenariActive ? "bg-emerald-500 animate-pulse" : "bg-amber-400"
              }`}
            />
          </button>

          <button
            type="button"
            onClick={() => handleNewChat(selectedProjectId || undefined)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 dark:bg-white/[0.07] hover:bg-white dark:hover:bg-white/15 text-xs font-semibold text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-white/10 transition-all cursor-pointer active:scale-95"
            title="Mulai obrolan baru"
          >
            <Plus size={13} strokeWidth={2.5} />
            <span className="hidden sm:inline">Obrolan Baru</span>
          </button>

          {messages.length > 0 && (
            <button
              type="button"
              onClick={handleClearCurrentMessages}
              className="p-2 rounded-xl text-zinc-500 hover:text-red-500 hover:bg-zinc-200/60 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
              title="Bersihkan percakapan saat ini"
              aria-label="Bersihkan percakapan saat ini"
            >
              <RotateCcw size={15} />
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsDark((prev) => !prev)}
            className="p-2 rounded-xl text-zinc-500 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200/60 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
            title={isDark ? "Tema Terang" : "Tema Gelap"}
            aria-label={isDark ? "Tema Terang" : "Tema Gelap"}
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </header>

      {/* Main Workspace Area: Left Dual Sidebar + Right Chat Canvas */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        <ChatSidebar
          threads={threads}
          projects={projects}
          activeThreadId={resolvedThreadId}
          selectedProjectId={selectedProjectId}
          onSelectThread={handleSelectThread}
          onNewChat={handleNewChat}
          onDeleteThread={handleDeleteThread}
          onCreateProject={handleCreateProject}
          onDeleteProject={handleDeleteProject}
          onSelectProject={setSelectedProjectId}
          isDesktopOpen={isDesktopSidebarOpen}
          isMobileOpen={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
          onOpenDesktopSidebar={() => setIsDesktopSidebarOpen(true)}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          isKenariActive={isKenariActive}
          loadedModelCount={loadedModelCount}
          onOpenKenariModal={() => setIsKenariModalOpen(true)}
          onExportData={handleExportWorkspace}
          onResetWorkspace={handleResetWorkspace}
          embedded={embedded}
        />

        {/* Right Chat Canvas */}
        <main className="relative flex-1 flex flex-col h-full min-w-0 overflow-hidden bg-white dark:bg-[#0d0e11] md:rounded-tl-2xl border-t md:border-l border-zinc-200/80 dark:border-white/[0.06]">
          {/* Chat Feed Area — Full Left-Right aligned layout */}
          <div ref={feedScrollRef} className="flex-1 overflow-y-auto px-2 sm:px-6 md:px-8 lg:px-12 py-6">
            {messages.length === 0 ? (
              <div className="w-full max-w-4xl lg:max-w-5xl xl:max-w-6xl mx-auto min-h-full flex flex-col items-center justify-center py-6 px-2 sm:px-4">
                <div className="w-full">
                  <AIComposer
                    embedded={true}
                    fullWidth={true}
                    theme={isDark ? "dark" : "light"}
                    mode={composerMode}
                    onModeChange={setComposerMode}
                    modelId={composerModelId}
                    onModelChange={setComposerModelId}
                    autoMode={composerAutoMode}
                    onAutoModeChange={setComposerAutoMode}
                    modelEfforts={composerEfforts}
                    onEffortChange={handleEffortChange}
                    showRobot={true}
                    showWelcome={true}
                    title="How can I help you today?"
                    subtitle="Tanyakan sesuatu, tulis kode, atau visualisasikan data dengan model Kenari."
                    placeholder="Plan, Build, Automate / @ for context"
                    isProcessing={isGenerating}
                    thoughtCount={thoughtCount}
                    showUpgradeBanner={false}
                    showWalkthroughControl={false}
                    onOpenKenariModal={() => setIsKenariModalOpen(true)}
                    isKenariConnected={isKenariActive}
                    onSubmit={handleSendMessage}
                    onCancel={handleCancelGeneration}
                  />
                </div>
              </div>
            ) : (
              <div className="w-full px-2 sm:px-4 md:px-8 lg:px-12 space-y-3 pb-4">
                {messages.map((message) => (
                  <ChatMessageItem
                    key={message.id}
                    message={message}
                    onRegenerate={
                      message.role === "assistant"
                        ? () => void handleRegenerateMessage(message.id)
                        : undefined
                    }
                    onOpenKenariModal={() => setIsKenariModalOpen(true)}
                  />
                ))}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {/* Docked Bottom Composer — Zero Overlap, Full Left-Right Width */}
          {messages.length > 0 && (
            <div className="relative shrink-0 bg-white dark:bg-[#0d0e11] pt-1 pb-4 px-4 sm:px-8 md:px-12 lg:px-16 z-20">
              <div className="pointer-events-none absolute -top-6 inset-x-0 h-6 bg-gradient-to-t from-white dark:from-[#0d0e11] to-transparent" />
              <div className="w-full">
                <AIComposer
                  embedded={true}
                  fullWidth={true}
                  theme={isDark ? "dark" : "light"}
                  mode={composerMode}
                  onModeChange={setComposerMode}
                  modelId={composerModelId}
                  onModelChange={setComposerModelId}
                  autoMode={composerAutoMode}
                  onAutoModeChange={setComposerAutoMode}
                  modelEfforts={composerEfforts}
                  onEffortChange={handleEffortChange}
                  showRobot={true}
                  showWelcome={false}
                  alwaysShowRobot={true}
                  placeholder="Plan, Build, Automate / @ for context"
                  isProcessing={isGenerating}
                  thoughtCount={thoughtCount}
                  showUpgradeBanner={false}
                  showWalkthroughControl={false}
                  onOpenKenariModal={() => setIsKenariModalOpen(true)}
                  isKenariConnected={isKenariActive}
                  onSubmit={handleSendMessage}
                  onCancel={handleCancelGeneration}
                />
                <div className="mt-2 text-center text-[10px] font-mono text-zinc-400 dark:text-zinc-500">
                  ZaeAI · Tekan{" "}
                  <kbd className="px-1 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800">Enter</kbd> untuk
                  mengirim,{" "}
                  <kbd className="px-1 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800">
                    Shift+Enter
                  </kbd>{" "}
                  baris baru.
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Kenari API Key Settings Modal */}
      <KenariApiModal
        isOpen={isKenariModalOpen}
        onClose={() => setIsKenariModalOpen(false)}
        onKeySaved={() => setIsKenariActive(hasKenariApiKey())}
        isDark={isDark}
      />
    </div>
  );
}

export default ChatView;
