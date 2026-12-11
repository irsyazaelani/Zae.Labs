import React, { useState, useRef, useEffect } from "react";
import { ChatProject, ChatThread } from "@/types/chat";
import {
  Plus,
  Search,
  Bell,
  ChevronDown,
  ChevronRight,
  Clock,
  Puzzle,
  Inbox,
  MessageSquarePlus,
  MessageSquare,
  Trash2,
  Folder,
  FolderPlus,
  X,
  Sun,
  Moon,
  KeyRound,
  Check,
  Download,
  RotateCcw,
} from "lucide-react";

interface ChatSidebarProps {
  threads: ChatThread[];
  projects: ChatProject[];
  activeThreadId: string;
  selectedProjectId: string | null;
  onSelectThread: (id: string) => void;
  onNewChat: (projectId?: string) => void;
  onDeleteThread: (id: string) => void;
  onCreateProject: (name: string) => void;
  onDeleteProject: (id: string) => void;
  onSelectProject: (id: string | null) => void;
  isDesktopOpen: boolean;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
  onOpenDesktopSidebar: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  isKenariActive: boolean;
  loadedModelCount?: number;
  onOpenKenariModal: () => void;
  onExportData?: () => void;
  onResetWorkspace?: () => void;
  embedded?: boolean;
}

type RailTab = "tasks" | "history" | "projects";

function ZaeGeometricMark({ className = "" }: { className?: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      {/* 4-shape geometric mark inspired by modern minimal AI workspace */}
      <path d="M3 4.5C3 3.67 3.67 3 4.5 3H10.5V10.5H5.2C3.98 10.5 3 9.52 3 8.3V4.5Z" />
      <circle cx="17.25" cy="6.75" r="3.75" />
      <path d="M3 13.5H10.5V21L3 13.5Z" />
      <circle cx="17.25" cy="17.25" r="3.75" />
    </svg>
  );
}

