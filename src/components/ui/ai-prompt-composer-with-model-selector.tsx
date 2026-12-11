'use client';

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { motion } from 'framer-motion';
import { PiBrainFill } from 'react-icons/pi';
import { RefreshCw, KeyRound } from 'lucide-react';
import { RobotBeta } from '@/components/ui/ai-mascot-input';
import {
  DEFAULT_FAVORITE_MODEL_IDS,
  KENARI_UPDATED_EVENT,
  KenariCatalogModel,
  ModelProvider,
  fetchKenariModels,
  getCachedKenariModels,
  hasKenariApiKey,
} from '@/lib/kenari-api';
import { ModelProviderIcon } from '@/components/chat/model-provider-icon';

import {
  EffortSlider,
  type EffortLevel as SliderEffortId,
} from '@/components/ui/effort-slider';

export type ThemeMode = 'dark' | 'light';
export type ComposerMode = 'Plan' | 'Ask' | 'Build';
export type EffortLevel = 'Low' | 'Medium' | 'High' | 'Extra' | 'Max' | 'Ultracode';

const SLIDER_TO_COMPOSER_EFFORT: Record<SliderEffortId, EffortLevel> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  xhigh: 'Extra',
  max: 'Max',
  ultracode: 'Ultracode',
};

const COMPOSER_TO_SLIDER_EFFORT: Record<EffortLevel, SliderEffortId> = {
  Low: 'low',
  Medium: 'medium',
  High: 'high',
  Extra: 'xhigh',
  Max: 'max',
  Ultracode: 'ultracode',
};
type ModelFilterTab = 'fav' | 'all';

export interface AIComposerSubmission {
  prompt: string;
  mode: ComposerMode;
  modelId: string;
  modelName: string;
  modelProvider?: ModelProvider;
  effort: EffortLevel;
  autoMode: boolean;
  attachedFiles: string[];
  files: File[];
}

export interface AIComposerProps {
  /** Theme applied on mount when uncontrolled. */
  initialTheme?: ThemeMode;
  /** Controlled theme synchronized with parent app (e.g. ZaeAI dark/light toggle). */
  theme?: ThemeMode;
  /** Controlled active mode (`Plan` | `Ask` | `Build`). */
  mode?: ComposerMode;
  onModeChange?: (mode: ComposerMode) => void;
  /** Controlled active model ID. */
  modelId?: string;
  onModelChange?: (modelId: string) => void;
  /** Controlled Auto routing toggle. */
  autoMode?: boolean;
  onAutoModeChange?: (auto: boolean) => void;
  /** Controlled per-model effort overrides. */
  modelEfforts?: Record<string, EffortLevel>;
  onEffortChange?: (modelId: string, effort: EffortLevel) => void;
  /** Embed cleanly inside an outer chat view without full-page backdrop. */
  embedded?: boolean;
  /** Expand composer full width left-to-right. */
  fullWidth?: boolean;
  /** Show the welcome title banner with robot mascot when idle. */
  showWelcome?: boolean;
  /** Always keep animated RobotBeta perched on the composer card. */
  alwaysShowRobot?: boolean;
  /** Enable/disable RobotBeta mascot display. */
  showRobot?: boolean;
  /** Welcome heading text. */
  title?: string;
  /** Welcome subtitle text. */
  subtitle?: string;
  /** Custom textarea placeholder text. */
  placeholder?: string;
  /** External generating/processing state (activates amber robot + cancel control). */
  isProcessing?: boolean;
  /** Cancel callback invoked while isProcessing is active. */
  onCancel?: () => void;
  /** Show the optional upgrade banner below the composer. */
  showUpgradeBanner?: boolean;
  /** Show the interactive walkthrough button. */
  showWalkthroughControl?: boolean;
  /** Open Kenari API Key configuration modal when unconfigured. */
  onOpenKenariModal?: () => void;
  /** Explicit parent connection status synced with KenariApiModal. */
  isKenariConnected?: boolean;
  /** Completed/submitted prompt count used for RobotBeta post-thinking reactions. */
  thoughtCount?: number;
  /** Receives the prompt, mode, model, effort, and selected files. */
  onSubmit?: (submission: AIComposerSubmission) => void | Promise<void>;
}

interface ModelOption extends KenariCatalogModel {
  effort: EffortLevel;
  isFav: boolean;
}

interface ContextTagOption {
  tag: string;
  category: string;
}

interface ISpeechRecognitionEvent {
  results: {
    length: number;
    [index: number]: {
      [index: number]: {
        transcript: string;
      };
    };
  };
}

