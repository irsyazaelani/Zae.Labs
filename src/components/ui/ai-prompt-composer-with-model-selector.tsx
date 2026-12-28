'use client';

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PiBrainFill } from 'react-icons/pi';
import { RobotBeta } from '@/components/ui/ai-mascot-input';
import {
  ZAE_MODELS,
  findZaeModel,
  type ModelProvider,
  type ZaeModel,
} from '@/lib/zae-server';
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

export interface AIComposerSubmission {
  prompt: string;
  mode: ComposerMode;
  modelId: string;
  modelName: string;
  modelProvider: ModelProvider;
  effort: EffortLevel;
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
  /** Shown inside the card above the input, so a chat and its input are one panel. */
  panelTop?: React.ReactNode;
  /** Completed/submitted prompt count used for RobotBeta post-thinking reactions. */
  thoughtCount?: number;
  /** Receives the prompt, mode, model, effort, and selected files. */
  onSubmit?: (submission: AIComposerSubmission) => void | Promise<void>;
}

interface ModelOption extends ZaeModel {
  effort: EffortLevel;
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

const CONTEXT_OPTIONS: ContextTagOption[] = [
  { tag: '@codebase', category: 'Workspace' },
  { tag: '@docs', category: 'References' },
  { tag: '@terminal', category: 'Last output' },
];

const ALL_MODES: ComposerMode[] = ['Plan', 'Ask', 'Build'];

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
  panelTop,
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

  const [modelMenuOpen, setModelMenuOpen] = useState<boolean>(false);
  const [internalModelId, setInternalModelId] = useState<string>(ZAE_MODELS[0].id);
  const activeModelId = controlledModelId ?? internalModelId;
  const setActiveModelId = useCallback(
    (nextId: string) => {
      if (onModelChange) onModelChange(nextId);
      if (controlledModelId === undefined) setInternalModelId(nextId);
    },
    [onModelChange, controlledModelId]
  );

  const [internalEfforts, setInternalEfforts] = useState<Record<string, EffortLevel>>({});
  const models = useMemo<ModelOption[]>(() => {
    const efforts = controlledModelEfforts ?? internalEfforts;
    return ZAE_MODELS.map((m) => ({ ...m, effort: efforts[m.id] ?? m.defaultEffort }));
  }, [controlledModelEfforts, internalEfforts]);

  /** The menu opens above its button, or below when there is no room above. */
  const [modelMenuBelow, setModelMenuBelow] = useState<boolean>(false);

  const [attachedFiles, setAttachedFiles] = useState<string[]>([]);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [recordingSeconds, setRecordingSeconds] = useState<number>(0);