export function ChatSidebar({
  threads,
  projects,
  activeThreadId,
  selectedProjectId,
  onSelectThread,
  onNewChat,
  onDeleteThread,
  onCreateProject,
  onDeleteProject,
  onSelectProject,
  isDesktopOpen,
  isMobileOpen,
  onCloseMobile,
  onOpenDesktopSidebar,
  isDark,
  onToggleTheme,
  isKenariActive,
  loadedModelCount = 0,
  onOpenKenariModal,
  onExportData,
  onResetWorkspace,
  embedded = false,
}: ChatSidebarProps) {
  const [activeRailTab, setActiveRailTab] = useState<RailTab>("tasks");
  const [isProjectsOpen, setIsProjectsOpen] = useState(true);
  const [isRecentOpen, setIsRecentOpen] = useState(true);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isBellOpen, setIsBellOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [isAddingProject, setIsAddingProject] = useState(false);
  const [newProjectName, setNewProjectName] = useState("");

  const searchInputRef = useRef<HTMLInputElement>(null);
  const projectInputRef = useRef<HTMLInputElement>(null);
  const profilePopoverRef = useRef<HTMLDivElement>(null);
  const projectsSectionRef = useRef<HTMLElement>(null);
  const recentSectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      searchInputRef.current?.focus();
    }
  }, [isSearchOpen]);

  useEffect(() => {
    if (isAddingProject) {
      projectInputRef.current?.focus();
    }
  }, [isAddingProject]);

  useEffect(() => {
    if (!isProfileOpen && !isBellOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (isProfileOpen && profilePopoverRef.current && !profilePopoverRef.current.contains(e.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsProfileOpen(false);
        setIsBellOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [isProfileOpen, isBellOpen]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Only list started conversations under "Terbaru" so a clean session displays "Belum ada tugas"
  const startedThreads = threads.filter((t) => {
    const hasStarted = t.messages.length > 0;
    if (!hasStarted) return false;
    if (selectedProjectId && t.projectId !== selectedProjectId) return false;
    if (normalizedQuery) {
      return t.title.toLowerCase().includes(normalizedQuery);
    }
    return true;
  });

  const filteredProjects = projects.filter((p) =>
    normalizedQuery ? p.name.toLowerCase().includes(normalizedQuery) : true
  );

  const handleSubmitNewProject = () => {
    const trimmed = newProjectName.trim();
    if (trimmed) {
      onCreateProject(trimmed);
    }
    setNewProjectName("");
    setIsAddingProject(false);
  };

  const handleRailAction = (tab: RailTab) => {
    setActiveRailTab(tab);
    onOpenDesktopSidebar();
    if (tab === "history") {
      setIsRecentOpen(true);
      requestAnimationFrame(() => {
        recentSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    } else if (tab === "projects") {
      setIsProjectsOpen(true);
      requestAnimationFrame(() => {
        projectsSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    }
  };

  const renderRail = (compactMobile = false) => (
    <div
      className={`flex flex-col items-center justify-between w-14 shrink-0 py-2 select-none ${
        compactMobile ? "bg-zinc-100 dark:bg-[#131315] border-r border-zinc-200/70 dark:border-white/[0.06]" : ""
      }`}
    >
      {/* Top Rail Buttons */}
      <div className="flex flex-col items-center gap-2.5">
        {/* Geometric Workspace Emblem */}
        <button
          type="button"
          onClick={() => {
            setActiveRailTab("tasks");
            onSelectProject(null);
            onNewChat();
            onCloseMobile();
          }}
          title="ZaeAI Home / Tugas Baru"
          aria-label="ZaeAI Home"
          className="w-10 h-10 rounded-full border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#1b1b1e] text-zinc-900 dark:text-white flex items-center justify-center shadow-xs hover:border-zinc-300 dark:hover:border-white/25 transition-all cursor-pointer active:scale-95"
        >
          <ZaeGeometricMark className="w-4 h-4" />
        </button>

        {/* New Task / Chat+ */}
        <button
          type="button"
          onClick={() => {
            handleRailAction("tasks");
            onNewChat(selectedProjectId || undefined);
            onCloseMobile();
          }}
          title="Tugas baru"
          aria-label="Tugas baru"
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer ${
            activeRailTab === "tasks"
              ? "bg-zinc-200/90 dark:bg-[#262629] text-zinc-950 dark:text-white shadow-xs"
              : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200/60 dark:hover:bg-white/[0.06]"
          }`}
        >
          <MessageSquarePlus size={18} strokeWidth={1.9} />
        </button>

        {/* History / Clock */}
        <button
          type="button"
          onClick={() => handleRailAction("history")}
          title="Riwayat Terbaru"
          aria-label="Riwayat Terbaru"
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer ${
            activeRailTab === "history"
              ? "bg-zinc-200/90 dark:bg-[#262629] text-zinc-950 dark:text-white shadow-xs"
              : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200/60 dark:hover:bg-white/[0.06]"
          }`}
        >
          <Clock size={18} strokeWidth={1.9} />
        </button>

        {/* Connectors / Puzzle (Kenari API) */}
        <button
          type="button"
          onClick={() => {
            onOpenKenariModal();
            onCloseMobile();
          }}
          title="Konektor & Kenari API Key"
          aria-label="Konektor & Kenari API Key"
          className="relative w-10 h-10 rounded-full flex items-center justify-center text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200/60 dark:hover:bg-white/[0.06] transition-all cursor-pointer"
        >
          <Puzzle size={18} strokeWidth={1.9} />
          {isKenariActive && (
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-zinc-100 dark:ring-[#131315]" />
          )}
        </button>

        {/* Inbox / Proyek Tray */}
        <button
          type="button"
          onClick={() => handleRailAction("projects")}
          title="Proyek & Arsip"
          aria-label="Proyek & Arsip"
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer ${
            activeRailTab === "projects"
              ? "bg-zinc-200/90 dark:bg-[#262629] text-zinc-950 dark:text-white shadow-xs"
              : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200/60 dark:hover:bg-white/[0.06]"
          }`}
        >
          <Inbox size={18} strokeWidth={1.9} />
        </button>
      </div>

      {/* Bottom Profile Monogram & Workspace Settings Menu */}
      <div ref={profilePopoverRef} className="relative pt-3">
        <button
          type="button"
          onClick={() => {
            setConfirmReset(false);
            setIsProfileOpen((prev) => !prev);
          }}
          title="IRSYA · Pengaturan Akun & Workspace"
          aria-label="Akun dan pengaturan cepat"
          aria-expanded={isProfileOpen}
          className={`relative w-9 h-9 rounded-full border flex items-center justify-center text-[11px] font-semibold tracking-tight transition-all cursor-pointer ${
            isProfileOpen
              ? "bg-zinc-900 text-white border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:border-white/25"
              : "bg-white dark:bg-[#1b1c20] text-zinc-800 dark:text-zinc-200 border-zinc-300/80 dark:border-white/[0.12] hover:border-zinc-400 dark:hover:border-white/25"
          }`}
        >
          <span>IR</span>
          <span
            className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-zinc-100 dark:border-[#121213] ${
              isKenariActive ? "bg-emerald-500" : "bg-amber-400"
            }`}
          />
        </button>

        {isProfileOpen && (
          <div className="absolute bottom-11 left-0 z-50 w-64 rounded-xl bg-white dark:bg-[#191a1d] border border-zinc-200 dark:border-white/[0.1] shadow-xl overflow-hidden text-xs">
            {/* Identity Header */}
            <div className="px-3 py-2.5 border-b border-zinc-200/80 dark:border-white/[0.06] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-7 h-7 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-white/10 flex items-center justify-center text-[11px] font-semibold text-zinc-800 dark:text-zinc-200 shrink-0">
                  IR
                </div>
                <div className="min-w-0">
                  <div className="font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                    IRSYA
                  </div>
                  <div className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                    Workspace Lokal
                  </div>
                </div>
              </div>
              <span
                className={`px-1.5 py-0.5 rounded text-[10px] font-mono border ${
                  isKenariActive
                    ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 border-zinc-200 dark:border-white/10"
                }`}
              >
                {isKenariActive ? "Aktif" : "Kosong"}
              </span>
            </div>

            {/* Live Workspace Counters */}
            <div className="grid grid-cols-3 divide-x divide-zinc-200/80 dark:divide-white/[0.06] border-b border-zinc-200/80 dark:border-white/[0.06] bg-zinc-50/70 dark:bg-white/[0.02] text-center">
              <div className="py-2 px-1">
                <div className="font-semibold text-zinc-900 dark:text-zinc-100 tabular-nums">
                  {totalStartedCount}
                </div>
                <div className="text-[10px] text-zinc-500 dark:text-zinc-400">Obrolan</div>
              </div>
              <div className="py-2 px-1">
                <div className="font-semibold text-zinc-900 dark:text-zinc-100 tabular-nums">
                  {projects.length}
                </div>
                <div className="text-[10px] text-zinc-500 dark:text-zinc-400">Proyek</div>
              </div>
              <div className="py-2 px-1">
                <div className="font-semibold text-zinc-900 dark:text-zinc-100 tabular-nums">
                  {loadedModelCount}
                </div>
                <div className="text-[10px] text-zinc-500 dark:text-zinc-400">Model</div>
              </div>
            </div>

            {/* Appearance Toggle Row */}
            <div className="p-2 border-b border-zinc-200/80 dark:border-white/[0.06] flex items-center justify-between gap-2">
              <span className="px-1 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                Tampilan
              </span>
              <div className="inline-flex items-center rounded-lg bg-zinc-100 dark:bg-zinc-800/80 p-0.5 border border-zinc-200/70 dark:border-white/[0.06]">
                <button
                  type="button"
                  onClick={() => {
                    if (isDark) onToggleTheme();
                  }}
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] transition-colors cursor-pointer ${
                    !isDark
                      ? "bg-white text-zinc-900 font-medium shadow-xs"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  <Sun size={11} />
                  <span>Terang</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!isDark) onToggleTheme();
                  }}
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] transition-colors cursor-pointer ${
                    isDark
                      ? "bg-zinc-700 text-white font-medium shadow-xs"
                      : "text-zinc-500 hover:text-zinc-800"
                  }`}
                >
                  <Moon size={11} />
                  <span>Gelap</span>
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="p-1 space-y-0.5">
              <button
                type="button"
                onClick={() => {
                  setIsProfileOpen(false);
                  onOpenKenariModal();
                  onCloseMobile();
                }}
                className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <KeyRound size={13} className="text-zinc-400" />
                  <span>Kenari API Key</span>
                </span>
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isKenariActive ? "bg-emerald-500" : "bg-amber-400"
                  }`}
                />
              </button>

              {onExportData && (
                <button
                  type="button"
                  onClick={() => {
                    onExportData();
                    setIsProfileOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Download size={13} className="text-zinc-400" />
                    <span>Ekspor Riwayat (.json)</span>
                  </span>
                </button>
              )}

              {onResetWorkspace && (
                <button
                  type="button"
                  onClick={() => {
                    if (!confirmReset) {
                      setConfirmReset(true);
                      return;
                    }
                    onResetWorkspace();
                    setConfirmReset(false);
                    setIsProfileOpen(false);
                    onCloseMobile();
                  }}
                  className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-lg transition-colors cursor-pointer ${
                    confirmReset
                      ? "bg-red-500/15 text-red-600 dark:text-red-400 font-semibold"
                      : "text-zinc-500 dark:text-zinc-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-500/10"
                  }`}
                >
                  <RotateCcw size={13} />
                  <span>{confirmReset ? "Klik lagi untuk reset" : "Reset Obrolan"}</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderDrawerCard = (showMobileClose = false) => (
    <div className="flex flex-col h-full w-full rounded-2xl bg-white dark:bg-[#1a1a1c] border border-zinc-200/90 dark:border-white/[0.08] overflow-hidden shadow-xs">
      {/* Top Action Row: + Tugas baru | Search | Bell */}
      <div className="px-3.5 pt-3.5 pb-2.5 flex items-center justify-between gap-2 shrink-0">
        <button
          type="button"
          onClick={() => {
            onNewChat(selectedProjectId || undefined);
            onCloseMobile();
          }}
          className="inline-flex items-center gap-2.5 py-1 text-[13.5px] font-medium text-zinc-900 dark:text-zinc-100 hover:text-emerald-600 dark:hover:text-white transition-colors cursor-pointer"
        >
          <Plus size={16} strokeWidth={2} />
          <span>Tugas baru</span>
        </button>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => {
              setIsSearchOpen((prev) => !prev);
              setIsBellOpen(false);
              if (isSearchOpen) setSearchQuery("");
            }}
            title="Cari tugas atau proyek"
            aria-label="Cari tugas atau proyek"
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
              isSearchOpen
                ? "bg-zinc-200/80 dark:bg-white/10 text-zinc-900 dark:text-white"
                : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-white/[0.06]"
            }`}
          >
            <Search size={15} />
          </button>

          <button
            type="button"
            onClick={() => {
              setIsBellOpen((prev) => !prev);
              setIsSearchOpen(false);
            }}
            title="Notifikasi & Status"
            aria-label="Notifikasi"
            className={`relative p-1.5 rounded-lg transition-colors cursor-pointer ${
              isBellOpen
                ? "bg-zinc-200/80 dark:bg-white/10 text-zinc-900 dark:text-white"
                : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-white/[0.06]"
            }`}
          >
            <Bell size={15} />
          </button>

          {showMobileClose && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Tutup sidebar"
              className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/[0.06] cursor-pointer"
            >
              <X size={15} />
            </button>
          )}
        </div>
      </div>

      {/* Expandable Inline Search Input */}
      {isSearchOpen && (
        <div className="px-3 pb-2.5 shrink-0">
          <div className="relative">
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  setSearchQuery("");
                  setIsSearchOpen(false);
                }
              }}
              placeholder="Cari tugas atau proyek..."
              className="w-full px-3 py-1.5 pr-7 rounded-xl bg-zinc-100 dark:bg-white/[0.05] border border-zinc-200 dark:border-white/[0.08] text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-400 dark:focus:ring-white/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Bersihkan pencarian"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer"
              >
                <X size={12} />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Compact Notification Panel */}
      {isBellOpen && (
        <div className="mx-3 mb-2.5 p-2.5 rounded-xl bg-zinc-100/80 dark:bg-white/[0.04] border border-zinc-200/70 dark:border-white/[0.06] text-[11px] space-y-2 shrink-0">
          <div className="flex items-center justify-between font-medium text-zinc-800 dark:text-zinc-200">
            <span>Status ZaeAI</span>
            <button
              type="button"
              onClick={() => setIsBellOpen(false)}
              aria-label="Tutup status"
              className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer"
            >
              <X size={12} />
            </button>
          </div>
          <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">
            {isKenariActive
              ? "Kenari AI API Key terpasang dan siap dipakai."
              : "Kenari API Key belum dipasang. Daftar model dikosongkan hingga key diatur."}
          </p>
          <button
            type="button"
            onClick={() => {
              setIsBellOpen(false);
              onOpenKenariModal();
              onCloseMobile();
            }}
            className="w-full inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/25 font-semibold transition-colors cursor-pointer"
          >
            <KeyRound size={11} />
            <span>{isKenariActive ? "Kelola Kenari API Key" : "Pasang Kenari API Key"}</span>
          </button>
        </div>
      )}

      {/* Main Accordions: Proyek & Terbaru */}
      <div className="flex-1 overflow-y-auto px-3 pt-1 pb-3 space-y-5">
        {/* Section 1: Proyek */}
        <section ref={projectsSectionRef} className="space-y-1.5">
          <div className="flex items-center justify-between group px-1">
            <button
              type="button"
              onClick={() => setIsProjectsOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 py-1 text-[13px] font-medium text-zinc-800 dark:text-zinc-200 hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer"
            >
              <span>Proyek</span>
              {isProjectsOpen ? (
                <ChevronDown size={13} className="text-zinc-500 dark:text-zinc-400" />
              ) : (
                <ChevronRight size={13} className="text-zinc-500 dark:text-zinc-400" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setIsProjectsOpen(true);
                setIsAddingProject((prev) => !prev);
              }}
              title="Tambah proyek baru"
              aria-label="Tambah proyek baru"
              className="opacity-70 md:opacity-0 md:group-hover:opacity-100 focus:opacity-100 p-1 rounded-md text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-white/[0.06] transition-all cursor-pointer"
            >
              <FolderPlus size={13} />
            </button>
          </div>

          {isProjectsOpen && (
            <div className="space-y-1">
              {isAddingProject && (
                <div className="flex items-center gap-1 px-1 pb-1">
                  <input
                    ref={projectInputRef}
                    type="text"
                    value={newProjectName}
                    onChange={(e) => setNewProjectName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleSubmitNewProject();
                      } else if (e.key === "Escape") {
                        setNewProjectName("");
                        setIsAddingProject(false);
                      }
                    }}
                    placeholder="Nama proyek..."
                    className="flex-1 min-w-0 px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-white/[0.06] border border-zinc-200 dark:border-white/10 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleSubmitNewProject}
                    aria-label="Simpan proyek"
                    className="p-1 rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/25 cursor-pointer"
                  >
                    <Check size={13} />
                  </button>
                </div>
              )}

              {filteredProjects.length === 0 ? (
                <div className="px-1.5 py-0.5 text-xs text-zinc-400 dark:text-zinc-500">
                  {normalizedQuery ? "Proyek tidak ditemukan" : "Belum ada proyek"}
                </div>
              ) : (
                filteredProjects.map((project) => {
                  const isSelected = selectedProjectId === project.id;
                  return (
                    <div
                      key={project.id}
                      onClick={() => onSelectProject(isSelected ? null : project.id)}
                      className={`group flex items-center justify-between gap-2 px-2 py-1.5 rounded-xl text-xs transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-zinc-200/80 dark:bg-white/[0.08] text-zinc-950 dark:text-white font-medium"
                          : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/[0.05] hover:text-zinc-900 dark:hover:text-zinc-200"
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0 flex-1">
                        <Folder
                          size={13}
                          className={isSelected ? "text-emerald-500 shrink-0" : "opacity-60 shrink-0"}
                        />
                        <span className="truncate">{project.name}</span>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteProject(project.id);
                        }}
                        aria-label="Hapus proyek"
                        title="Hapus proyek"
                        className="opacity-70 md:opacity-0 md:group-hover:opacity-100 p-0.5 text-zinc-400 hover:text-red-500 cursor-pointer shrink-0"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          )}
        </section>

        {/* Section 2: Terbaru */}
        <section ref={recentSectionRef} className="space-y-1.5">
          <div className="flex items-center justify-between px-1">
            <button
              type="button"
              onClick={() => setIsRecentOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 py-1 text-[13px] font-medium text-zinc-800 dark:text-zinc-200 hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer"
            >
              <span>Terbaru</span>
              {isRecentOpen ? (
                <ChevronDown size={13} className="text-zinc-500 dark:text-zinc-400" />
              ) : (
                <ChevronRight size={13} className="text-zinc-500 dark:text-zinc-400" />
              )}
            </button>

            {selectedProjectId && (
              <button
                type="button"
                onClick={() => onSelectProject(null)}
                className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
              >
                Semua
              </button>
            )}
          </div>

          {isRecentOpen && (
            <div className="space-y-1">
              {startedThreads.length === 0 ? (
                <div className="px-1.5 py-0.5 text-xs text-zinc-400 dark:text-zinc-500">
                  {normalizedQuery ? "Tugas tidak ditemukan" : "Belum ada tugas"}
                </div>
              ) : (
                startedThreads.map((thread) => {
                  const isActive = thread.id === activeThreadId;
                  return (
                    <div
                      key={thread.id}
                      onClick={() => {
                        onSelectThread(thread.id);
                        onCloseMobile();
                      }}
                      className={`group relative flex items-center justify-between gap-2 px-2 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                        isActive
                          ? "bg-zinc-200/80 dark:bg-white/[0.08] text-zinc-950 dark:text-white"
                          : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/[0.05] hover:text-zinc-900 dark:hover:text-zinc-200"
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0 flex-1">
                        <MessageSquare
                          size={13}
                          className={isActive ? "text-emerald-500 shrink-0" : "opacity-60 shrink-0"}
                        />
                        <span className="truncate">{thread.title}</span>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteThread(thread.id);
                        }}
                        title="Hapus tugas"
                        aria-label="Hapus tugas"
                        className="opacity-70 md:opacity-0 md:group-hover:opacity-100 p-1 text-zinc-400 hover:text-red-500 transition-opacity cursor-pointer rounded shrink-0"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );

  const totalStartedCount = threads.filter((t) => t.messages.length > 0).length;

  return (
    <>
      {/* Desktop Dual-Column Sidebar: Persistent Slim Rail + Rounded Expandable Panel */}
      <aside className="hidden md:flex h-full shrink-0 bg-zinc-100 dark:bg-[#121213] select-none">
        {renderRail(false)}

        <div
          className={`transition-all duration-300 ease-in-out overflow-hidden shrink-0 ${
            isDesktopOpen ? "w-64 opacity-100 pr-2 pb-2" : "w-0 opacity-0 pr-0 pb-2 pointer-events-none"
          }`}
        >
          <div className="w-[248px] h-full">{renderDrawerCard(false)}</div>
        </div>
      </aside>

      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          onClick={onCloseMobile}
          className={`${embedded ? "absolute" : "fixed"} inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden`}
        />
      )}

      {/* Mobile Combined Drawer (Icon Rail + Rounded Panel) */}
      <aside
        className={`${embedded ? "absolute" : "fixed"} inset-y-0 left-0 z-50 flex md:hidden w-[312px] max-w-[90%] bg-zinc-100 dark:bg-[#121213] border-r border-zinc-200 dark:border-white/10 shadow-2xl transition-transform duration-300 ease-in-out ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full pointer-events-none"
        }`}
      >
        {renderRail(true)}
        <div className="flex-1 min-w-0 p-2">{renderDrawerCard(true)}</div>
      </aside>
    </>
  );
}