interface ISpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onstart: (() => void) | null;
  onresult: ((event: ISpeechRecognitionEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionConstructor = new () => ISpeechRecognitionInstance;

const FAV_STORAGE_KEY = 'zaeai_fav_models_v2';

const CONTEXT_OPTIONS: ContextTagOption[] = [
  { tag: '@codebase', category: 'Workspace' },
  { tag: '@docs', category: 'References' },
  { tag: '@terminal', category: 'Last output' },
];

const ALL_MODES: ComposerMode[] = ['Plan', 'Ask', 'Build'];

function loadFavoriteIds(): string[] {
  try {
    const saved = localStorage.getItem(FAV_STORAGE_KEY);
    if (saved) {
      const parsed: unknown = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed.filter((item): item is string => typeof item === 'string');
      }
    }
  } catch {
    // Ignore storage access errors
  }
  return DEFAULT_FAVORITE_MODEL_IDS;
}

function normalizeModelKey(id: string): string {
  const withoutNs = id.includes('/') ? id.split('/').pop() || id : id;
  return withoutNs.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function isModelFavorite(id: string, favIds: string[]): boolean {
  if (favIds.includes(id)) return true;
  const norm = normalizeModelKey(id);
  return favIds.some((fid) => normalizeModelKey(fid) === norm);
}

function hydrateModels(
  catalog: KenariCatalogModel[],
  favIds: string[]
): ModelOption[] {
  return catalog.map((m) => ({
    ...m,
    effort: m.defaultEffort,
    isFav: isModelFavorite(m.id, favIds),
  }));
}

function loadInitialModels(): ModelOption[] {
  const catalog = getCachedKenariModels();
  if (catalog.length === 0) return [];
  const favIds = loadFavoriteIds();
  return hydrateModels(catalog, favIds);
}

function loadInitialTheme(fallback?: ThemeMode): ThemeMode {
  if (fallback) return fallback;
  try {
    const saved = localStorage.getItem('ai_composer_theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'dark';
}

function CheckmarkIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      className="flex-shrink-0"
      style={{ color: 'var(--text-primary)' }}
    >
      <path
        d="M3.2 8.5L6.5 11.8L13 4.5"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function AIComposer({
  initialTheme,
  theme: controlledTheme,
  mode: controlledMode,
  onModeChange,
  modelId: controlledModelId,
  onModelChange,
  autoMode: controlledAutoMode,
  onAutoModeChange,
  modelEfforts: controlledModelEfforts,
  onEffortChange,
  embedded = false,
  fullWidth = false,
  showWelcome = false,
  alwaysShowRobot = false,
  showRobot = false,
  title = 'How can I help you today?',
  subtitle = 'Tanyakan sesuatu atau pilih konteks dengan / dan @',
  placeholder = 'Plan, Build, Automate / @ for context',
  isProcessing = false,
  onCancel,
  showUpgradeBanner = true,
  showWalkthroughControl = true,
  onOpenKenariModal,
  isKenariConnected,
  thoughtCount = 0,
  onSubmit,
}: AIComposerProps = {}) {
  const [internalTheme, setInternalTheme] = useState<ThemeMode>(() =>
    loadInitialTheme(initialTheme)
  );
  const theme = controlledTheme ?? internalTheme;

  const [promptText, setPromptText] = useState<string>('');
  const [internalMode, setInternalMode] = useState<ComposerMode>('Build');
  const mode = controlledMode ?? internalMode;
  const setMode = useCallback(
    (next: ComposerMode) => {
      if (onModeChange) onModeChange(next);
      if (controlledMode === undefined) setInternalMode(next);
    },
    [onModeChange, controlledMode]
  );

  const [modeMenuOpen, setModeMenuOpen] = useState<boolean>(false);

  const [internalAutoMode, setInternalAutoMode] = useState<boolean>(false);
  const autoMode = controlledAutoMode ?? internalAutoMode;
  const setAutoMode = useCallback(
    (next: boolean) => {
      if (onAutoModeChange) onAutoModeChange(next);
      if (controlledAutoMode === undefined) setInternalAutoMode(next);
    },
    [onAutoModeChange, controlledAutoMode]
  );

  const [modelMenuOpen, setModelMenuOpen] = useState<boolean>(false);
  const [searchRevealed, setSearchRevealed] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [modelFilterTab, setModelFilterTab] = useState<ModelFilterTab>('fav');
  const [rawModels, setRawModels] = useState<ModelOption[]>(loadInitialModels);
  const [isRefreshingModels, setIsRefreshingModels] = useState<boolean>(false);
  const [modelCatalogSource, setModelCatalogSource] = useState<'live' | 'cache' | 'empty'>(() =>
    getCachedKenariModels().length > 0 ? 'cache' : 'empty'
  );
  const [hasKeyState, setHasKeyState] = useState<boolean>(() =>
    isKenariConnected ?? hasKenariApiKey()
  );

  const [internalModelId, setInternalModelId] = useState<string>('qwen3.8-max');
  const activeModelId = controlledModelId ?? internalModelId;
  const setActiveModelId = useCallback(
    (nextId: string) => {
      if (onModelChange) onModelChange(nextId);
      if (controlledModelId === undefined) setInternalModelId(nextId);
    },
    [onModelChange, controlledModelId]
  );

  const models = useMemo(
    () =>
      controlledModelEfforts
        ? rawModels.map((m) => ({
            ...m,
            effort: controlledModelEfforts[m.id] ?? m.effort,
          }))
        : rawModels,
    [rawModels, controlledModelEfforts]
  );

  const [hoveredModelId, setHoveredModelId] = useState<string | null>(null);
  const [modelMenuPointerReady, setModelMenuPointerReady] = useState<boolean>(false);

  const [attachedFiles, setAttachedFiles] = useState<string[]>([]);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [recordingSeconds, setRecordingSeconds] = useState<number>(0);

  const [bannerDismissed, setBannerDismissed] = useState<boolean>(false);
  const [proModalOpen, setProModalOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [contextMenuOpen, setContextMenuOpen] = useState<boolean>(false);

  // Walkthrough tour state
  const [isPlayingTour, setIsPlayingTour] = useState<boolean>(false);
  const [tourExpandAddFiles, setTourExpandAddFiles] = useState<boolean>(false);
  const [tourExpandRecord, setTourExpandRecord] = useState<boolean>(false);
  const [tourHoverAutoPill, setTourHoverAutoPill] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const promptInputRef = useRef<HTMLTextAreaElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const isHoveringModelRowRef = useRef<boolean>(false);
  const isHoveringEffortMenuRef = useRef<boolean>(false);
  const isDraggingEffortRef = useRef<boolean>(false);
  const hideEffortTimerRef = useRef<number | null>(null);
  const auxTimersRef = useRef<number[]>([]);
  const tourTimersRef = useRef<number[]>([]);

  // Speech recognition refs
  const recognitionRef = useRef<ISpeechRecognitionInstance | null>(null);
  const isRecordingRef = useRef<boolean>(false);
  const hasReceivedSpeechRef = useRef<boolean>(false);
  const basePromptRef = useRef<string>('');
  const simIntervalRef = useRef<number | null>(null);

  const applyKenariResult = useCallback(
    (result: Awaited<ReturnType<typeof fetchKenariModels>>) => {
      const hasKeyNow = hasKenariApiKey();
      setModelCatalogSource(result.source);
      setHasKeyState(hasKeyNow);
      if (result.models.length === 0 && !hasKeyNow) {
        setAutoMode(false);
      }
      setRawModels((prev) => {
        if (result.models.length === 0) {
          return [];
        }
        const currentFavIds = prev.filter((m) => m.isFav).map((m) => m.id);
        const favIds = currentFavIds.length > 0 ? currentFavIds : loadFavoriteIds();
        const effortMap = new Map(prev.map((m) => [m.id, m.effort]));
        return result.models.map((item) => ({
          ...item,
          effort: effortMap.get(item.id) || item.defaultEffort,
          isFav: isModelFavorite(item.id, favIds),
        }));
      });
    },
    [setAutoMode]
  );

  const syncKenariCatalog = useCallback(async () => {
    setHasKeyState(hasKenariApiKey());
    setIsRefreshingModels(true);
    try {
      const result = await fetchKenariModels();
      applyKenariResult(result);
    } finally {
      setIsRefreshingModels(false);
    }
  }, [applyKenariResult]);

  // Load live Kenari model catalog on mount and re-sync when Kenari API key is saved/cleared
  useEffect(() => {
    let cancelled = false;
    fetchKenariModels().then((result) => {
      if (!cancelled) {
        applyKenariResult(result);
      }
    });

    const handleKenariUpdate = () => {
      if (cancelled) return;
      setHasKeyState(hasKenariApiKey());
      fetchKenariModels().then((result) => {
        if (!cancelled) {
          applyKenariResult(result);
        }
      });
    };

    window.addEventListener(KENARI_UPDATED_EVENT, handleKenariUpdate);
    return () => {
      cancelled = true;
      window.removeEventListener(KENARI_UPDATED_EVENT, handleKenariUpdate);
    };
  }, [applyKenariResult, isKenariConnected]);

  // Auto-clear transient composer toast notifications
  useEffect(() => {
    if (!toastMessage) return;
    const tId = window.setTimeout(() => setToastMessage(null), 4500);
    return () => window.clearTimeout(tId);
  }, [toastMessage]);

  const setTheme = useCallback((nextTheme: ThemeMode) => {
    setInternalTheme(nextTheme);
    try {
      localStorage.setItem('ai_composer_theme', nextTheme);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const stopRecording = useCallback(() => {
    isRecordingRef.current = false;
    setIsRecording(false);
    if (simIntervalRef.current !== null) {
      window.clearInterval(simIntervalRef.current);
      simIntervalRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors
      }
      recognitionRef.current = null;
    }
  }, []);

  // Recording duration counter
  useEffect(() => {
    if (!isRecording) return;
    const intervalId = window.setInterval(() => {
      setRecordingSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, [isRecording]);

  // Global click-outside & Escape handler
  useEffect(() => {
    const handleGlobalClick = () => {
      setModeMenuOpen(false);
      setModelMenuOpen(false);
      setHoveredModelId(null);
      setContextMenuOpen(false);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModeMenuOpen(false);
        setModelMenuOpen(false);
        setHoveredModelId(null);
        setContextMenuOpen(false);
        setProModalOpen(false);
      }
    };
    window.addEventListener('click', handleGlobalClick);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('click', handleGlobalClick);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Cleanup all timers and recording streams on unmount
  useEffect(() => {
    const aux = auxTimersRef.current;
    const tour = tourTimersRef.current;
    return () => {
      if (hideEffortTimerRef.current !== null) {
        window.clearTimeout(hideEffortTimerRef.current);
      }
      aux.forEach((id) => window.clearTimeout(id));
      tour.forEach((id) => window.clearTimeout(id));
      stopRecording();
    };
  }, [stopRecording]);

  // Auto-resize prompt textarea cleanly
  useEffect(() => {
    const el = promptInputRef.current;
    if (!el) return;
    el.style.height = 'auto';
    const nextHeight = Math.max(36, Math.min(el.scrollHeight, 180));
    el.style.height = `${nextHeight}px`;
  }, [promptText]);

  const clearHideEffortTimeout = useCallback(() => {
    if (hideEffortTimerRef.current !== null) {
      window.clearTimeout(hideEffortTimerRef.current);
      hideEffortTimerRef.current = null;
    }
  }, []);

  const scheduleHideEffortSubmenu = useCallback(() => {
    clearHideEffortTimeout();
    hideEffortTimerRef.current = window.setTimeout(() => {
      if (
        !isHoveringEffortMenuRef.current &&
        !isHoveringModelRowRef.current &&
        !isDraggingEffortRef.current
      ) {
        setHoveredModelId(null);
      }
    }, 90);
  }, [clearHideEffortTimeout]);

  useEffect(() => {
    const releaseDrag = () => {
      if (isDraggingEffortRef.current) {
        isDraggingEffortRef.current = false;
      }
    };
    window.addEventListener('pointerup', releaseDrag);
    window.addEventListener('pointercancel', releaseDrag);
    return () => {
      window.removeEventListener('pointerup', releaseDrag);
      window.removeEventListener('pointercancel', releaseDrag);
    };
  }, []);

  const orderedModes = useMemo(() => {
    const inactive = ALL_MODES.filter((m) => m !== mode);
    return [...inactive, mode];
  }, [mode]);

  const activeModel = useMemo<ModelOption | null>(() => {
    if (models.length === 0) return null;
    const exact = models.find((m) => m.id === activeModelId);
    if (exact) return exact;
    const targetNorm = normalizeModelKey(activeModelId);
    const normMatch = models.find((m) => normalizeModelKey(m.id) === targetNorm);
    if (normMatch) return normMatch;
    return (
      models.find((m) => m.isFav && m.provider === 'qwen') ||
      models.find((m) => m.provider === 'qwen') ||
      models.find((m) => m.isFav) ||
      models[0] ||
      null
    );
  }, [models, activeModelId]);

  const favCount = useMemo(() => models.filter((m) => m.isFav).length, [models]);

  const visibleModels = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return models.filter((m) => {
      const matchesTab = modelFilterTab === 'fav' ? m.isFav : true;
      const matchesSearch =
        m.name.toLowerCase().includes(q) ||
        m.id.toLowerCase().includes(q) ||
        m.providerLabel.toLowerCase().includes(q) ||
        m.effort.toLowerCase().includes(q);
      return matchesTab && matchesSearch;
    });
  }, [models, modelFilterTab, searchQuery]);

  const hoveredModel = useMemo(
    () => (hoveredModelId ? models.find((m) => m.id === hoveredModelId) || null : null),
    [models, hoveredModelId]
  );

  const effortBottomOffsetPx = useMemo(() => {
    if (!hoveredModelId) return 0;
    const idx = visibleModels.findIndex((m) => m.id === hoveredModelId);
    if (idx < 0) return 0;
    const rowsFromBottom = Math.min(6, visibleModels.length) - 1 - Math.min(idx, 5);
    return rowsFromBottom <= 1 ? 0 : Math.min(110, (rowsFromBottom - 1) * 26);
  }, [visibleModels, hoveredModelId]);

  const isEffortMenuVisible = modelMenuOpen && hoveredModel !== null;

  const handleToggleFavStar = (e: React.MouseEvent, targetId: string) => {
    e.stopPropagation();
    setRawModels((prev) => {
      const updated = prev.map((m) => {
        if (m.id !== targetId) return m;
        return { ...m, isFav: !m.isFav };
      });
      const targetAfter = updated.find((m) => m.id === targetId);
      if (targetAfter?.isFav) {
        setActiveModelId(targetId);
        setAutoMode(false);
      }
      try {
        const favIds = updated.filter((m) => m.isFav).map((m) => m.id);
        localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify(favIds));
      } catch {
        // Ignore storage errors
      }
      return updated;
    });
  };

  const handleSelectModel = (e: React.MouseEvent, modelId: string) => {
    e.stopPropagation();
    setActiveModelId(modelId);
    setAutoMode(false);
    setModelMenuOpen(false);
    setHoveredModelId(null);
  };

  const commitModelEffort = useCallback(
    (targetModelId: string, effort: EffortLevel) => {
      if (onEffortChange) {
        onEffortChange(targetModelId, effort);
      }
      setRawModels((prev) =>
        prev.map((m) => (m.id === targetModelId ? { ...m, effort } : m))
      );
      setActiveModelId(targetModelId);
      setAutoMode(false);
    },
    [onEffortChange, setActiveModelId, setAutoMode]
  );

  const handleOpenModelMenu = (e: React.MouseEvent) => {
    e.stopPropagation();
    setModeMenuOpen(false);
    setContextMenuOpen(false);

    const nextOpen = !modelMenuOpen;
    setModelMenuOpen(nextOpen);
    if (nextOpen) {
      setModelFilterTab(favCount > 0 ? 'fav' : 'all');
      setHoveredModelId(null);
      setModelMenuPointerReady(false);
      setSearchRevealed(false);
      setSearchQuery('');
      const tid = window.setTimeout(() => {
        setSearchRevealed(true);
      }, 140);
      auxTimersRef.current.push(tid);
    }
  };

  const handleToggleAutoInMenu = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!hasKeyState && models.length === 0) {
      setModelMenuOpen(false);
      if (onOpenKenariModal) {
        onOpenKenariModal();
      } else {
        setToastMessage('Pasang Kenari API Key terlebih dahulu untuk menggunakan mode Auto.');
      }
      return;
    }
    const nextAuto = !autoMode;
    setAutoMode(nextAuto);
    if (nextAuto) {
      const tid = window.setTimeout(() => {
        setModelMenuOpen(false);
        setHoveredModelId(null);
      }, 180);
      auxTimersRef.current.push(tid);
    }
  };

  const handlePromptChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setPromptText(val);
    setContextMenuOpen(/(?:^|\s)@$/.test(val));
  };

  const handleInsertContextTag = (e: React.MouseEvent, tag: string) => {
    e.stopPropagation();
    setPromptText((prev) => prev.replace(/@$/, `${tag} `));
    setContextMenuOpen(false);
    promptInputRef.current?.focus();
  };

  const runSimulatedSpeech = useCallback(() => {
    if (simIntervalRef.current !== null) {
      window.clearInterval(simIntervalRef.current);
      simIntervalRef.current = null;
    }

    setRecordingSeconds(0);
    setIsRecording(true);
    isRecordingRef.current = true;

    const sampleSentences = [
      'Buatkan grafik batang, tabel perbandingan, dan contoh coding React TypeScript.',
      'Jelaskan arsitektur komponen modern dan diagram alur datanya.',
      'Refactor @codebase autentikasi dan tampilkan ringkasan performa.',
    ];
    const sentence = sampleSentences[Math.floor(Math.random() * sampleSentences.length)];
    const words = sentence.split(' ');
    let idx = 0;
    const baseText = promptText ? `${promptText.trim()} ` : '';

    simIntervalRef.current = window.setInterval(() => {
      if (!isRecordingRef.current || idx >= words.length) {
        stopRecording();
        return;
      }
      idx++;
      setPromptText(baseText + words.slice(0, idx).join(' '));
    }, 220);
  }, [promptText, stopRecording]);

  const handleRecordClick = () => {
    if (isRecording) {
      stopRecording();
      return;
    }

    hasReceivedSpeechRef.current = false;
    setRecordingSeconds(0);

    const winWithSpeech =
      typeof window !== 'undefined'
        ? (window as unknown as {
            SpeechRecognition?: SpeechRecognitionConstructor;
            webkitSpeechRecognition?: SpeechRecognitionConstructor;
          })
        : {};

    const SpeechRecognitionClass =
      winWithSpeech.SpeechRecognition || winWithSpeech.webkitSpeechRecognition;

    if (!SpeechRecognitionClass) {
      runSimulatedSpeech();
      return;
    }

    setIsRecording(true);
    isRecordingRef.current = true;
    basePromptRef.current = promptText ? `${promptText.trim()} ` : '';

    try {
      const recognition = new SpeechRecognitionClass();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang =
        typeof navigator !== 'undefined' && navigator.language ? navigator.language : 'id-ID';

      recognition.onstart = () => {
        setIsRecording(true);
        isRecordingRef.current = true;
      };

      recognition.onresult = (event: ISpeechRecognitionEvent) => {
        hasReceivedSpeechRef.current = true;
        let transcript = '';
        for (let i = 0; i < event.results.length; i++) {
          const item = event.results[i];
          if (item && item[0]) {
            transcript += item[0].transcript;
          }
        }
        if (transcript) {
          setPromptText(basePromptRef.current + transcript);
        }
      };

      recognition.onerror = (event: { error: string }) => {
        if (event.error === 'no-speech') return;
        if (!hasReceivedSpeechRef.current) {
          recognitionRef.current = null;
          try {
            recognition.stop();
          } catch {
            // Ignore
          }
          runSimulatedSpeech();
        } else {
          stopRecording();
        }
      };

      recognition.onend = () => {
        if (recognitionRef.current === recognition && isRecordingRef.current) {
          stopRecording();
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      runSimulatedSpeech();
    }
  };

  const handleSubmitPrompt = async () => {
    if (isProcessing) {
      stopRecording();
      onCancel?.();
      return;
    }

    if (isRecording) stopRecording();

    const trimmed = promptText.trim();
    if (!trimmed && attachedFiles.length === 0) {
      setToastMessage('Masukkan prompt atau lampirkan file terlebih dahulu.');
      return;
    }

    const chosenModel = activeModel;
    const routingLabel = autoMode
      ? 'Auto Router'
      : chosenModel
      ? `${chosenModel.name} (${chosenModel.effort})`
      : 'Belum ada model';
    const submission: AIComposerSubmission = {
      prompt: trimmed,
      mode,
      modelId: autoMode ? 'auto' : chosenModel?.id || '',
      modelName: autoMode ? 'Auto' : chosenModel?.name || 'Belum ada model',
      modelProvider: autoMode ? 'kenari' : chosenModel?.provider || 'kenari',
      effort: chosenModel?.effort || 'High',
      autoMode,
      attachedFiles: [...attachedFiles],
      files: [...selectedFiles],
    };

    const prevPrompt = promptText;
    const prevAttached = [...attachedFiles];
    const prevFiles = [...selectedFiles];

    setPromptText('');
    setAttachedFiles([]);
    setSelectedFiles([]);
    setContextMenuOpen(false);
    setModeMenuOpen(false);
    setModelMenuOpen(false);
    setHoveredModelId(null);

    try {
      await onSubmit?.(submission);
      if (!embedded && !onSubmit) {
        setToastMessage(
          `[${mode} · ${routingLabel}] UI demo only — connect onSubmit to execute this prompt.`
        );
      }
    } catch {
      setPromptText(prevPrompt);
      setAttachedFiles(prevAttached);
      setSelectedFiles(prevFiles);
      setToastMessage('Gagal memproses permintaan. Silakan coba lagi.');
      return;
    }
  };

  const clearWalkthroughTimers = useCallback(() => {
    tourTimersRef.current.forEach((id) => window.clearTimeout(id));
    tourTimersRef.current = [];
    setIsPlayingTour(false);
    setTourExpandAddFiles(false);
    setTourExpandRecord(false);
    setTourHoverAutoPill(false);
  }, []);

  const runVideoWalkthrough = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isPlayingTour) {
      clearWalkthroughTimers();
      return;
    }

    clearWalkthroughTimers();
    setIsPlayingTour(true);

    setMode('Build');
    setModeMenuOpen(false);
    setAutoMode(false);
    setModelMenuOpen(false);
    setActiveModelId(models[0]?.id || 'qwen3.8-max');
    setHoveredModelId(null);
    setSearchQuery('');
    setSearchRevealed(false);

    const schedule = (fn: () => void, delayMs: number) => {
      const timerId = window.setTimeout(fn, delayMs);
      tourTimersRef.current.push(timerId);
    };

    schedule(() => setTourExpandAddFiles(true), 600);
    schedule(() => setTourExpandAddFiles(false), 1900);
    schedule(() => setModeMenuOpen(true), 2400);
    schedule(() => {
      setMode('Plan');
      setModeMenuOpen(false);
    }, 3500);
    schedule(() => setModeMenuOpen(true), 4400);
    schedule(() => {
      setMode('Build');
      setModeMenuOpen(false);
    }, 5400);
    schedule(() => {
      setModelMenuOpen(true);
      setModelFilterTab('all');
      setHoveredModelId('qwen3.8-max');
      setSearchRevealed(false);
    }, 6100);
    schedule(() => setSearchRevealed(true), 6350);
    schedule(() => setHoveredModelId('claude-sonnet-5-5'), 7100);
    schedule(() => setHoveredModelId('deepseek-v4-pro'), 7800);
    schedule(() => {
      setHoveredModelId(null);
      searchInputRef.current?.focus();
    }, 8350);
    schedule(() => setSearchQuery('qwen'), 9100);
    schedule(() => {
      setSearchQuery('');
      setHoveredModelId('qwen3.8-max');
    }, 10300);
    schedule(() => setAutoMode(true), 11400);
    schedule(() => {
      setModelMenuOpen(false);
      setHoveredModelId(null);
    }, 11900);
    schedule(() => setTourHoverAutoPill(true), 12800);
    schedule(() => {
      setTourHoverAutoPill(false);
      setAutoMode(false);
    }, 14100);
    schedule(() => setTourExpandRecord(true), 15000);
    schedule(() => {
      setTourExpandRecord(false);
      setIsPlayingTour(false);
    }, 16500);
  };

  const formattedRecordingTime = useMemo(() => {
    const mins = Math.floor(recordingSeconds / 60);
    const secs = String(recordingSeconds % 60).padStart(2, '0');
    return `${mins}:${secs}`;
  }, [recordingSeconds]);

  const isTyping =
    promptText.length > 0 || attachedFiles.length > 0 || isRecording || isProcessing;
  const showRobotOnInput = showRobot && (alwaysShowRobot || !showWelcome || isTyping);
  const currentEmotion = isProcessing ? 'thinking' : 'reading';
  const isSubmitReady = promptText.trim().length > 0 || attachedFiles.length > 0;
  const hasActivePopover = modeMenuOpen || modelMenuOpen || contextMenuOpen;

  return (
    <div
      data-theme={theme}
      aria-label="AI prompt composer"
      className={`aic-root select-none ${
        embedded
          ? 'w-full flex flex-col items-center bg-transparent'
          : 'min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-8 overflow-x-hidden'
      }`}
      style={
        embedded
          ? {
              color: 'var(--text-primary)',
              fontFamily:
                "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
              fontFeatureSettings: "'cv02', 'cv03', 'cv04', 'cv11'",
            }
          : {
              backgroundColor: 'var(--bg-canvas)',
              color: 'var(--text-primary)',
              fontFamily:
                "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
              fontFeatureSettings: "'cv02', 'cv03', 'cv04', 'cv11'",
              transition: 'background-color 0.28s ease, color 0.22s ease',
            }
      }
    >
      <style>{`
        .aic-root[data-theme="dark"] {
          --bg-canvas: #3e3c44;
          --card-bg: #18181c;
          --card-border: rgba(255, 255, 255, 0.08);
          --card-focus-border: rgba(255, 255, 255, 0.16);
          --card-shadow: 0 20px 45px -15px rgba(0, 0, 0, 0.45), 0 1px 0 0 rgba(255, 255, 255, 0.05) inset;

          --pill-bg: #26262c;
          --pill-hover-bg: #2d2d34;
          --pill-border: rgba(255, 255, 255, 0.095);
          --pill-hover-border: rgba(255, 255, 255, 0.15);
          --pill-inset: 0 1px 0 0 rgba(255, 255, 255, 0.05) inset;

          --ghost-hover-bg: rgba(255, 255, 255, 0.045);
          --ghost-hover-border: rgba(255, 255, 255, 0.075);

          --popover-bg-start: #2b2b33;
          --popover-bg-end: #1f1f25;
          --popover-border: rgba(255, 255, 255, 0.12);
          --popover-shadow: 0 22px 48px -10px rgba(0, 0, 0, 0.65), 0 1px 0 0 rgba(255, 255, 255, 0.08) inset;
          --menu-item-hover: rgba(255, 255, 255, 0.065);
          --model-row-hover: rgba(14, 14, 18, 0.68);

          --filter-track-bg: rgba(12, 12, 16, 0.48);
          --filter-track-border: rgba(255, 255, 255, 0.06);
          --filter-active-bg: #2c2c35;
          --filter-active-border: rgba(255, 255, 255, 0.11);
          --filter-active-shadow: 0 2px 6px rgba(0, 0, 0, 0.28);

          --text-primary: #f4f4f6;
          --text-secondary: #8e8d95;
          --text-muted: #6e6d76;
          --placeholder-color: #8c8b93;
          --icon-primary: #e4e4e8;
          --chevron-color: #9e9da6;
          --effort-header: #d4d4d8;

          --submit-bg: #222227;
          --submit-border: rgba(255, 255, 255, 0.08);
          --submit-color: #7c7b84;
          --submit-ready-bg: #ffffff;
          --submit-ready-border: #ffffff;
          --submit-ready-color: #09090b;

          --switch-off-bg: #484852;
          --accent-blue: #1d74f5;
          --accent-coral: #e87b58;

          --pro-banner-bg:
            radial-gradient(ellipse 52% 130% at 81% 50%, rgba(58, 126, 86, 0.56) 0%, rgba(34, 78, 52, 0.32) 48%, rgba(24, 24, 28, 0.96) 85%),
            #18181c;
          --pro-banner-border: rgba(255, 255, 255, 0.065);
          --pro-banner-shadow: 0 14px 32px -12px rgba(0, 0, 0, 0.4), -1px 0 0 0 rgba(120, 200, 150, 0.22) inset;
          --pro-link-color: #8da8ff;
          --pro-link-underline: rgba(141, 168, 255, 0.45);
          --upgrade-btn-bg: rgba(96, 148, 114, 0.48);
          --upgrade-btn-border: rgba(168, 222, 186, 0.36);
          --upgrade-btn-text: #f4f4f6;
          --dismiss-color: #a5b8ac;

          --toast-bg: rgba(30, 30, 36, 0.95);
          --toast-border: rgba(255, 255, 255, 0.1);
          --chip-bg: #24242b;
          --chip-border: rgba(255, 255, 255, 0.1);
          --floating-bar-bg: rgba(24, 24, 28, 0.82);
          --floating-bar-border: rgba(255, 255, 255, 0.1);
          --modal-bg: #1b1b21;
          --modal-border: rgba(255, 255, 255, 0.15);
        }

        .aic-root[data-theme="light"] {
          --bg-canvas: #ececef;
          --card-bg: #ffffff;
          --card-border: rgba(24, 24, 28, 0.11);
          --card-focus-border: rgba(24, 24, 28, 0.22);
          --card-shadow: 0 20px 44px -16px rgba(15, 23, 42, 0.09), 0 2px 8px -2px rgba(15, 23, 42, 0.04), 0 1px 0 0 rgba(255, 255, 255, 0.9) inset;

          --pill-bg: #f3f3f6;
          --pill-hover-bg: #eaeaf0;
          --pill-border: rgba(24, 24, 28, 0.09);
          --pill-hover-border: rgba(24, 24, 28, 0.16);
          --pill-inset: 0 1px 0 0 rgba(255, 255, 255, 0.8) inset;

          --ghost-hover-bg: rgba(24, 24, 28, 0.045);
          --ghost-hover-border: rgba(24, 24, 28, 0.08);

          --popover-bg-start: #ffffff;
          --popover-bg-end: #f7f7fa;
          --popover-border: rgba(24, 24, 28, 0.11);
          --popover-shadow: 0 22px 48px -12px rgba(15, 23, 42, 0.16), 0 4px 14px -4px rgba(15, 23, 42, 0.07), 0 1px 0 0 rgba(255, 255, 255, 0.9) inset;
          --menu-item-hover: rgba(24, 24, 28, 0.055);
          --model-row-hover: rgba(24, 24, 28, 0.065);

          --filter-track-bg: rgba(24, 24, 28, 0.055);
          --filter-track-border: rgba(24, 24, 28, 0.06);
          --filter-active-bg: #ffffff;
          --filter-active-border: rgba(24, 24, 28, 0.09);
          --filter-active-shadow: 0 1px 4px rgba(15, 23, 42, 0.08);

          --text-primary: #18181c;
          --text-secondary: #6c6b74;
          --text-muted: #94939d;
          --placeholder-color: #82818a;
          --icon-primary: #27272c;
          --chevron-color: #6c6b74;
          --effort-header: #52525b;

          --submit-bg: #f3f3f6;
          --submit-border: rgba(24, 24, 28, 0.085);
          --submit-color: #8e8d96;
          --submit-ready-bg: #18181c;
          --submit-ready-border: #18181c;
          --submit-ready-color: #ffffff;

          --switch-off-bg: #d0d0d8;
          --accent-blue: #1d74f5;
          --accent-coral: #e87b58;

          --pro-banner-bg:
            radial-gradient(ellipse 52% 130% at 81% 50%, rgba(52, 168, 108, 0.24) 0%, rgba(110, 205, 150, 0.12) 48%, rgba(255, 255, 255, 0.98) 85%),
            #ffffff;
          --pro-banner-border: rgba(24, 24, 28, 0.085);
          --pro-banner-shadow: 0 14px 32px -12px rgba(15, 23, 42, 0.08), -1px 0 0 0 rgba(45, 160, 100, 0.18) inset;
          --pro-link-color: #3b63e6;
          --pro-link-underline: rgba(59, 99, 230, 0.4);
          --upgrade-btn-bg: rgba(36, 138, 84, 0.15);
          --upgrade-btn-border: rgba(36, 138, 84, 0.35);
          --upgrade-btn-text: #145332;
          --dismiss-color: #5b7667;

          --toast-bg: rgba(255, 255, 255, 0.95);
          --toast-border: rgba(24, 24, 28, 0.1);
          --chip-bg: #ffffff;
          --chip-border: rgba(24, 24, 28, 0.12);
          --floating-bar-bg: rgba(255, 255, 255, 0.88);
          --floating-bar-border: rgba(24, 24, 28, 0.1);
          --modal-bg: #ffffff;
          --modal-border: rgba(24, 24, 28, 0.12);
        }

        .aic-composer-card {
          position: relative;
          width: 100%;
          max-width: 596px;
          background: var(--card-bg);
          border-radius: 24px;
          border: 1px solid var(--card-border);
          box-shadow: var(--card-shadow);
          padding: 18px 18px 15px 18px;
          transition: background-color 0.25s ease, border-color 0.2s ease, box-shadow 0.25s ease;
        }

        .aic-composer-card.full-width {
          max-width: 100%;
        }

        .aic-composer-card:focus-within {
          border-color: var(--card-focus-border);
        }

        .aic-prompt-input {
          width: 100%;
          background: transparent;
          border: none;
          outline: none;
          resize: none;
          color: var(--text-primary);
          font-family: inherit;
          font-size: 15.5px;
          line-height: 1.5;
          font-weight: 400;
          letter-spacing: -0.011em;
          min-height: 36px;
          max-height: 180px;
          padding: 0 2px;
          margin-bottom: 14px;
          user-select: text;
          transition: color 0.2s ease;
        }

        .aic-prompt-input::placeholder {
          color: var(--placeholder-color);
          opacity: 1;
        }

        .aic-pill-control {
          height: 38px;
          border-radius: 9999px;
          background: var(--pill-bg);
          border: 1px solid var(--pill-border);
          box-shadow: var(--pill-inset);
          color: var(--text-primary);
          font-family: inherit;
          display: inline-flex;
          align-items: center;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          transition:
            width 0.28s cubic-bezier(0.22, 1, 0.36, 1),
            background-color 0.18s ease,
            border-color 0.18s ease,
            color 0.18s ease,
            transform 0.12s ease;
        }

        .aic-pill-control:hover {
          background: var(--pill-hover-bg);
          border-color: var(--pill-hover-border);
        }

        .aic-pill-control:active {
          transform: scale(0.98);
        }

        .aic-add-files-btn {
          width: 38px;
          padding: 0 10px;
          justify-content: flex-start;
        }

        .aic-add-files-btn:hover,
        .aic-add-files-btn.expanded {
          width: 112px;
          padding: 0 13px 0 11px;
        }

        .aic-add-files-label {
          opacity: 0;
          transform: translateX(-6px);
          white-space: nowrap;
          font-size: 14px;
          font-weight: 500;
          letter-spacing: -0.011em;
          margin-left: 7px;
          transition:
            opacity 0.2s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
          pointer-events: none;
        }

        .aic-add-files-btn:hover .aic-add-files-label,
        .aic-add-files-btn.expanded .aic-add-files-label {
          opacity: 1;
          transform: translateX(0);
        }

        .aic-mode-btn {
          padding: 0 12px 0 14px;
          gap: 6px;
          font-size: 14px;
          font-weight: 500;
          letter-spacing: -0.011em;
        }

        .aic-mode-btn.menu-open .mode-btn-text {
          color: var(--text-muted);
        }

        .aic-model-trigger-btn {
          height: 38px;
          border-radius: 9999px;
          padding: 0 10px 0 6px;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          background: transparent;
          border: 1px solid transparent;
          color: var(--text-primary);
          font-family: inherit;
          font-size: 14px;
          font-weight: 500;
          letter-spacing: -0.011em;
          cursor: pointer;
          transition:
            background-color 0.2s ease,
            border-color 0.2s ease,
            color 0.2s ease,
            padding 0.24s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .aic-model-trigger-btn:hover {
          background: var(--ghost-hover-bg);
          border-color: var(--ghost-hover-border);
        }

        .aic-auto-trigger-btn {
          height: 38px;
          border-radius: 9999px;
          padding: 0 12px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: transparent;
          border: 1px solid transparent;
          color: var(--text-primary);
          font-family: inherit;
          font-size: 14px;
          font-weight: 500;
          letter-spacing: -0.011em;
          cursor: pointer;
          transition: all 0.24s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .aic-auto-trigger-btn:hover,
        .aic-auto-trigger-btn.hovered-state {
          background: var(--pill-bg);
          border-color: var(--pill-border);
          box-shadow: var(--pill-inset);
          padding: 0 11px 0 14px;
          gap: 12px;
        }

        .aic-auto-trigger-btn .aic-auto-chevron {
          display: inline-flex;
        }

        .aic-auto-trigger-btn .aic-auto-inline-switch {
          display: none;
          align-items: center;
        }

        .aic-auto-trigger-btn:hover .aic-auto-chevron,
        .aic-auto-trigger-btn.hovered-state .aic-auto-chevron {
          display: none;
        }

        .aic-auto-trigger-btn:hover .aic-auto-inline-switch,
        .aic-auto-trigger-btn.hovered-state .aic-auto-inline-switch {
          display: inline-flex;
        }

        .aic-record-btn {
          width: 38px;
          padding: 0 10px;
          justify-content: flex-start;
        }

        .aic-record-btn:hover,
        .aic-record-btn.expanded,
        .aic-record-btn.recording {
          width: 98px;
          padding: 0 13px 0 11px;
        }

        .aic-record-btn.recording {
          background: rgba(239, 68, 68, 0.16);
          border-color: rgba(239, 68, 68, 0.45);
          color: #ef4444;
        }

        .aic-record-label {
          opacity: 0;
          transform: translateX(6px);
          white-space: nowrap;
          font-size: 14px;
          font-weight: 500;
          letter-spacing: -0.011em;
          margin-left: 7px;
          transition:
            opacity 0.2s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
          pointer-events: none;
        }

        .aic-record-btn:hover .aic-record-label,
        .aic-record-btn.expanded .aic-record-label,
        .aic-record-btn.recording .aic-record-label {
          opacity: 1;
          transform: translateX(0);
        }

        .aic-submit-btn {
          width: 38px;
          height: 38px;
          border-radius: 9999px;
          background: var(--submit-bg);
          border: 1px solid var(--submit-border);
          color: var(--submit-color);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.18s ease;
          flex-shrink: 0;
        }

        .aic-submit-btn:hover,
        .aic-submit-btn.ready {
          background: var(--submit-ready-bg);
          border-color: var(--submit-ready-border);
          color: var(--submit-ready-color);
        }

        .aic-submit-btn.processing {
          background: rgba(245, 158, 11, 0.18);
          border-color: rgba(245, 158, 11, 0.42);
          color: #f59e0b;
          box-shadow: 0 0 14px rgba(245, 158, 11, 0.28);
        }

        .aic-submit-btn:active {
          transform: scale(0.95);
        }

        .aic-glass-popover {
          background: linear-gradient(160deg, var(--popover-bg-start) 0%, var(--popover-bg-end) 100%);
          border: 1px solid var(--popover-border);
          box-shadow: var(--popover-shadow);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          transform-origin: bottom left;
          transition:
            opacity 0.18s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.2s cubic-bezier(0.22, 1, 0.36, 1),
            bottom 0.18s cubic-bezier(0.22, 1, 0.36, 1),
            background 0.22s ease,
            border-color 0.22s ease;
        }

        .aic-popover-hidden {
          opacity: 0;
          transform: translateY(6px) scale(0.97);
          pointer-events: none;
        }

        .aic-popover-visible {
          opacity: 1;
          transform: translateY(0) scale(1);
          pointer-events: auto;
        }

        .aic-effort-submenu-bridge::before {
          content: "";
          position: absolute;
          top: -8px;
          bottom: -8px;
          left: -16px;
          width: 16px;
        }

        .aic-mode-menu-item {
          height: 36px;
          padding: 0 14px;
          border-radius: 11px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-family: inherit;
          font-size: 14.5px;
          font-weight: 500;
          letter-spacing: -0.011em;
          color: var(--text-primary);
          cursor: pointer;
          transition: background-color 0.14s ease, color 0.14s ease;
        }

        .aic-mode-menu-item:hover {
          background: var(--menu-item-hover);
        }

        .aic-model-filter-bar {
          display: flex;
          align-items: center;
          padding: 2px;
          margin: 2px 4px 6px 4px;
          border-radius: 9999px;
          background: var(--filter-track-bg);
          border: 1px solid var(--filter-track-border);
        }

        .aic-model-filter-pill {
          flex: 1;
          height: 26px;
          padding: 0 10px;
          border-radius: 9999px;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          font-size: 13px;
          font-weight: 500;
          letter-spacing: -0.012em;
          color: var(--text-secondary);
          background: transparent;
          border: 1px solid transparent;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          cursor: pointer;
          transition:
            color 0.16s ease,
            background-color 0.18s cubic-bezier(0.22, 1, 0.36, 1),
            border-color 0.18s ease,
            box-shadow 0.18s ease;
        }

        .aic-model-filter-pill:hover {
          color: var(--text-primary);
        }

        .aic-model-filter-pill.active {
          color: var(--text-primary);
          background: var(--filter-active-bg);
          border-color: var(--filter-active-border);
          box-shadow: var(--filter-active-shadow);
        }

        .aic-fav-star-btn {
          width: 22px;
          height: 22px;
          border-radius: 9999px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: var(--text-muted);
          background: transparent;
          border: none;
          padding: 0;
          cursor: pointer;
          flex-shrink: 0;
          transition: transform 0.16s cubic-bezier(0.22, 1, 0.36, 1), color 0.16s ease;
        }

        .aic-fav-star-btn:hover {
          color: #facc15;
          transform: scale(1.16);
        }

        .aic-fav-star-btn.starred {
          color: #facc15;
        }

        .aic-fav-star-btn:active {
          transform: scale(0.9);
        }

        .aic-model-row {
          height: 38px;
          padding: 0 11px 0 6px;
          border-radius: 9999px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-family: inherit;
          letter-spacing: -0.011em;
          cursor: pointer;
          transition: background-color 0.14s ease;
        }

        .aic-model-row:hover,
        .aic-model-row.active-hover {
          background: var(--model-row-hover);
        }

        .aic-ios-switch {
          width: 40px;
          height: 23px;
          border-radius: 9999px;
          background: var(--switch-off-bg);
          padding: 2.5px;
          display: inline-flex;
          align-items: center;
          cursor: pointer;
          transition: background-color 0.2s ease;
          position: relative;
          flex-shrink: 0;
          border: none;
        }

        .aic-ios-switch.on {
          background: var(--accent-blue);
        }

        .aic-ios-switch-thumb {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: #ffffff;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
          transform: translateX(0);
          transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .aic-ios-switch.on .aic-ios-switch-thumb {
          transform: translateX(17px);
        }

        .aic-pro-banner {
          width: 100%;
          max-width: 596px;
          margin-top: 12px;
          height: 52px;
          border-radius: 18px;
          padding: 0 16px 0 18px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: var(--pro-banner-bg);
          border: 1px solid var(--pro-banner-border);
          box-shadow: var(--pro-banner-shadow);
          position: relative;
          overflow: hidden;
        }

        .aic-pro-link {
          color: var(--pro-link-color);
          text-decoration: underline;
          text-decoration-color: var(--pro-link-underline);
          text-underline-offset: 3px;
          cursor: pointer;
        }

        .aic-upgrade-pill-btn {
          height: 32px;
          padding: 0 14px;
          border-radius: 9999px;
          background: var(--upgrade-btn-bg);
          border: 1px solid var(--upgrade-btn-border);
          color: var(--upgrade-btn-text);
          font-family: inherit;
          font-size: 14px;
          font-weight: 500;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .aic-search-row-wrap {
          overflow: hidden;
          max-height: 0;
          opacity: 0;
          transition:
            max-height 0.24s cubic-bezier(0.22, 1, 0.36, 1),
            opacity 0.2s ease,
            margin-bottom 0.2s ease;
          margin-bottom: 0;
        }

        .aic-search-row-wrap.revealed {
          max-height: 42px;
          opacity: 1;
          margin-bottom: 4px;
        }

        .aic-floating-control-pill {
          background: var(--floating-bar-bg);
          border: 1px solid var(--floating-bar-border);
          color: var(--text-primary);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
        }

        .aic-theme-segment-btn {
          padding: 4px 10px;
          border-radius: 9999px;
          font-family: inherit;
          font-size: 12px;
          font-weight: 500;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          color: var(--text-secondary);
          cursor: pointer;
        }

        .aic-theme-segment-btn.active {
          background: var(--pill-bg);
          color: var(--text-primary);
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
        }

        @keyframes aicPulseDot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.45; transform: scale(0.85); }
        }

        .aic-recording-dot {
          animation: aicPulseDot 1.2s infinite ease-in-out;
        }
      `}</style>

      {/* Hidden file input for "+ Add files" */}
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        multiple
        onChange={(e) => {
          const files = Array.from(e.target.files || []);
          if (files.length > 0) {
            setAttachedFiles((prev) => [...prev, ...files.map((f) => f.name)]);
            setSelectedFiles((prev) => [...prev, ...files]);
          }
          e.target.value = '';
        }}
      />

      {/* Main Composer Workspace */}
      <div
        className={`w-full flex flex-col items-center relative ${
          fullWidth ? 'max-w-none' : 'max-w-[596px]'
        }`}
      >
        {/* Welcome Hero with Flying CRT Robot Mascot */}
        {showRobot && showWelcome && !isTyping && (
          <motion.div
            key="aic-welcome-hero"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3.5 sm:mb-4 flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-3.5 sm:gap-4.5 text-center sm:text-left select-none w-full"
          >
            <motion.div
              layoutId="robot-mascot-container"
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              className="shrink-0"
            >
              <RobotBeta
                emotion="reading"
                textLength={0}
                isListening={isRecording}
                thoughtCount={thoughtCount}
              />
            </motion.div>

            <div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                {title}
              </h2>
              {subtitle && (
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-medium mt-0.5">
                  {subtitle}
                </p>
              )}
            </div>
          </motion.div>
        )}

        {/* Submitted Prompt / Activity Toast */}
        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="w-full mb-3 px-4 py-3 rounded-[18px] shadow-xl flex items-center justify-between text-sm transition-all"
            style={{
              background: 'var(--toast-bg)',
              border: '1px solid var(--toast-border)',
              color: 'var(--text-primary)',
            }}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />
              <span className="truncate">{toastMessage}</span>
            </div>
            <button
              type="button"
              onClick={() => setToastMessage(null)}
              className="ml-3 text-xs px-2.5 py-1 rounded-full transition cursor-pointer"
              style={{
                background: 'var(--pill-bg)',
                color: 'var(--text-secondary)',
              }}
            >
              Clear
            </button>
          </div>
        )}

        {/* Attached Context File Chips */}
        {attachedFiles.length > 0 && (
          <div className="w-full mb-2.5 flex flex-wrap gap-2">
            {attachedFiles.map((fileName, idx) => (
              <div
                key={`${fileName}-${idx}`}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs shadow-sm"
                style={{
                  background: 'var(--chip-bg)',
                  border: '1px solid var(--chip-border)',
                  color: 'var(--text-primary)',
                }}
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 16 16"
                  fill="none"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <path
                    d="M9.5 2H4.5C3.67 2 3 2.67 3 3.5V12.5C3 13.33 3.67 14 4.5 14H11.5C12.33 14 13 13.33 13 12.5V5.5L9.5 2Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                </svg>
                <span className="max-w-[160px] truncate">{fileName}</span>
                <button
                  type="button"
                  onClick={() => {
                    setAttachedFiles((prev) => prev.filter((_, i) => i !== idx));
                    setSelectedFiles((prev) => prev.filter((_, i) => i !== idx));
                  }}
                  aria-label={`Hapus ${fileName}`}
                  className="opacity-70 hover:opacity-100 ml-0.5 cursor-pointer"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Flying Robot Container Space + Primary Composer Card */}
        <motion.div
          className="relative w-full"
          animate={{ paddingTop: showRobotOnInput ? 72 : 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 26 }}
        >
          {showRobotOnInput && (
            <motion.div
              layoutId="robot-mascot-container"
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              className="absolute top-1 right-4 sm:right-6 z-10 pointer-events-auto"
            >
              <RobotBeta
                emotion={currentEmotion}
                textLength={promptText.length}
                isListening={isRecording}
                forceJump={isProcessing}
                thoughtCount={thoughtCount}
              />
            </motion.div>
          )}

          <section
            className={`aic-composer-card ${fullWidth ? 'full-width' : ''} ${
              hasActivePopover ? 'z-40' : 'z-20'
            }`}
          >
            {/* @ Context Mention Popover */}
            <div
              onClick={(e) => e.stopPropagation()}
              className={`aic-glass-popover ${
                contextMenuOpen ? 'aic-popover-visible' : 'aic-popover-hidden'
              } absolute left-4 bottom-[74px] w-56 rounded-[16px] p-1.5 z-40`}
            >
              <div
                className="px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider"
                style={{ color: 'var(--text-secondary)' }}
              >
                Add Context
              </div>
              {CONTEXT_OPTIONS.map((item) => (
                <button
                  key={item.tag}
                  type="button"
                  onClick={(e) => handleInsertContextTag(e, item.tag)}
                  className="aic-mode-menu-item w-full text-left px-2.5 py-1.5 rounded-lg text-sm flex items-center justify-between"
                >
                  <span>{item.tag}</span>
                  <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    {item.category}
                  </span>
                </button>
              ))}
            </div>

            {/* Prompt Textarea */}
            <textarea
              ref={promptInputRef}
              rows={1}
              value={promptText}
              onChange={handlePromptChange}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmitPrompt();
                }
              }}
              className="aic-prompt-input"
              placeholder={
                isRecording
                  ? 'Mendengarkan suara Anda...'
                  : isProcessing
                  ? 'Sedang memproses jawaban...'
                  : placeholder
              }
              aria-label="Prompt input"
            />

            {/* Bottom Controls Bar */}
            <div className="flex items-center justify-between gap-1.5 sm:gap-2 relative">
              {/* Left Controls Group */}
              <div className="flex items-center gap-1 sm:gap-2.5 flex-1 min-w-0">
                {/* 1. "+ Add files" Expanding Button */}
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className={`aic-pill-control aic-add-files-btn shrink-0 ${
                    tourExpandAddFiles ? 'expanded' : ''
                  }`}
                  aria-label="Add files"
                  title="Lampirkan file atau gambar"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="flex-shrink-0"
                    style={{ color: 'var(--icon-primary)' }}
                  >
                    <path
                      d="M8 2.5V13.5M2.5 8H13.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="aic-add-files-label">Add files</span>
                </button>

                {/* 2. Mode Selector ("Build v" / "Plan v" / "Ask v") */}
                <div className="relative shrink-0">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setModelMenuOpen(false);
                      setHoveredModelId(null);
                      setContextMenuOpen(false);
                      setModeMenuOpen((prev) => !prev);
                    }}
                    className={`aic-pill-control aic-mode-btn ${
                      modeMenuOpen ? 'menu-open' : ''
                    }`}
                    aria-haspopup="true"
                    aria-expanded={modeMenuOpen}
                    aria-label={`Mode ${mode}`}
                  >
                    <span className="mode-btn-text transition-colors">{mode}</span>
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 16 16"
                      fill="none"
                      className="mt-0.5"
                      style={{ color: 'var(--chevron-color)' }}
                    >
                      <path
                        d="M4 6L8 10L12 6"
                        stroke="currentColor"
                        strokeWidth="1.65"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  {/* Mode Popover Menu */}
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className={`aic-glass-popover ${
                      modeMenuOpen ? 'aic-popover-visible' : 'aic-popover-hidden'
                    } absolute left-0 bottom-0 w-[148px] rounded-[18px] p-1.5 z-30`}
                    role="menu"
                  >
                    <div className="flex flex-col gap-0.5">
                      {orderedModes.map((modeOption) => {
                        const isSelected = modeOption === mode;
                        return (
                          <button
                            key={modeOption}
                            type="button"
                            role="menuitem"
                            onClick={(e) => {
                              e.stopPropagation();
                              setMode(modeOption);
                              setModeMenuOpen(false);
                            }}
                            className="aic-mode-menu-item w-full text-left border-0 bg-transparent"
                          >
                            <span>{modeOption}</span>
                            {isSelected && <CheckmarkIcon />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* 3. Model & Effort Selector (Live Kenari Models + Brand Logos) */}
                <div className="relative inline-flex items-center min-w-0 flex-1 sm:flex-initial">
                  {!autoMode ? (
                    <button
                      type="button"
                      onClick={handleOpenModelMenu}
                      className="aic-model-trigger-btn max-w-full min-w-0"
                      aria-haspopup="true"
                      aria-expanded={modelMenuOpen}
                      aria-label={
                        activeModel
                          ? `Pilih model ${activeModel.name} ${activeModel.effort}`
                          : hasKeyState
                          ? 'Belum ada model'
                          : 'Pasang API Key Kenari'
                      }
                    >
                      {activeModel ? (
                        <>
                          <span className="w-[22px] h-[22px] sm:w-[26px] sm:h-[26px] rounded-full bg-[#0d0d10] flex items-center justify-center flex-shrink-0 border border-white/10">
                            <ModelProviderIcon provider={activeModel.provider} size={14} />
                          </span>
                          <span className="flex items-baseline gap-1.5 whitespace-nowrap min-w-0">
                            <span
                              className="font-medium truncate max-w-[140px] sm:max-w-[220px]"
                              style={{ color: 'var(--text-primary)' }}
                            >
                              {activeModel.name}
                            </span>
                            <span
                              className="hidden sm:inline font-normal shrink-0"
                              style={{ color: 'var(--text-secondary)' }}
                            >
                              {activeModel.effort}
                            </span>
                          </span>
                        </>
                      ) : (
                        <>
                          <span className="w-[22px] h-[22px] sm:w-[26px] sm:h-[26px] rounded-full bg-amber-500/15 flex items-center justify-center flex-shrink-0 border border-amber-500/30 text-amber-500">
                            <KeyRound size={13} />
                          </span>
                          <span
                            className="font-medium truncate max-w-[150px] sm:max-w-[220px]"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            {hasKeyState ? 'Belum ada model' : 'Belum ada model'}
                          </span>
                        </>
                      )}
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 16 16"
                        fill="none"
                        className="mt-0.5 shrink-0"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        <path
                          d="M4 6L8 10L12 6"
                          stroke="currentColor"
                          strokeWidth="1.65"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  ) : (
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={handleOpenModelMenu}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleOpenModelMenu(e as unknown as React.MouseEvent);
                        }
                      }}
                      className={`aic-auto-trigger-btn ${
                        tourHoverAutoPill ? 'hovered-state' : ''
                      }`}
                      aria-label="Auto model routing"
                    >
                      <span
                        className="font-medium select-none"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        Auto
                      </span>
                      <span
                        className="aic-auto-chevron mt-0.5"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
                          <path
                            d="M4 6L8 10L12 6"
                            stroke="currentColor"
                            strokeWidth="1.65"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span className="aic-auto-inline-switch">
                        <span
                          role="switch"
                          aria-checked={true}
                          onClick={(e) => {
                            e.stopPropagation();
                            setAutoMode(false);
                            setTourHoverAutoPill(false);
                          }}
                          className="aic-ios-switch on"
                          title="Nonaktifkan Auto routing"
                        >
                          <span className="aic-ios-switch-thumb" />
                        </span>
                      </span>
                    </div>
                  )}

                  {/* Model Selector Popover Menu */}
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className={`aic-glass-popover ${
                      modelMenuOpen ? 'aic-popover-visible' : 'aic-popover-hidden'
                    } absolute -left-20 sm:left-0 bottom-0 w-[256px] sm:w-[276px] rounded-[20px] p-2 z-30`}
                  >
                    {/* Collapsible Search Models + Sync Kenari Button */}
                    <div
                      onMouseEnter={() => {
                        isHoveringModelRowRef.current = false;
                        setHoveredModelId(null);
                      }}
                      className={`aic-search-row-wrap ${
                        searchRevealed || searchQuery.length > 0 ? 'revealed' : ''
                      }`}
                    >
                      <div className="flex items-center gap-1.5 px-2.5 h-8 rounded-lg">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 16 16"
                          fill="none"
                          className="flex-shrink-0"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          <circle
                            cx="7.2"
                            cy="7.2"
                            r="4.8"
                            stroke="currentColor"
                            strokeWidth="1.5"
                          />
                          <path
                            d="M10.8 10.8L13.8 13.8"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                          />
                        </svg>
                        <input
                          ref={searchInputRef}
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search Kenari models..."
                          aria-label="Search models"
                          autoComplete="off"
                          className="w-full bg-transparent border-none outline-none text-[13.5px] font-normal tracking-[-0.011em]"
                          style={{ color: 'var(--text-primary)' }}
                        />
                        {searchQuery && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSearchQuery('');
                              searchInputRef.current?.focus();
                            }}
                            aria-label="Clear model search"
                            className="text-xs opacity-70 hover:opacity-100 cursor-pointer px-1"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            ×
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            void syncKenariCatalog();
                          }}
                          title={`Sinkronkan katalog model dari kenari.id (${
                            modelCatalogSource === 'live' ? 'Live' : 'Katalog'
                          })`}
                          aria-label="Refresh Kenari models"
                          className="p-1 rounded-md opacity-75 hover:opacity-100 hover:bg-black/10 dark:hover:bg-white/10 transition-colors cursor-pointer shrink-0"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          <RefreshCw
                            size={12}
                            className={isRefreshingModels ? 'animate-spin text-emerald-500' : ''}
                          />
                        </button>
                      </div>
                    </div>

                    {/* Auto Toggle Row */}
                    <div
                      onMouseEnter={() => {
                        isHoveringModelRowRef.current = false;
                        setHoveredModelId(null);
                      }}
                      className="flex items-center justify-between px-2.5 h-8"
                    >
                      <div className="flex items-center gap-1.5">
                        <span
                          className="text-[14px] font-medium tracking-[-0.011em]"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          Auto
                        </span>
                        <span
                          className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                            modelCatalogSource === 'empty'
                              ? 'bg-amber-500/15 text-amber-500'
                              : 'bg-emerald-500/10 text-emerald-500'
                          }`}
                          title="Sumber katalog model Kenari AI"
                        >
                          {modelCatalogSource === 'live'
                            ? 'kenari.id'
                            : modelCatalogSource === 'cache'
                            ? 'cache'
                            : 'kosong'}
                        </span>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={autoMode}
                        aria-label="Auto model routing"
                        onClick={handleToggleAutoInMenu}
                        className={`aic-ios-switch ${autoMode ? 'on' : ''}`}
                      >
                        <span className="aic-ios-switch-thumb" />
                      </button>
                    </div>

                    {/* Cohesive fav / all Segmented Filter Bar Below Auto */}
                    <div
                      role="tablist"
                      aria-label="Filter models"
                      onMouseEnter={() => {
                        isHoveringModelRowRef.current = false;
                        setHoveredModelId(null);
                      }}
                      className="aic-model-filter-bar"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={modelFilterTab === 'fav'}
                        onClick={(e) => {
                          e.stopPropagation();
                          setModelFilterTab('fav');
                          setHoveredModelId(null);
                        }}
                        className={`aic-model-filter-pill ${
                          modelFilterTab === 'fav' ? 'active' : ''
                        }`}
                      >
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 16 16"
                          fill={modelFilterTab === 'fav' ? '#FACC15' : 'none'}
                          stroke={modelFilterTab === 'fav' ? '#FACC15' : 'currentColor'}
                          strokeWidth="1.4"
                          strokeLinejoin="round"
                          className="flex-shrink-0"
                        >
                          <path d="M8 1.6L9.95 5.55L14.3 6.18L11.15 9.25L11.89 13.58L8 11.53L4.11 13.58L4.85 9.25L1.7 6.18L6.05 5.55L8 1.6Z" />
                        </svg>
                        <span>fav</span>
                        {favCount > 0 && (
                          <span
                            className="text-[11px] font-normal opacity-75"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            {favCount}
                          </span>
                        )}
                      </button>

                      <button
                        type="button"
                        role="tab"
                        aria-selected={modelFilterTab === 'all'}
                        onClick={(e) => {
                          e.stopPropagation();
                          setModelFilterTab('all');
                          setHoveredModelId(null);
                        }}
                        className={`aic-model-filter-pill ${
                          modelFilterTab === 'all' ? 'active' : ''
                        }`}
                      >
                        <span>all</span>
                        <span
                          className="text-[11px] font-normal opacity-70"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {models.length}
                        </span>
                      </button>
                    </div>

                    {/* Scrollable Kenari Models List (Empty when unconfigured) */}
                    <div className="flex flex-col gap-0.5 max-h-[268px] overflow-y-auto pr-0.5">
                      {models.length === 0 ? (
                        <div className="px-3 py-4 text-center space-y-2.5">
                          <div
                            className="text-[12.5px] leading-relaxed"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            {hasKeyState
                              ? 'Daftar model Kenari masih kosong. Tekan muat ulang untuk mengambil model live dari kenari.id.'
                              : 'Belum ada model terpasang. Pasang API Key Kenari terlebih dahulu agar daftar model kenari.id dimuat.'}
                          </div>
                          <div className="flex items-center justify-center gap-2 flex-wrap">
                            {onOpenKenariModal && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setModelMenuOpen(false);
                                  onOpenKenariModal();
                                }}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold cursor-pointer transition-colors"
                              >
                                <KeyRound size={12} />
                                <span>{hasKeyState ? 'Kelola API Key' : 'Pasang API Key'}</span>
                              </button>
                            )}
                            {hasKeyState && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  void syncKenariCatalog();
                                }}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-200/70 dark:bg-white/10 text-xs font-semibold cursor-pointer transition-colors"
                                style={{ color: 'var(--text-primary)' }}
                              >
                                <RefreshCw size={12} className={isRefreshingModels ? 'animate-spin' : ''} />
                                <span>Muat Model</span>
                              </button>
                            )}
                          </div>
                        </div>
                      ) : visibleModels.length === 0 ? (
                        <div
                          className="px-3 py-3 text-center text-[13px] tracking-[-0.01em]"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {modelFilterTab === 'fav' ? (
                            <>
                              Belum ada model favorit. Pindah ke{' '}
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setModelFilterTab('all');
                                }}
                                className="underline font-medium cursor-pointer"
                                style={{ color: 'var(--text-primary)' }}
                              >
                                all
                              </button>{' '}
                              dan tekan ★.
                            </>
                          ) : (
                            'Model tidak ditemukan'
                          )}
                        </div>
                      ) : (
                        visibleModels.map((m) => {
                          const isSelected =
                            !autoMode &&
                            activeModel !== null &&
                            normalizeModelKey(m.id) === normalizeModelKey(activeModel.id);
                          const isHovered = m.id === hoveredModelId;
                          return (
                            <div
                              key={m.id}
                              role="menuitem"
                              onClick={(e) => handleSelectModel(e, m.id)}
                              onMouseEnter={() => {
                                clearHideEffortTimeout();
                                isHoveringModelRowRef.current = true;
                                if (modelMenuPointerReady) {
                                  setHoveredModelId(m.id);
                                }
                              }}
                              onMouseMove={() => {
                                clearHideEffortTimeout();
                                isHoveringModelRowRef.current = true;
                                if (!modelMenuPointerReady) {
                                  setModelMenuPointerReady(true);
                                }
                                if (hoveredModelId !== m.id) {
                                  setHoveredModelId(m.id);
                                }
                              }}
                              onMouseLeave={() => {
                                isHoveringModelRowRef.current = false;
                                scheduleHideEffortSubmenu();
                              }}
                              className={`aic-model-row shrink-0 ${
                                isHovered ? 'active-hover' : ''
                              }`}
                            >
                              <div className="flex items-center gap-2 min-w-0 pr-1">
                                <span
                                  className="w-[26px] h-[26px] rounded-full bg-[#0c0c0f] flex items-center justify-center flex-shrink-0 border border-white/10"
                                  title={m.providerLabel}
                                >
                                  <ModelProviderIcon provider={m.provider} size={14} />
                                </span>
                                <span className="text-[13.5px] truncate flex items-center">
                                  <span
                                    className="font-medium truncate"
                                    style={{ color: 'var(--text-primary)' }}
                                  >
                                    {m.name}
                                  </span>
                                  {m.isFree && (
                                    <span className="ml-1 px-1 py-0.5 rounded bg-emerald-500/15 text-emerald-500 text-[9px] font-mono font-bold uppercase shrink-0">
                                      FREE
                                    </span>
                                  )}
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setHoveredModelId((prev) =>
                                        prev === m.id ? null : m.id
                                      );
                                    }}
                                    title="Ubah Effort level"
                                    aria-label={`Effort ${m.effort} untuk ${m.name}`}
                                    className="font-normal ml-1 px-1 py-0.5 rounded-md hover:bg-black/10 dark:hover:bg-white/10 transition-colors cursor-pointer text-[12px] shrink-0"
                                    style={{ color: 'var(--text-secondary)' }}
                                  >
                                    {m.effort}
                                  </button>
                                </span>
                                <button
                                  type="button"
                                  onClick={(e) => handleToggleFavStar(e, m.id)}
                                  className={`aic-fav-star-btn ${m.isFav ? 'starred' : ''}`}
                                  title={
                                    m.isFav
                                      ? 'Hapus dari favorit'
                                      : 'Tambahkan ke favorit'
                                  }
                                  aria-label={`Toggle favourite for ${m.name}`}
                                >
                                  {m.isFav ? (
                                    <svg
                                      width="13.5"
                                      height="13.5"
                                      viewBox="0 0 16 16"
                                      fill="#FACC15"
                                      stroke="#FACC15"
                                      strokeWidth="1.2"
                                      strokeLinejoin="round"
                                    >
                                      <path d="M8 1.6L9.95 5.55L14.3 6.18L11.15 9.25L11.89 13.58L8 11.53L4.11 13.58L4.85 9.25L1.7 6.18L6.05 5.55L8 1.6Z" />
                                    </svg>
                                  ) : (
                                    <svg
                                      width="13.5"
                                      height="13.5"
                                      viewBox="0 0 16 16"
                                      fill="none"
                                      stroke="currentColor"
                                      strokeWidth="1.35"
                                      strokeLinejoin="round"
                                    >
                                      <path d="M8 1.6L9.95 5.55L14.3 6.18L11.15 9.25L11.89 13.58L8 11.53L4.11 13.58L4.85 9.25L1.7 6.18L6.05 5.55L8 1.6Z" />
                                    </svg>
                                  )}
                                </button>
                              </div>
                              {isSelected && <CheckmarkIcon />}
                            </div>
                          );
                        })
                      )}
                    </div>

                    {/* EffortSlider Floating Submenu (side-docked on sm+, stacked above on mobile) */}
                    <div
                      onClick={(e) => e.stopPropagation()}
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        clearHideEffortTimeout();
                        isDraggingEffortRef.current = true;
                      }}
                      onMouseEnter={() => {
                        clearHideEffortTimeout();
                        isHoveringEffortMenuRef.current = true;
                      }}
                      onMouseLeave={() => {
                        isHoveringEffortMenuRef.current = false;
                        scheduleHideEffortSubmenu();
                      }}
                      style={
                        {
                          '--effort-bottom': `${effortBottomOffsetPx}px`,
                        } as React.CSSProperties
                      }
                      className={`aic-effort-submenu-bridge transition-all duration-150 origin-bottom-left ${
                        isEffortMenuVisible
                          ? 'opacity-100 scale-100 pointer-events-auto'
                          : 'opacity-0 scale-95 pointer-events-none'
                      } absolute left-0 bottom-full mb-2 sm:left-[284px] sm:mb-0 sm:bottom-[var(--effort-bottom)] z-50`}
                    >
                      {hoveredModel && (
                        <EffortSlider
                          value={COMPOSER_TO_SLIDER_EFFORT[hoveredModel.effort] ?? 'high'}
                          recommended={COMPOSER_TO_SLIDER_EFFORT[hoveredModel.defaultEffort] ?? 'medium'}
                          onValueChange={(nextSliderId) => {
                            const mapped = SLIDER_TO_COMPOSER_EFFORT[nextSliderId] ?? 'High';
                            commitModelEffort(hoveredModel.id, mapped);
                          }}
                          className="w-[248px] max-w-[calc(100vw-2rem)]"
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Controls Group */}
              <div className="flex items-center gap-2 shrink-0">
                {/* 4. Microphone / "Record" Expanding Button */}
                <button
                  type="button"
                  onClick={handleRecordClick}
                  className={`aic-pill-control aic-record-btn ${
                    tourExpandRecord ? 'expanded' : ''
                  } ${isRecording ? 'recording' : ''}`}
                  aria-label="Record voice input"
                  title={isRecording ? 'Hentikan rekaman suara' : 'Dikte suara'}
                >
                  <span
                    className="flex-shrink-0 flex items-center justify-center"
                    style={{ color: 'var(--icon-primary)' }}
                  >
                    {isRecording ? (
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500 aic-recording-dot" />
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <rect
                          x="5.5"
                          y="1.8"
                          width="5"
                          height="7.6"
                          rx="2.5"
                          stroke="currentColor"
                          strokeWidth="1.45"
                        />
                        <path
                          d="M3.2 7.2C3.2 9.85 5.35 12 8 12C10.65 12 12.8 9.85 12.8 7.2"
                          stroke="currentColor"
                          strokeWidth="1.45"
                          strokeLinecap="round"
                        />
                        <path
                          d="M8 12V14.2M5.8 14.2H10.2"
                          stroke="currentColor"
                          strokeWidth="1.45"
                          strokeLinecap="round"
                        />
                      </svg>
                    )}
                  </span>
                  <span className="aic-record-label">
                    {isRecording ? formattedRecordingTime : 'Record'}
                  </span>
                </button>

                {/* 5. Submit / Cancel Up-Arrow Button */}
                <button
                  type="button"
                  onClick={handleSubmitPrompt}
                  className={`aic-submit-btn ${
                    isProcessing ? 'processing' : isSubmitReady ? 'ready' : ''
                  }`}
                  title={isProcessing ? 'Klik untuk membatalkan' : 'Kirim pesan'}
                  aria-label={isProcessing ? 'Cancel message' : 'Send message'}
                >
                  {isProcessing ? (
                    <PiBrainFill className="animate-spin text-amber-500" size={16} />
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M8 12.8V3.2M8 3.2L3.8 7.4M8 3.2L12.2 7.4"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </section>
        </motion.div>

        {/* Bottom "Upgrade to Pro" Banner */}
        {showUpgradeBanner && !bannerDismissed && (
          <aside className="aic-pro-banner">
            <div className="flex items-center gap-1.5 text-[15px] tracking-[-0.011em] truncate pr-2">
              <span
                className="font-medium"
                style={{ color: 'var(--text-primary)' }}
              >
                Upgrade to Pro.
              </span>
              <button
                type="button"
                onClick={() => setProModalOpen(true)}
                className="aic-pro-link font-normal"
              >
                See Pro benefits
              </button>
            </div>

            <div className="flex items-center gap-3 flex-shrink-0">
              <button
                type="button"
                onClick={() => setProModalOpen(true)}
                className="aic-upgrade-pill-btn"
              >
                Upgrade
              </button>
              <button
                type="button"
                onClick={() => setBannerDismissed(true)}
                className="transition-opacity hover:opacity-100 opacity-75 p-1 cursor-pointer"
                style={{ color: 'var(--dismiss-color)' }}
                aria-label="Dismiss Upgrade banner"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M2.5 2.5L11.5 11.5M11.5 2.5L2.5 11.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          </aside>
        )}
      </div>

      {/* Floating Demo Controls */}
      {!embedded && (
        <div className="fixed bottom-4 right-4 flex items-center gap-2 z-20 flex-wrap justify-end">
          <div
            className="aic-floating-control-pill p-1 rounded-full shadow-lg flex items-center gap-0.5"
            role="group"
            aria-label="Theme selector"
          >
            <button
              type="button"
              onClick={() => setTheme('light')}
              className={`aic-theme-segment-btn ${theme === 'light' ? 'active' : ''}`}
              aria-pressed={theme === 'light'}
            >
              <span>Light</span>
            </button>

            <button
              type="button"
              onClick={() => setTheme('dark')}
              className={`aic-theme-segment-btn ${theme === 'dark' ? 'active' : ''}`}
              aria-pressed={theme === 'dark'}
            >
              <span>Dark</span>
            </button>
          </div>

          {showUpgradeBanner && bannerDismissed && (
            <button
              type="button"
              onClick={() => setBannerDismissed(false)}
              className="aic-floating-control-pill px-3 py-1.5 rounded-full text-xs shadow-lg"
            >
              Restore Pro Banner
            </button>
          )}

          {showWalkthroughControl && (
            <button
              type="button"
              onClick={runVideoWalkthrough}
              className="aic-floating-control-pill px-3.5 py-1.5 rounded-full text-xs font-medium shadow-lg flex items-center gap-1.5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>{isPlayingTour ? 'Playing Tour...' : 'Replay Video Tour'}</span>
            </button>
          )}
        </div>
      )}

      {/* Pro Benefits Modal */}
      {proModalOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setProModalOpen(false);
          }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <div
            className="w-full max-w-md rounded-[24px] shadow-2xl overflow-hidden transition-colors"
            style={{
              background: 'var(--modal-bg)',
              border: '1px solid var(--modal-border)',
              color: 'var(--text-primary)',
            }}
          >
            <div
              className="p-6"
              style={{
                background:
                  'radial-gradient(circle at 85% 15%, rgba(58, 126, 86, 0.28), transparent 65%)',
              }}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/20 text-emerald-500 border border-emerald-500/30">
                  Pro Plan
                </span>
                <button
                  type="button"
                  onClick={() => setProModalOpen(false)}
                  className="opacity-70 hover:opacity-100 p-1 cursor-pointer"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  ×
                </button>
              </div>
              <h2
                className="text-lg font-semibold mb-1"
                style={{ color: 'var(--text-primary)' }}
              >
                Kapasitas Model Lanjutan
              </h2>
              <p
                className="text-sm mb-5"
                style={{ color: 'var(--text-secondary)' }}
              >
                Aktifkan level Ultracode untuk analisis terstruktur pada model Qwen, Claude, GPT, Gemini, dan DeepSeek.
              </p>
              <div className="flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setProModalOpen(false)}
                  className="px-4 py-2 rounded-full text-sm transition cursor-pointer"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Maybe later
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProModalOpen(false);
                    setToastMessage(
                      'Pro Trial activated — Max Effort unlocked across all models.'
                    );
                  }}
                  className="aic-upgrade-pill-btn px-5"
                >
                  Activate Pro Trial
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