  const [bannerDismissed, setBannerDismissed] = useState<boolean>(false);
  const [proModalOpen, setProModalOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [contextMenuOpen, setContextMenuOpen] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const promptInputRef = useRef<HTMLTextAreaElement | null>(null);

  // Speech recognition refs
  const recognitionRef = useRef<ISpeechRecognitionInstance | null>(null);
  const isRecordingRef = useRef<boolean>(false);
  const basePromptRef = useRef<string>('');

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
      setContextMenuOpen(false);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModeMenuOpen(false);
        setModelMenuOpen(false);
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

  // Stop the microphone on unmount
  useEffect(() => stopRecording, [stopRecording]);

  // Auto-resize prompt textarea cleanly
  useEffect(() => {
    const el = promptInputRef.current;
    if (!el) return;
    el.style.height = 'auto';
    const nextHeight = Math.max(36, Math.min(el.scrollHeight, 180));
    el.style.height = `${nextHeight}px`;
  }, [promptText]);

  const orderedModes = useMemo(() => {
    const inactive = ALL_MODES.filter((m) => m !== mode);
    return [...inactive, mode];
  }, [mode]);

  const activeModel =
    models.find((m) => m.id === findZaeModel(activeModelId).id) ?? models[0];

  const commitModelEffort = useCallback(
    (targetModelId: string, effort: EffortLevel) => {
      onEffortChange?.(targetModelId, effort);
      setInternalEfforts((prev) => ({ ...prev, [targetModelId]: effort }));
      setActiveModelId(targetModelId);
    },
    [onEffortChange, setActiveModelId]
  );

  const handleOpenModelMenu = (e: React.MouseEvent) => {
    e.stopPropagation();
    setModeMenuOpen(false);
    setContextMenuOpen(false);

    const nextOpen = !modelMenuOpen;
    setModelMenuOpen(nextOpen);
    if (nextOpen) {
      const { top, bottom } = e.currentTarget.getBoundingClientRect();
      setModelMenuBelow(top < 390 && window.innerHeight - bottom > top);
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

  const handleRecordClick = () => {
    if (isRecording) {
      stopRecording();
      return;
    }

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
      setToastMessage('Browser ini belum mendukung input suara.');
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
        stopRecording();
        if (event.error === 'aborted') return;
        setToastMessage(
          event.error === 'not-allowed' || event.error === 'service-not-allowed'
            ? 'Izin mikrofon ditolak. Aktifkan di pengaturan browser.'
            : 'Input suara gagal. Silakan coba lagi.'
        );
      };

      recognition.onend = () => {
        if (recognitionRef.current === recognition && isRecordingRef.current) {
          stopRecording();
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      stopRecording();
      setToastMessage('Input suara gagal. Silakan coba lagi.');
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

    const submission: AIComposerSubmission = {
      prompt: trimmed,
      mode,
      modelId: activeModel.id,
      modelName: activeModel.name,
      modelProvider: activeModel.provider,
      effort: activeModel.effort,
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

    try {
      await onSubmit?.(submission);
      if (!embedded && !onSubmit) {
        setToastMessage(
          `[${mode} · ${activeModel.name}] UI demo only — connect onSubmit to execute this prompt.`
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

  const formattedRecordingTime = useMemo(() => {
    const mins = Math.floor(recordingSeconds / 60);
    const secs = String(recordingSeconds % 60).padStart(2, '0');
    return `${mins}:${secs}`;
  }, [recordingSeconds]);

  const fileChips =
    attachedFiles.length > 0 &&
    attachedFiles.map((fileName, idx) => (
      <div
        key={`${fileName}-${idx}`}
        className="inline-flex shrink-0 items-center gap-2 px-3 py-1 rounded-full text-xs shadow-sm"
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
        <span className="max-w-[120px] sm:max-w-[160px] truncate">{fileName}</span>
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
    ));

  const isTyping =
    promptText.length > 0 || attachedFiles.length > 0 || isRecording || isProcessing;
  const showRobotOnInput = showRobot && (alwaysShowRobot || !showWelcome || isTyping);
  const currentEmotion = isProcessing ? 'thinking' : 'reading';
  const isSubmitReady = promptText.trim().length > 0 || attachedFiles.length > 0;
  const hasActivePopover = modeMenuOpen || modelMenuOpen || contextMenuOpen;
  const robotOnInput = showRobotOnInput && (
    <RobotBeta
      emotion={currentEmotion}
      textLength={promptText.length}
      isListening={isRecording}
      forceJump={isProcessing}
      thoughtCount={thoughtCount}
    />
  );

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
          --card-bg: #0a0a0c;
          --card-border: rgba(255, 255, 255, 0.1);
          --card-focus-border: rgba(255, 255, 255, 0.16);
          --card-shadow: 0 20px 45px -15px rgba(0, 0, 0, 0.45), 0 1px 0 0 rgba(255, 255, 255, 0.05) inset;

          --pill-bg: #1a1a1f;
          --pill-hover-bg: #24242a;
          --pill-border: rgba(255, 255, 255, 0.095);
          --pill-hover-border: rgba(255, 255, 255, 0.15);
          --pill-inset: 0 1px 0 0 rgba(255, 255, 255, 0.05) inset;

          --ghost-hover-bg: rgba(255, 255, 255, 0.045);
          --ghost-hover-border: rgba(255, 255, 255, 0.075);

          --popover-bg-start: #1b1b20;
          --popover-bg-end: #131317;
          --popover-border: rgba(255, 255, 255, 0.12);
          --popover-shadow: 0 22px 48px -10px rgba(0, 0, 0, 0.65), 0 1px 0 0 rgba(255, 255, 255, 0.08) inset;
          --menu-item-hover: rgba(255, 255, 255, 0.065);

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

          --submit-bg: #1a1a1f;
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
          --card-pad: 18px;
          position: relative;
          width: 100%;
          max-width: 596px;
          background: var(--card-bg);
          border-radius: 24px;
          border: 1px solid var(--card-border);
          box-shadow: var(--card-shadow);
          padding: var(--card-pad) var(--card-pad) 15px;
          transition: background-color 0.25s ease, border-color 0.2s ease, box-shadow 0.25s ease;
        }

        .aic-composer-card.full-width {
          max-width: 100%;
        }

        /* One panel: whatever is shown above the input reaches the card's edges. */
        .aic-composer-card.with-panel {
          padding-top: 0;
        }

        .aic-panel-top {
          position: relative;
          margin: 0 calc(var(--card-pad) * -1) 16px;
          border-bottom: 1px solid var(--card-border);
        }

        /* Phones: room for the model name next to the other buttons. */
        @media (max-width: 639px) {
          .aic-composer-card {
            --card-pad: 12px;
            padding-bottom: 12px;
          }

          .aic-composer-card .aic-prompt-input {
            padding-left: 4px;
            padding-right: 4px;
          }

          .aic-composer-card .aic-mode-btn {
            padding: 0 13px;
          }

          .aic-composer-card .aic-mode-btn svg {
            display: none;
          }

          .aic-composer-card .aic-model-trigger-btn {
            padding: 0 4px;
            gap: 4px;
          }
        }

        @media (max-width: 379px) {
          .aic-composer-card .aic-mode-btn {
            padding: 0 10px;
          }

          .aic-composer-card .aic-model-trigger-btn {
            padding: 0 2px;
            gap: 2px;
            font-size: 13px;
          }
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

        .aic-add-files-btn:hover {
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

        .aic-add-files-btn:hover .aic-add-files-label {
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

        .aic-record-btn {
          width: 38px;
          padding: 0 10px;
          justify-content: flex-start;
        }

        .aic-record-btn:hover,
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

        /* framer-motion moves this one, so the popover's own transitions stay out of the way */
        .aic-glass-popover.aic-model-menu {
          padding: 10px;
          border-radius: 22px;
          transition: none;
        }

        .aic-model-tile {
          position: relative;
          padding: 12px;
          border-radius: 14px;
          border: 1px solid var(--popover-border);
          color: var(--text-primary);
          font-family: inherit;
          text-align: left;
          letter-spacing: -0.011em;
          cursor: pointer;
          transition: background-color 0.16s ease;
        }

        .aic-model-tile:hover {
          background: var(--menu-item-hover);
        }

        .aic-model-tile:focus-visible {
          outline: 2px solid var(--submit-ready-bg);
          outline-offset: 2px;
        }

        .aic-model-note {
          color: var(--text-secondary);
        }

        .aic-model-tile[aria-pressed='true'] {
          border-color: transparent;
        }

        .aic-model-pick {
          position: absolute;
          inset: 0 auto 0 0;
          width: calc(50% - 4px);
          transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1);
          border-radius: 14px;
          border: 1.5px solid var(--submit-ready-bg);
          background: color-mix(in srgb, var(--submit-ready-bg) 7%, transparent);
        }

        .aic-model-check {
          display: grid;
          place-items: center;
          width: 18px;
          height: 18px;
          border-radius: 9999px;
          border: 1.5px solid var(--popover-border);
          color: transparent;
          transition: background-color 0.18s ease, border-color 0.18s ease, color 0.18s ease;
        }

        .aic-model-check.on {
          background: var(--submit-ready-bg);
          border-color: var(--submit-ready-bg);
          color: var(--submit-ready-color);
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

        {!panelTop && fileChips && <div className="w-full mb-2.5 flex flex-wrap gap-2">{fileChips}</div>}

        {/* Flying Robot Container Space + Primary Composer Card */}
        <motion.div
          className="relative w-full"
          initial={false}
          animate={{ paddingTop: robotOnInput && !panelTop ? 72 : 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 26 }}
        >
          <div className="relative w-full">
            {robotOnInput && !panelTop && (
              // Only the welcome screen needs the flight between two places.
              <motion.div
                layoutId={showWelcome ? 'robot-mascot-container' : undefined}
                transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                className="absolute bottom-full -mb-2 right-4 sm:right-6 z-10 pointer-events-auto"
              >
                {robotOnInput}
              </motion.div>
            )}

            <section
              className={`aic-composer-card ${fullWidth ? 'full-width' : ''} ${
                panelTop ? 'with-panel' : ''
              } ${hasActivePopover ? 'z-40' : 'z-20'}`}
            >
              {panelTop && (
                <div className="aic-panel-top">
                  {panelTop}
                  {/* Over the chat, so attaching a file never pushes the send button down. */}
                  {fileChips && (
                    <div className="absolute bottom-2 left-3 right-[120px] z-10 flex gap-1.5 overflow-x-auto">
                      {fileChips}
                    </div>
                  )}
                  {/* Sits on the line above the input, however tall the chat gets. */}
                  {robotOnInput && (
                    <div className="absolute -bottom-2 right-3 sm:right-5 z-10">{robotOnInput}</div>
                  )}
                </div>
              )}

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
                  if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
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
                    className="aic-pill-control aic-add-files-btn shrink-0"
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

                  {/* 3. Model & Effort Selector */}
                  <div className="static sm:relative inline-flex items-center min-w-0 flex-1 sm:flex-initial">
                    <button
                      type="button"
                      onClick={handleOpenModelMenu}
                      className="aic-model-trigger-btn max-w-full min-w-0"
                      aria-haspopup="true"
                      aria-expanded={modelMenuOpen}
                      aria-label={`Pilih model, sekarang ${activeModel.name} ${activeModel.effort}`}
                    >
                      <span className="hidden sm:flex shrink-0">
                        <ModelProviderIcon provider={activeModel.provider} size={21} />
                      </span>
                      <span className="flex items-baseline gap-1.5 whitespace-nowrap min-w-0">
                        <span className="font-medium truncate" style={{ color: 'var(--text-primary)' }}>
                          {activeModel.name}
                        </span>
                        <span
                          className="hidden sm:inline font-normal shrink-0"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {activeModel.effort}
                        </span>
                      </span>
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

                    {/* Model and effort, in one panel */}
                    <AnimatePresence>
                      {modelMenuOpen && (
                        <motion.div
                          role="dialog"
                          aria-label="Model dan tingkat berpikir"
                          onClick={(e) => e.stopPropagation()}
                          initial={{ opacity: 0, y: modelMenuBelow ? -8 : 8, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: modelMenuBelow ? -6 : 6, scale: 0.98, pointerEvents: 'none' }}
                          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          className={`aic-glass-popover aic-model-menu ${
                            modelMenuBelow ? 'top-full mt-2.5' : 'bottom-full mb-2.5'
                          } absolute left-0 right-0 sm:right-auto sm:w-[348px] z-30`}
                        >
                          <div className="relative grid grid-cols-2 gap-2">
                            {/* Moved with CSS: a shared layout animation in here keeps the closed panel in the page. */}
                            <span
                              aria-hidden="true"
                              className="aic-model-pick"
                              style={{
                                transform: `translateX(calc(${models.findIndex((m) => m.id === activeModel.id)} * (100% + 8px)))`,
                              }}
                            />
                            {models.map((m) => {
                              const isActive = m.id === activeModel.id;
                              return (
                                <button
                                  key={m.id}
                                  type="button"
                                  aria-pressed={isActive}
                                  onClick={() => setActiveModelId(m.id)}
                                  className="aic-model-tile"
                                >
                                  <span className="relative flex items-start justify-between h-9">
                                    <ModelProviderIcon provider={m.provider} size={32} />
                                    <span className={`aic-model-check ${isActive ? 'on' : ''}`}>
                                      <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                                        <path
                                          d="M2.4 6.3 4.9 8.8 9.6 3.6"
                                          stroke="currentColor"
                                          strokeWidth="1.9"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        />
                                      </svg>
                                    </span>
                                  </span>
                                  <span className="relative block mt-2.5 text-[14.5px] font-semibold leading-tight">
                                    {m.name}
                                  </span>
                                  <span className="aic-model-note relative block mt-1 text-[12px] leading-tight">
                                    {m.note}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                          <EffortSlider
                            value={COMPOSER_TO_SLIDER_EFFORT[activeModel.effort] ?? 'medium'}
                            recommended={
                              COMPOSER_TO_SLIDER_EFFORT[activeModel.defaultEffort] ?? 'medium'
                            }
                            onValueChange={(next) =>
                              commitModelEffort(activeModel.id, SLIDER_TO_COMPOSER_EFFORT[next])
                            }
                            className="px-1.5 pt-4 pb-1"
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Right Controls Group */}
                <div className="flex items-center gap-1 sm:gap-2 shrink-0">
                  {/* 4. Microphone / "Record" Expanding Button */}
                  <button
                    type="button"
                    onClick={handleRecordClick}
                    className={`aic-pill-control aic-record-btn ${isRecording ? 'recording' : ''}`}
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
          </div>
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
