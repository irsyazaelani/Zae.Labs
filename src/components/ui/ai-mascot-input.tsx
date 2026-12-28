"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  PiArrowUpBold, 
  PiBrainFill, 
  PiPaperclipBold, 
  PiMicrophoneBold, 
  PiMicrophoneFill, 
  PiCaretDownBold, 
  PiCheckBold, 
  PiXBold, 
  PiFileBold, 
  PiImageBold, 
  PiGlobeBold
} from "react-icons/pi";
export const OpenAiIcon = ({ size = 16, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
  </svg>
);

export const AnthropicIcon = ({ size = 16, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.3041 3.541h-3.6718l6.696 16.918H24Zm-10.6082 0L0 20.459h3.7442l1.3693-3.5527h7.0052l1.3693 3.5528h3.7442L10.5363 3.5409Zm-.3712 10.2232 2.2914-5.9456 2.2914 5.9456Z" />
  </svg>
);

export const GeminiIcon = ({ size = 16, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81" />
  </svg>
);

export const MistralIcon = ({ size = 16, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.143 3.429v3.428h-3.429v3.429h-3.428V6.857H6.857V3.43H3.43v13.714H0v3.428h10.286v-3.428H6.857v-3.429h3.429v3.429h3.429v-3.429h3.428v3.429h-3.428v3.428H24v-3.428h-3.43V3.429z" />
  </svg>
);

export type RobotEmotion = "reading" | "thinking";

export interface ReasoningLevel {
  id: string;
  label: string;
  desc: string;
  multiplier: number;
}

export interface AIModel {
  id: string;
  name: string;
  provider: string;
  tag?: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  badgeColor: string;
  accentColor: string;
  reasoningTitle: string;
  defaultLevel: string;
  levels: ReasoningLevel[];
}

export interface AttachedFile {
  name: string;
  isImage: boolean;
  file?: File;
}

export interface ChatSubmitData {
  prompt: string;
  model: AIModel;
  effort: string;
  useWebSearch: boolean;
  attachedFile: AttachedFile | null;
}

export interface AiMascotInputProps {
  /** Callback fired when user submits a message */
  onSubmit?: (data: ChatSubmitData) => void | Promise<void>;
  /** Optional controlled thinking/processing state */
  isProcessing?: boolean;
  /** Optional controlled prompt text */
  value?: string;
  /** Optional change handler for controlled prompt text */
  onChange?: (value: string) => void;
  /** Disable the entire input */
  disabled?: boolean;
  /** Initial or default placeholder */
  placeholder?: string;
  /** Welcome title displayed initially */
  title?: string;
  /** Welcome subtitle */
  subtitle?: string;
  /** Whether to show the welcome banner */
  showWelcome?: boolean;
  /** Available AI models */
  models?: AIModel[];
  /** Default selected model ID */
  defaultModelId?: string;
  /** Toggle voice input */
  enableVoice?: boolean;
  /** Toggle live web search */
  enableWebSearch?: boolean;
  /** Toggle file attachments */
  enableAttachments?: boolean;
  /** Always keep robot mascot visible on top of input card */
  alwaysShowRobot?: boolean;
  /** Optional cancel callback while controlled processing is active */
  onCancel?: () => void;
  /** Extra CSS classes for the inner input card */
  className?: string;
  /** Extra CSS classes for the outer wrapper */
  containerClassName?: string;
}

export const DEFAULT_AI_MODELS: AIModel[] = [
  {
    id: "gpt-5",
    name: "GPT-5",
    provider: "OpenAI",
    tag: "Thinking",
    icon: OpenAiIcon,
    badgeColor: "text-emerald-500",
    accentColor: "#10a37f",
    reasoningTitle: "Reasoning effort",
    defaultLevel: "high",
    levels: [
      { id: "low", label: "Low", desc: "Fast responses with concise analysis", multiplier: 1.8 },
      { id: "medium", label: "Medium", desc: "Balanced step-by-step reasoning", multiplier: 2.6 },
      { id: "high", label: "High", desc: "Exhaustive reasoning for complex tasks", multiplier: 3.6 },
      { id: "max", label: "Max", desc: "Maximum computational depth and synthesis", multiplier: 4.8 },
    ],
  },
  {
    id: "claude-fable-5-1",
    name: "Claude Fable 5.1",
    provider: "Anthropic",
    tag: "Mythos",
    icon: AnthropicIcon,
    badgeColor: "text-amber-500",
    accentColor: "#d97706",
    reasoningTitle: "Thinking budget",
    defaultLevel: "high",
    levels: [
      { id: "medium", label: "Medium", desc: "Structured thinking for standard workflows", multiplier: 2.4 },
      { id: "high", label: "High", desc: "Deep analytical deduction for complex workflows", multiplier: 3.6 },
      { id: "max", label: "Max", desc: "Autonomous synthesis with maximum deliberation", multiplier: 4.8 },
    ],
  },
  {
    id: "gemini-3-8",
    name: "Gemini 3.8 Flash",
    provider: "Google",
    tag: "Agentic",
    icon: GeminiIcon,
    badgeColor: "text-blue-500",
    accentColor: "#3b82f6",
    reasoningTitle: "Extended thinking",
    defaultLevel: "medium",
    levels: [
      { id: "low", label: "Low", desc: "Minimal latency and direct responses", multiplier: 1.6 },
      { id: "medium", label: "Medium", desc: "Balanced multimodal reasoning", multiplier: 2.6 },
      { id: "high", label: "High", desc: "Extended thinking with cross-verification", multiplier: 3.8 },
    ],
  },
  {
    id: "mistral-large-4",
    name: "Mistral Large 4",
    provider: "Mistral AI",
    tag: "1T Multimodal",
    icon: MistralIcon,
    badgeColor: "text-orange-500",
    accentColor: "#f97316",
    reasoningTitle: "Inference mode",
    defaultLevel: "medium",
    levels: [
      { id: "low", label: "Low", desc: "Agile inference without chain-of-thought", multiplier: 1.8 },
      { id: "medium", label: "Medium", desc: "Standard multimodal logic and reasoning", multiplier: 2.8 },
      { id: "max", label: "Max", desc: "Comprehensive audit and formal verification", multiplier: 4.6 },
    ],
  },
  {
    id: "o3-mini",
    name: "o3-mini",
    provider: "OpenAI",
    tag: "Reasoning",
    icon: OpenAiIcon,
    badgeColor: "text-emerald-400",
    accentColor: "#10a37f",
    reasoningTitle: "Reasoning effort",
    defaultLevel: "high",
    levels: [
      { id: "low", label: "Low", desc: "High velocity with essential logic", multiplier: 1.6 },
      { id: "medium", label: "Medium", desc: "Balanced mathematical and analytical flow", multiplier: 2.8 },
      { id: "high", label: "High", desc: "Intensive formal algorithm verification", multiplier: 4.2 },
    ],
  },
];

interface ISpeechRecognitionEvent {
  resultIndex: number;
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

export type RobotMood = 
  | "reading"
  | "happy"
  | "wink"
  | "heart"
  | "curious"
  | "surprised"
  | "sleepy"
  | "dizzy"
  | "dance"
  | "laser"
  | "shy"
  | "cool"
  | "proud"
  | "peek"
  | "vibrate";

type JumpVariant =
  | "standard"
  | "double"
  | "spin"
  | "tilt"
  | "dizzy"
  | "dance"
  | "shy"
  | "cool"
  | "proud"
  | "peek"
  | "vibrate";

type SparkleShape = "diamond" | "heart" | "spiral" | "plus" | "note";

const DIZZY_PHRASES = [
  "Aduh pusing habis mikir keras... (@_@)",
  "Otak muter-muter dulu~ (@﹏@)",
  "Kebanyakan mikir nih... (x_x)",
  "Bentar ya, pusing tujuh keliling~ (@_@;)",
];

const CLICK_PHRASES = [
  "Hehe! (*^▽^*)",
  "Halo! Ada yang bisa kubantu? (^_^)/",
  "Ketik aja dulu~ (・_・?)",
  "Boing boing~ (^o^)",
  "Tetap semangat! (•̀ᴗ•́)و",
  "Santai dulu ah~ (~^_^)~",
  "Eh jangan ditekan terus~ (/▽＼)",
  "Cool mode aktif! (⌐■_■)",
  "Mode serius... (¬_¬)",
];

const POST_THINK_NON_DIZZY: Array<{ variant: JumpVariant; phrase: string }> = [
  { variant: "cool", phrase: "Beres! (⌐■_■)" },
  { variant: "proud", phrase: "Siap! (•̀ᴗ•́)و" },
  { variant: "dance", phrase: "Selesai~ (~^_^)~" },
];

function VectorSparkleGlyph({ shape }: { shape: SparkleShape }) {
  if (shape === "heart") {
    return (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
    );
  }
  if (shape === "spiral") {
    return (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 12c0-1.1.9-2 2-2 1.7 0 3 1.3 3 3 0 2.8-2.2 5-5 5-3.9 0-7-3.1-7-7 0-5 4-9 9-9"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (shape === "plus") {
    return (
      <svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (shape === "note") {
    return (
      <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M6 12a2 2 0 1 1-1.5-1.94V3.5l7-1.5v6.56A2 2 0 1 1 10 10.5V4.8l-4 .86V12Z" />
      </svg>
    );
  }
  return (
    <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 1l1.8 5.2L15 8l-5.2 1.8L8 15l-1.8-5.2L1 8l5.2-1.8L8 1z" />
    </svg>
  );
}

export function RobotBeta({ 
  emotion, 
  textLength = 0, 
  isListening = false,
  className = "",
  forceJump = false,
  thoughtCount = 0,
}: { 
  emotion: RobotEmotion; 
  textLength?: number; 
  isListening?: boolean; 
  className?: string;
  forceJump?: boolean;
  thoughtCount?: number;
}) {
  const robotRef = useRef<HTMLDivElement>(null);
  // Off screen the robot holds still: its idle bounce would redraw the page every frame.
  const [onScreen, setOnScreen] = useState(false);
  const onScreenRef = useRef(false);
  useEffect(() => {
    if (!robotRef.current) return;
    const io = new IntersectionObserver(([entry]) => {
      onScreenRef.current = entry.isIntersecting;
      setOnScreen(entry.isIntersecting);
    });
    io.observe(robotRef.current);
    return () => io.disconnect();
  }, []);
  const [isBlinking, setIsBlinking] = useState(false);
  const [isJumping, setIsJumping] = useState(false);
  const isJumpingRef = useRef(false);
  const [jumpVariant, setJumpVariant] = useState<JumpVariant>("standard");
  const [mood, setMood] = useState<RobotMood>("reading");
  const [sparkles, setSparkles] = useState<{ id: number; x: number; shape: SparkleShape }[]>([]);
  const [speechBubble, setSpeechBubble] = useState<string | null>(null);
  const [isSnoozing, setIsSnoozing] = useState(false);
  const lastActiveRef = useRef<number>(0);
  const prevForceJumpRef = useRef<boolean>(false);
  const prevEmotionRef = useRef<RobotEmotion>(emotion);
  const thoughtCountRef = useRef<number>(thoughtCount);
  const clickCycleRef = useRef<number>(0);
  const jumpEndTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const moodEndTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const bubbleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const auxTimersRef = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());

  useEffect(() => {
    thoughtCountRef.current = thoughtCount;
  }, [thoughtCount]);

  const scheduleAuxTimer = useCallback((fn: () => void, ms: number) => {
    const id = setTimeout(() => {
      auxTimersRef.current.delete(id);
      fn();
    }, ms);
    auxTimersRef.current.add(id);
    return id;
  }, []);

  useEffect(() => {
    lastActiveRef.current = Date.now();
    const timers = auxTimersRef.current;
    return () => {
      if (jumpEndTimerRef.current) clearTimeout(jumpEndTimerRef.current);
      if (moodEndTimerRef.current) clearTimeout(moodEndTimerRef.current);
      if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
      timers.forEach((id) => clearTimeout(id));
      timers.clear();
    };
  }, []);

  // Real-time cursor tracking & 3D tilt
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [headTilt, setHeadTilt] = useState({ rotateX: 0, rotateY: 0, rotateZ: 0 });

  // Blinking cycle (disabled when snoozing, winking, dizzy, laser, cool, or shy)
  useEffect(() => {
    const interval = setInterval(() => {
      if (
        emotion !== "thinking" &&
        mood !== "sleepy" &&
        mood !== "wink" &&
        mood !== "dizzy" &&
        mood !== "laser" &&
        mood !== "cool" &&
        mood !== "shy" &&
        !isJumping
      ) {
        setIsBlinking(true);
        scheduleAuxTimer(() => setIsBlinking(false), 130);
      }
    }, 2800 + Math.random() * 2200);
    return () => clearInterval(interval);
  }, [emotion, mood, isJumping, scheduleAuxTimer]);

  const showBubble = useCallback((text: string, duration = 2000) => {
    if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
    setSpeechBubble(text);
    bubbleTimerRef.current = setTimeout(() => {
      setSpeechBubble(null);
      bubbleTimerRef.current = null;
    }, duration);
  }, []);

  const spawnSparkles = useCallback((pool: SparkleShape[], count = 1) => {
    const generated = Array.from({ length: count }, (_, idx) => ({
      id: Date.now() + Math.random() + idx,
      x: (Math.random() - 0.5) * 46,
      shape: pool[Math.floor(Math.random() * pool.length)],
    }));
    setSparkles((prev) => [...prev.slice(-5), ...generated]);
    scheduleAuxTimer(() => {
      const ids = new Set(generated.map((g) => g.id));
      setSparkles((prev) => prev.filter((s) => !ids.has(s.id)));
    }, 1150);
  }, [scheduleAuxTimer]);

  const triggerMood = useCallback((nextMood: RobotMood, durationMs = 1800, phrase?: string) => {
    if (moodEndTimerRef.current) {
      clearTimeout(moodEndTimerRef.current);
      moodEndTimerRef.current = null;
    }
    setMood(nextMood);
    if (phrase) {
      showBubble(phrase, Math.min(2600, durationMs));
    }
    moodEndTimerRef.current = setTimeout(() => {
      setMood("reading");
      moodEndTimerRef.current = null;
    }, durationMs);
  }, [showBubble]);

  // Trigger playful animation variants with crisp timing
  const triggerJump = useCallback((
    variant: JumpVariant = "standard",
    phrase?: string,
    override = false,
  ) => {
    if (isJumpingRef.current && !override && variant !== "spin" && variant !== "dizzy") return;
    if (jumpEndTimerRef.current) {
      clearTimeout(jumpEndTimerRef.current);
      jumpEndTimerRef.current = null;
    }
    if (moodEndTimerRef.current) {
      clearTimeout(moodEndTimerRef.current);
      moodEndTimerRef.current = null;
    }

    isJumpingRef.current = true;
    setIsJumping(true);
    setJumpVariant(variant);

    if (variant === "spin") {
      setMood("heart");
      spawnSparkles(["heart", "diamond"], 2);
    } else if (variant === "dizzy") {
      setMood("dizzy");
      spawnSparkles(["spiral", "diamond"], 2);
    } else if (variant === "dance") {
      setMood("dance");
      spawnSparkles(["note", "diamond"], 2);
    } else if (variant === "shy") {
      setMood("shy");
      spawnSparkles(["plus"], 1);
    } else if (variant === "cool") {
      setMood("cool");
      spawnSparkles(["diamond"], 1);
    } else if (variant === "proud") {
      setMood("proud");
      spawnSparkles(["plus", "diamond"], 2);
    } else if (variant === "peek") {
      setMood("peek");
    } else if (variant === "vibrate") {
      setMood("vibrate");
      spawnSparkles(["plus"], 2);
    } else if (variant === "tilt") {
      setMood("curious");
      spawnSparkles(["plus"], 1);
    } else {
      setMood("happy");
      spawnSparkles(["diamond", "plus"], 1);
    }

    if (phrase) {
      showBubble(phrase, variant === "dizzy" ? 2600 : 1900);
    }

    const duration =
      variant === "dizzy"
        ? 2600
        : variant === "dance"
        ? 1500
        : variant === "cool"
        ? 1600
        : variant === "proud"
        ? 1100
        : variant === "peek"
        ? 1400
        : variant === "vibrate"
        ? 900
        : variant === "double"
        ? 860
        : variant === "spin"
        ? 780
        : 650;

    jumpEndTimerRef.current = setTimeout(() => {
      isJumpingRef.current = false;
      setIsJumping(false);
      setMood("reading");
      jumpEndTimerRef.current = null;
    }, duration);
  }, [showBubble, spawnSparkles]);

  // Trigger dizzy every 4th prompt ("pas kebanyakan mikir dibuat ketika sudah 4 kali prompt"), else vary animations
  useEffect(() => {
    const prevEmotion = prevEmotionRef.current;
    prevEmotionRef.current = emotion;
    if (prevEmotion === "thinking" && emotion === "reading") {
      const count = thoughtCountRef.current;
      const isOverthinking = count > 0 && count % 4 === 0;
      const id = scheduleAuxTimer(() => {
        if (isOverthinking) {
          const phrase = DIZZY_PHRASES[Math.floor(Math.random() * DIZZY_PHRASES.length)];
          triggerJump("dizzy", phrase, true);
        } else {
          const pick =
            POST_THINK_NON_DIZZY[Math.max(0, count - 1) % POST_THINK_NON_DIZZY.length];
          triggerJump(pick.variant, pick.phrase, true);
        }
      }, 120);
      return () => clearTimeout(id);
    }
  }, [emotion, scheduleAuxTimer, triggerJump]);

  // Wake up if snoozing
  const wakeUp = useCallback(() => {
    lastActiveRef.current = Date.now();
    if (isSnoozing) {
      setIsSnoozing(false);
      setMood("surprised");
      showBubble("Hah?! Bangun! (*ﾟДﾟ*)", 1500);
      triggerJump("standard");
    }
  }, [isSnoozing, showBubble, triggerJump]);

  // Periodic Idle Routine Variety (cool, proud, peek, dance, laser, wink, curious, shy, heart, double, vibrate, sleep)
  useEffect(() => {
    const idleTimer = setInterval(() => {
      if (!onScreenRef.current || isJumpingRef.current || emotion === "thinking" || isListening) return;

      const idleDuration = Date.now() - lastActiveRef.current;
      
      if (idleDuration > 26000 && !isSnoozing) {
        setIsSnoozing(true);
        setMood("sleepy");
        return;
      }

      if (isSnoozing) return;

      const rand = Math.random();
      if (rand < 0.12) {
        triggerJump("double");
      } else if (rand < 0.24) {
        triggerJump("dance", "Santai dulu~ (~^_^)~");
      } else if (rand < 0.35) {
        triggerJump("cool", "Cool mode (⌐■_■)");
      } else if (rand < 0.45) {
        triggerJump("peek");
      } else if (rand < 0.55) {
        triggerJump("proud");
      } else if (rand < 0.65) {
        triggerMood("laser", 1700);
      } else if (rand < 0.75) {
        triggerMood("wink", 1400);
      } else if (rand < 0.84) {
        triggerMood("shy", 1500);
      } else if (rand < 0.92) {
        triggerMood("curious", 1600);
      } else {
        setMood("heart");
        spawnSparkles(["heart"], 1);
        scheduleAuxTimer(() => setMood("reading"), 1500);
      }
    }, 5200);

    return () => clearInterval(idleTimer);
  }, [triggerJump, triggerMood, emotion, isListening, isSnoozing, scheduleAuxTimer, spawnSparkles]);

  // Trigger celebratory jump ONLY once per false -> true transition of forceJump
  useEffect(() => {
    const wasForced = prevForceJumpRef.current;
    prevForceJumpRef.current = forceJump;
    if (forceJump && !wasForced) {
      const id = scheduleAuxTimer(() => {
        triggerJump("double", "Lagi mikir... (・_・)");
      }, 0);
      return () => clearTimeout(id);
    }
  }, [forceJump, triggerJump, scheduleAuxTimer]);

  // Single click handler cycling cleanly through diverse kaomoji + motion animations
  const handleClick = () => {
    wakeUp();
    const cycle = clickCycleRef.current % 9;
    clickCycleRef.current += 1;
    const phrase = CLICK_PHRASES[Math.floor(Math.random() * CLICK_PHRASES.length)];

    if (cycle === 1) {
      triggerJump("dance", "Joget dulu~ (~^_^)~");
    } else if (cycle === 2) {
      triggerJump("cool", "Mode santai (⌐■_■)");
    } else if (cycle === 3) {
      triggerJump("proud", "Beres! (•̀ᴗ•́)و");
    } else if (cycle === 4) {
      triggerJump("dizzy", DIZZY_PHRASES[Math.floor(Math.random() * DIZZY_PHRASES.length)]);
    } else if (cycle === 5) {
      triggerJump("shy", "Eh malu~ (/▽＼)");
    } else if (cycle === 6) {
      triggerMood("laser", 1600, "Memindai... (-_-)");
      spawnSparkles(["plus", "diamond"], 2);
    } else if (cycle === 7) {
      triggerJump("peek", "Ngintip dulu (・・ )");
    } else if (cycle === 8) {
      triggerJump("vibrate", "Siap banget! (>ᴗ<)");
    } else {
      triggerJump("standard", phrase);
    }
  };

  // Double click handler: celebratory 360 spin with vector heart eyes
  const handleDoubleClick = () => {
    wakeUp();
    triggerJump("spin", "Yaaay! (^▽^)/");
  };

  // Cursor Tracking
  useEffect(() => {
    const handlePointerMove = (e: MouseEvent | PointerEvent) => {
      wakeUp();
      if (!robotRef.current) return;
      const rect = robotRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;

      const dist = Math.hypot(dx, dy);
      const factor = Math.min(dist / 220, 1);
      const angle = Math.atan2(dy, dx);

      const maxRangeX = 7.5;
      const maxRangeY = 4.0;
      const textInfluence = textLength > 0 ? Math.sin(textLength * 0.45) * 1.8 : 0;

      const targetX = Math.cos(angle) * maxRangeX * factor + textInfluence;
      const targetY = Math.sin(angle) * maxRangeY * factor;

      setEyeOffset({
        x: Math.max(-8, Math.min(8, targetX)),
        y: Math.max(-4.5, Math.min(4.5, targetY)),
      });

      const maxTilt = 12;
      const winW = typeof window !== "undefined" ? window.innerWidth : 1200;
      const winH = typeof window !== "undefined" ? window.innerHeight : 800;
      const normDX = Math.max(-1, Math.min(1, dx / (winW * 0.4)));
      const normDY = Math.max(-1, Math.min(1, dy / (winH * 0.4)));

      setHeadTilt({
        rotateY: normDX * maxTilt,
        rotateX: -normDY * (maxTilt * 0.7),
        rotateZ: normDX * 3.5,
      });
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [textLength, wakeUp]);

  const getSideEarStyle = () => {
    if (isListening) {
      return "bg-red-500 shadow-[0_0_10px_#ef4444,0_0_18px_rgba(239,68,68,0.7)] animate-pulse";
    }
    if (emotion === "thinking") {
      return "bg-[rgb(var(--robot-eye))] shadow-[0_0_8px_rgb(var(--robot-eye))]";
    }
    if (mood === "dizzy") {
      return "bg-[rgb(var(--robot-eye))] shadow-[0_0_12px_rgb(var(--robot-eye)),0_0_20px_rgb(var(--robot-eye))] animate-pulse";
    }
    if (mood === "cool") {
      return "bg-[rgb(var(--robot-eye))] shadow-[0_0_10px_rgb(var(--robot-eye))]";
    }
    if (mood === "dance" || mood === "proud") {
      return "bg-[rgb(var(--robot-eye))] shadow-[0_0_12px_rgb(var(--robot-eye)),0_0_20px_rgb(var(--robot-eye))]";
    }
    if (mood === "laser" || mood === "vibrate") {
      return "bg-[rgb(var(--robot-eye))] shadow-[0_0_12px_rgb(var(--robot-eye)),0_0_18px_rgb(var(--robot-eye))]";
    }
    if (mood === "shy") {
      return "bg-pink-400 shadow-[0_0_10px_#f472b6]";
    }
    if (mood === "heart") {
      return "bg-rose-400 shadow-[0_0_12px_#fb7185,0_0_18px_#f43f5e]";
    }
    if (mood === "happy" || mood === "wink" || mood === "peek") {
      return "bg-[rgb(var(--robot-eye))] shadow-[0_0_12px_rgb(var(--robot-eye)),0_0_20px_rgb(var(--robot-eye))]";
    }
    if (mood === "sleepy") {
      return "bg-[rgb(var(--robot-eye)/0.5)] shadow-[0_0_6px_rgb(var(--robot-eye))]";
    }
    return "bg-[rgb(var(--robot-eye))] shadow-[0_0_8px_rgb(var(--robot-eye))]";
  };

  // Determine motion values for all body variants
  const getMotionAnimation = () => {
    if (!isJumping) {
      if (mood === "sleepy") {
        return {
          y: [0, 2, 0],
          scaleY: [1, 0.98, 1],
          rotate: [0, 2, 0],
        };
      }
      if (mood === "curious") {
        return {
          y: [0, -3, 0],
          rotate: [0, -10, 10, -5, 0],
          scaleY: 1,
        };
      }
      if (mood === "laser") {
        return {
          y: [0, -2, 0],
          x: [-2, 2, -2, 0],
          rotate: [0, -3, 3, 0],
        };
      }
      return {
        y: emotion === "thinking" ? [0, -5, 0] : [0, -2, 0],
        x: 0,
        scaleY: 1,
        scaleX: 1,
        rotate: 0,
      };
    }

    if (jumpVariant === "dizzy") {
      return {
        x: [0, -5, 5, -4, 4, -2, 2, 0],
        y: [0, 2, -4, 3, -3, 2, 0],
        rotate: [0, -11, 11, -9, 9, -5, 4, 0],
        scaleY: [1, 0.96, 1.04, 0.95, 1.03, 1],
      };
    }

    if (jumpVariant === "cool") {
      return {
        y: [0, -8, -4, -6, 0],
        rotate: [0, -4, 2, 0],
        scaleY: [1, 1.06, 0.98, 1],
      };
    }

    if (jumpVariant === "proud") {
      return {
        y: [0, 3, -15, -2, -10, 0],
        scaleY: [1, 0.88, 1.15, 0.95, 1.08, 1],
        rotate: [0, -2, 2, 0],
      };
    }

    if (jumpVariant === "peek") {
      return {
        y: [0, 8, 8, 5, 0],
        x: [0, -4, 4, 0],
        rotate: [0, -4, 4, 0],
      };
    }

    if (jumpVariant === "vibrate") {
      return {
        x: [0, -3, 3, -3, 3, -2, 2, 0],
        y: [0, -3, 0, -3, 0],
        scale: [1, 1.04, 1],
      };
    }

    if (jumpVariant === "dance") {
      return {
        y: [0, -14, -2, -16, -2, -10, 0],
        x: [0, -4, 0, 4, 0, -3, 0],
        rotate: [0, -8, 4, 8, -4, 6, 0],
        scaleY: [1, 1.15, 0.9, 1.18, 0.92, 1.08, 1],
        scaleX: [1, 0.9, 1.1, 0.88, 1.08, 0.95, 1],
      };
    }

    if (jumpVariant === "shy") {
      return {
        y: [0, 3, -2, 2, 0],
        rotate: [0, -6, 6, -4, 4, 0],
        scaleY: [1, 0.94, 1.02, 0.96, 1],
      };
    }

    if (jumpVariant === "double") {
      return {
        y: [0, 3, -16, 0, -12, 2, 0],
        scaleY: [1, 0.85, 1.2, 0.92, 1.15, 0.95, 1],
        scaleX: [1, 1.15, 0.88, 1.08, 0.9, 1.05, 1],
        rotate: [0, -3, 3, -2, 2, 0],
      };
    }

    if (jumpVariant === "spin") {
      return {
        y: [0, 4, -24, -28, 2, 0],
        rotateY: [0, 180, 360],
        scaleY: [1, 0.82, 1.22, 1.18, 0.92, 1],
        scaleX: [1, 1.18, 0.86, 0.9, 1.08, 1],
      };
    }

    if (jumpVariant === "tilt") {
      return {
        y: [0, -6, 0],
        rotate: [0, -14, 14, -8, 0],
        scaleY: [1, 1.08, 0.96, 1],
      };
    }

    // Standard high joyful hop
    return {
      y: [0, 4, -22, -26, 3, -4, 0],
      scaleY: [1, 0.82, 1.25, 1.2, 0.88, 1.05, 1],
      scaleX: [1, 1.18, 0.84, 0.88, 1.12, 0.98, 1],
      rotate: [0, -3, 3, -2, 1, 0],
    };
  };

  return (
    <div 
      ref={robotRef}
      data-robot-beta="true"
      data-robot-mood={mood}
      data-robot-emotion={emotion}
      data-thought-count={thoughtCount}
      className={`relative inline-flex flex-col items-center justify-center select-none ${className}`}
      style={{ perspective: 800 }}
    >
      {/* Cute Interactive Speech Bubble Pill (Text & Kaomoji Only, No Emoji) */}
      <AnimatePresence>
        {speechBubble && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.6 }}
            animate={{ opacity: 1, y: -26, scale: 1 }}
            exit={{ opacity: 0, y: -36, scale: 0.7 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className={`absolute -top-3 z-50 px-3 py-1 rounded-full text-white text-[11px] font-bold shadow-lg whitespace-nowrap pointer-events-none flex items-center gap-1.5 ${
              mood === "dizzy"
                ? "bg-[rgb(var(--accent-rgb))] shadow-[rgb(var(--accent-rgb)/0.3)]"
                : mood === "cool"
                ? "bg-[rgb(var(--accent-rgb))] shadow-[rgb(var(--accent-rgb)/0.3)]"
                : mood === "shy"
                ? "bg-pink-600 shadow-pink-600/25"
                : "bg-[rgb(var(--accent-rgb))] shadow-[rgb(var(--accent-rgb)/0.25)]"
            }`}
          >
            <span>{speechBubble}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Orbiting Dizzy Halo Markers ("Kebanyakan mikir / Pusing") */}
      <AnimatePresence>
        {mood === "dizzy" && onScreen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            className="absolute -top-2 z-40 pointer-events-none flex items-center justify-center"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
              className="relative w-16 h-6 flex items-center justify-between text-xs font-mono font-bold"
            >
              <span className="text-[rgb(var(--accent-rgb))] drop-shadow-[0_0_6px_rgb(var(--accent-rgb))]">*</span>
              <span className="text-[rgb(var(--accent-rgb))] drop-shadow-[0_0_6px_rgb(var(--accent-rgb))] -mt-3">@</span>
              <span className="text-[rgb(var(--accent-rgb))] drop-shadow-[0_0_6px_rgb(var(--accent-rgb))]">+</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Snooze Zzz */}
      <AnimatePresence>
        {isSnoozing && onScreen && (
          <motion.div
            initial={{ opacity: 0, y: 0, x: 12 }}
            animate={{ opacity: [0, 1, 0], y: -34, x: [12, 22, 16] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
            className="absolute -top-1 right-2 z-40 pointer-events-none text-[rgb(var(--accent-rgb))] text-xs font-mono font-bold"
          >
            Zzz...
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Crisp SVG Vector Sparkles / Shapes (No Emoji Icons) */}
      <AnimatePresence>
        {sparkles.map((s) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 1, y: 0, x: s.x, scale: 0.6 }}
            animate={{ opacity: 0, y: -45, scale: 1.35 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            className={`absolute top-0 z-40 pointer-events-none font-bold drop-shadow-md ${
              s.shape === "heart"
                ? "text-rose-400 drop-shadow-[0_0_8px_#f43f5e]"
                : s.shape === "spiral"
                ? "text-[rgb(var(--accent-rgb))] drop-shadow-[0_0_8px_rgb(var(--accent-rgb))]"
                : "text-[rgb(var(--accent-rgb))]"
            }`}
          >
            <VectorSparkleGlyph shape={s.shape} />
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Main Body with Physics, Bounce & Hover reactions */}
      <motion.div 
        onClick={handleClick}
        onDoubleClick={handleDoubleClick}
        whileHover={{ scale: 1.06, cursor: "pointer" }}
        whileTap={{ scale: 0.93 }}
        title="Klik untuk ganti ekspresi lucu (joget/cool/pusing/malu/scan/ngintip), klik 2x untuk 360 spin!"
        className="relative flex flex-col items-center justify-center cursor-pointer px-2.5 pt-2 group"
        animate={onScreen ? getMotionAnimation() : { y: 0, scaleY: 1 }}
        transition={
          !onScreen
            ? { duration: 0 }
            : isJumping
            ? {
                duration:
                  jumpVariant === "dizzy"
                    ? 2.5
                    : jumpVariant === "dance"
                    ? 1.45
                    : jumpVariant === "cool"
                    ? 1.55
                    : jumpVariant === "proud"
                    ? 1.05
                    : jumpVariant === "peek"
                    ? 1.35
                    : jumpVariant === "vibrate"
                    ? 0.85
                    : jumpVariant === "double"
                    ? 0.86
                    : jumpVariant === "spin"
                    ? 0.78
                    : 0.65,
                ease: "easeInOut",
              }
            : {
                y: { duration: mood === "sleepy" ? 3.0 : 2.2, repeat: Infinity, ease: "easeInOut" },
                scaleY: { duration: 3.0, repeat: Infinity, ease: "easeInOut" },
              }
        }
      >
        {/* Antennas with reactive wiggle */}
        <div className="relative w-20 flex justify-between px-2 -mb-2 z-0">
          <motion.div 
            animate={{ 
              rotate:
                mood === "dizzy"
                  ? [-18, 18, -14, 14, 0]
                  : mood === "dance" || mood === "proud"
                  ? [-14, 14, -14, 0]
                  : mood === "vibrate"
                  ? [-8, 8, -8, 8, 0]
                  : isJumping
                  ? [-8, 8, -4, 0]
                  : mood === "wink"
                  ? [-10, 0]
                  : 0,
            }}
            transition={{ duration: mood === "dizzy" || mood === "dance" ? 0.6 : 0.35 }}
            className="w-3.5 h-4 bg-zinc-300 dark:bg-[#17171b] border-2 border-black/10 dark:border-white/15 rounded-tl-xl shadow-xs" 
          />
          <motion.div 
            animate={{ 
              rotate:
                mood === "dizzy"
                  ? [18, -18, 14, -14, 0]
                  : mood === "dance" || mood === "proud"
                  ? [14, -14, 14, 0]
                  : mood === "vibrate"
                  ? [8, -8, 8, -8, 0]
                  : isJumping
                  ? [8, -8, 4, 0]
                  : mood === "wink"
                  ? [12, 0]
                  : 0,
            }}
            transition={{ duration: mood === "dizzy" || mood === "dance" ? 0.6 : 0.35 }}
            className="w-3.5 h-4 bg-zinc-300 dark:bg-[#17171b] border-2 border-black/10 dark:border-white/15 rounded-tr-xl shadow-xs" 
          />
        </div>

        {/* 3D Tilted Head following Cursor */}
        <motion.div 
          className="relative flex items-center justify-center"
          animate={{
            rotateX: headTilt.rotateX,
            rotateY: headTilt.rotateY,
            rotateZ: mood === "dizzy" ? headTilt.rotateZ * 1.4 : headTilt.rotateZ,
          }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 24,
          }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Side Ears / LED Indicators */}
          <div className={`absolute -left-1.5 w-1 h-5 rounded-l-xs transition-all duration-300 ${getSideEarStyle()}`} />
          <div className={`absolute -right-1.5 w-1 h-5 rounded-r-xs transition-all duration-300 ${getSideEarStyle()}`} />

          {/* Head Chassis */}
          <div className="z-10 w-22 h-15 rounded-xl bg-zinc-100 dark:bg-[#17171b] border-2 border-black/10 dark:border-white/15 flex items-center justify-center p-1.5 shadow-[0_3px_10px_rgba(0,0,0,0.05)] dark:shadow-[0_3px_12px_rgba(0,0,0,0.3)] group-hover:border-[rgb(var(--accent-rgb)/0.4)] transition-colors">
            
            {/* Dark Visor Screen */}
            <div className="relative w-full h-full bg-zinc-950 rounded-lg flex items-center justify-center gap-3.5 overflow-hidden shadow-[inset_0_2px_5px_rgba(0,0,0,0.95)]">
              
              {/* Sliding Cool Pixel Sunglasses Overlay (⌐■_■) */}
              {mood === "cool" && (
                <motion.div
                  initial={{ y: -22, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 360, damping: 22 }}
                  className="absolute inset-x-1.5 top-2 h-4.5 z-20 flex items-center justify-center pointer-events-none"
                >
                  <div className="w-6 h-3.5 rounded-sm bg-zinc-950 border border-[rgb(var(--robot-eye)/0.8)] shadow-[0_0_8px_rgb(var(--robot-eye)/0.5)] relative overflow-hidden">
                    <div className="absolute top-0.5 left-1 w-2 h-0.5 bg-white/70 rotate-[-25deg]" />
                  </div>
                  <div className="w-2 h-0.5 bg-[rgb(var(--robot-eye)/0.8)] -mt-1.5" />
                  <div className="w-6 h-3.5 rounded-sm bg-zinc-950 border border-[rgb(var(--robot-eye)/0.8)] shadow-[0_0_8px_rgb(var(--robot-eye)/0.5)] relative overflow-hidden">
                    <div className="absolute top-0.5 left-1 w-2 h-0.5 bg-white/70 rotate-[-25deg]" />
                  </div>
                </motion.div>
              )}

              {/* Laser Scanner Sweep Beam */}
              {mood === "laser" && (
                <motion.div
                  initial={{ x: -38 }}
                  animate={{ x: [-38, 38, -38] }}
                  transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-y-0 w-2 bg-gradient-to-r from-transparent via-[rgb(var(--robot-eye)/0.75)] to-transparent blur-[1px] z-10 pointer-events-none"
                />
              )}

              {/* Cute Blushing Cheeks for Shy / Heart / Proud Moods */}
              {(mood === "shy" || mood === "heart" || mood === "proud") && (
                <>
                  <div className="absolute bottom-1.5 left-2 w-2.5 h-1.5 rounded-full bg-pink-500/75 blur-[1px] z-10 pointer-events-none" />
                  <div className="absolute bottom-1.5 right-2 w-2.5 h-1.5 rounded-full bg-pink-500/75 blur-[1px] z-10 pointer-events-none" />
                </>
              )}

              {/* Dual Glowing Eye LEDs with rich expressions */}
              <div className="relative z-10 flex items-center justify-center gap-3.5">
                <EyeLED 
                  emotion={emotion} 
                  isBlinking={isBlinking} 
                  offsetX={eyeOffset.x} 
                  offsetY={eyeOffset.y}
                  mood={onScreen ? mood : "reading"}
                  isLeftEye={true}
                />
                <EyeLED 
                  emotion={emotion} 
                  isBlinking={isBlinking} 
                  offsetX={eyeOffset.x} 
                  offsetY={eyeOffset.y}
                  mood={onScreen ? mood : "reading"}
                  isLeftEye={false}
                />
              </div>

              {/* CRT Scanline Overlay */}
              <div 
                className="absolute inset-0 pointer-events-none z-20"
                style={{
                  backgroundImage: "linear-gradient(rgba(0, 0, 0, 0) 50%, rgba(0, 0, 0, 0.72) 50%)",
                  backgroundSize: "100% 4px",
                }}
              />

              {/* Visor Glare / Vignette */}
              <div className="absolute inset-0 pointer-events-none z-20 shadow-[inset_0_0_8px_rgba(0,0,0,0.9)]" />
            </div>

          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export function EyeLED({ 
  emotion, 
  isBlinking, 
  offsetX,
  offsetY = 0,
  mood = "reading",
  isLeftEye = false,
}: { 
  emotion: RobotEmotion; 
  isBlinking: boolean; 
  offsetX: number; 
  offsetY?: number;
  mood?: RobotMood;
  isLeftEye?: boolean;
}) {
  const isThinking = emotion === "thinking";

  // 0. Dizzy Swirling Spiral Eyes @_@ ("Kebanyakan mikir / pusing")
  if (mood === "dizzy") {
    return (
      <motion.div
        className="w-4 h-4 flex items-center justify-center text-[rgb(var(--robot-eye))] drop-shadow-[0_0_8px_rgb(var(--robot-eye))]"
        animate={{ rotate: isLeftEye ? 360 : -360 }}
        transition={{ duration: 0.7, repeat: Infinity, ease: "linear" }}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 12c0-1.1.9-2 2-2 1.7 0 3 1.3 3 3 0 2.8-2.2 5-5 5-3.9 0-7-3.1-7-7 0-5 4-9 9-9"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>
    );
  }

  // 0a. Cool / Confident Neon Eyes behind visor shades
  if (mood === "cool") {
    return (
      <div className="w-2.5 h-2.5 rounded-xs bg-[rgb(var(--robot-eye)/0.9)] shadow-[0_0_8px_rgb(var(--robot-eye))]" />
    );
  }

  // 0b. Proud / Happy Cheer Eyes ^ ^
  if (mood === "proud") {
    return (
      <motion.div
        className="w-3.5 h-3 flex items-center justify-center text-[rgb(var(--robot-eye))] drop-shadow-[0_0_8px_rgb(var(--robot-eye))]"
        animate={{ y: [-1, -2.5, -1], scale: [0.95, 1.15, 1] }}
        transition={{ duration: 0.45, repeat: Infinity }}
      >
        <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
          <path d="M2 8L7 2L12 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.div>
    );
  }

  // 0c. Peeking Dot Eyes (・・)
  if (mood === "peek") {
    return (
      <motion.div
        className="w-2.5 h-3.5 rounded-full bg-[rgb(var(--robot-eye))] shadow-[0_0_10px_rgb(var(--robot-eye))]"
        animate={{ x: [-4, 4, -4], y: [2, 2, 2] }}
        transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
      />
    );
  }

  // 0d. Electric Vibrate / Hype Eyes
  if (mood === "vibrate") {
    return (
      <motion.div
        className="w-3 h-3 rounded-xs bg-[rgb(var(--robot-eye))] shadow-[0_0_12px_rgb(var(--robot-eye))]"
        animate={{ scale: [1, 1.35, 0.85, 1.25, 1] }}
        transition={{ duration: 0.25, repeat: Infinity }}
      />
    );
  }

  // 0e. Party / Dance Star Eyes
  if (mood === "dance") {
    return (
      <motion.div
        className="w-3.5 h-3.5 flex items-center justify-center text-[rgb(var(--robot-eye))] drop-shadow-[0_0_8px_rgb(var(--robot-eye))]"
        animate={{ scale: [0.85, 1.2, 0.9, 1.15], rotate: isLeftEye ? [-10, 10, -10] : [10, -10, 10] }}
        transition={{ duration: 0.55, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
        </svg>
      </motion.div>
    );
  }

  // 0f. Laser Scan Focused Cyan Eyes
  if (mood === "laser") {
    return (
      <motion.div
        className="w-3.5 h-1.5 rounded-full bg-[rgb(var(--robot-eye))] shadow-[0_0_10px_rgb(var(--robot-eye)),0_0_18px_rgb(var(--robot-eye)/0.65)]"
        animate={{ x: [-2, 2, -2], scaleX: [1, 1.18, 1] }}
        transition={{ duration: 0.7, repeat: Infinity, ease: "easeInOut" }}
      />
    );
  }

  // 0d. Shy Bashful Eyes >_<
  if (mood === "shy") {
    return (
      <motion.div
        className="w-3.5 h-3 flex items-center justify-center text-pink-300 drop-shadow-[0_0_8px_#f472b6]"
        animate={{ y: [0, 1, 0] }}
        transition={{ duration: 0.4, repeat: Infinity }}
      >
        <svg width="13" height="10" viewBox="0 0 14 10" fill="none">
          {isLeftEye ? (
            <path d="M2 2L11 5L2 8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          ) : (
            <path d="M12 2L3 5L12 8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          )}
        </svg>
      </motion.div>
    );
  }

  // 1. Heart Eyes ♥_♥
  if (mood === "heart") {
    return (
      <motion.div
        className="w-3.5 h-3 flex items-center justify-center text-rose-400 drop-shadow-[0_0_8px_#f43f5e]"
        initial={{ scale: 0.7 }}
        animate={{ scale: [0.7, 1.25, 1], y: [-1, -2, -1] }}
        transition={{ duration: 0.3 }}
      >
        <svg width="14" height="12" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </motion.div>
    );
  }

  // 2. Playful Wink (Left eye winks, Right eye smiles)
  if (mood === "wink") {
    if (isLeftEye) {
      return (
        <motion.div 
          className="w-3.5 h-1 rounded-xs bg-[rgb(var(--robot-eye))] shadow-[0_0_8px_rgb(var(--robot-eye))]"
          initial={{ scaleX: 0.5 }}
          animate={{ scaleX: [0.5, 1.1, 1] }}
          transition={{ duration: 0.2 }}
        />
      );
    }
    return (
      <motion.div
        className="w-3.5 h-3 flex items-center justify-center text-[rgb(var(--robot-eye))] drop-shadow-[0_0_8px_rgb(var(--robot-eye))]"
        animate={{ scale: [0.9, 1.2, 1] }}
        transition={{ duration: 0.2 }}
      >
        <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
          <path d="M2 8C3.5 3 6.5 2 7 2C7.5 2 10.5 3 12 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </motion.div>
    );
  }

  // 3. Cute Happy Eyes ^_^
  if (mood === "happy") {
    return (
      <motion.div
        className="w-3.5 h-3 flex items-center justify-center text-[rgb(var(--robot-eye))] drop-shadow-[0_0_8px_rgb(var(--robot-eye))]"
        initial={{ scale: 0.8 }}
        animate={{ scale: [0.8, 1.25, 1], y: [-1, -2, -1] }}
        transition={{ duration: 0.3 }}
      >
        <svg width="14" height="10" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M2 8C3.5 3 6.5 2 7 2C7.5 2 10.5 3 12 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </motion.div>
    );
  }

  // 4. Surprised / Excited wide eyes O_O
  if (mood === "surprised") {
    return (
      <motion.div
        className="w-3.5 h-3.5 rounded-full border-2 border-[rgb(var(--robot-eye))] bg-[rgb(var(--robot-eye)/0.25)] shadow-[0_0_10px_rgb(var(--robot-eye))]"
        animate={{ scale: [0.8, 1.25, 1] }}
        transition={{ duration: 0.25 }}
      />
    );
  }

  // 5. Curious Eyes (Left eye arched higher)
  if (mood === "curious") {
    return (
      <motion.div
        className="w-2.5 h-4.5 rounded-xs bg-[rgb(var(--robot-eye))] shadow-[0_0_10px_rgb(var(--robot-eye))]"
        animate={{ 
          x: offsetX, 
          y: isLeftEye ? offsetY - 1.5 : offsetY + 0.5,
          scaleY: isLeftEye ? 1.15 : 0.85
        }}
        transition={{ type: "spring", stiffness: 350, damping: 24 }}
      />
    );
  }

  // 6. Sleepy / Snooze Eyes - -
  if (mood === "sleepy") {
    return (
      <motion.div
        className="w-3.5 h-1 rounded-xs bg-[rgb(var(--robot-eye)/0.7)] shadow-[0_0_6px_rgb(var(--robot-eye))]"
        animate={{ scaleX: [1, 0.85, 1], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      />
    );
  }

  // 7. Blinking line with current X, Y position
  if (isBlinking && !isThinking) {
    return (
      <motion.div 
        className="w-2.5 h-1 rounded-xs bg-[rgb(var(--robot-eye))] shadow-[0_0_6px_rgb(var(--robot-eye))]"
        animate={{ x: offsetX, y: offsetY }}
        transition={{ type: "spring", stiffness: 450, damping: 28 }}
      />
    );
  }

  // 8. Thinking emotion in amber
  if (isThinking) {
    return (
      <motion.div
        className="w-2.5 h-3.5 rounded-xs bg-[rgb(var(--robot-eye))] shadow-[0_0_10px_rgb(var(--robot-eye)),0_0_18px_rgb(var(--robot-eye)/0.4)]"
        animate={{ 
          x: offsetX * 0.65, 
          y: offsetY * 0.65,
        }}
        transition={{ type: "spring", stiffness: 350, damping: 25 }}
      />
    );
  }

  // 9. Default Reading / Tracking eye in the glow of the song
  return (
    <motion.div
      className="w-2.5 h-4.5 rounded-xs bg-[rgb(var(--robot-eye))] shadow-[0_0_12px_rgb(var(--robot-eye)),0_0_20px_rgb(var(--robot-eye)/0.45)]"
      animate={{ x: offsetX, y: offsetY }}
      transition={{ type: "spring", stiffness: 420, damping: 26 }}
    />
  );
}

export function AiMascotInput({
  onSubmit,
  isProcessing: controlledProcessing,
  value: controlledValue,
  onChange: onControlledChange,
  disabled = false,
  placeholder = "How can I help you today? Type or speak...",
  title = "How can I help you today?",
  subtitle = "Type a prompt or query to get started",
  showWelcome = true,
  alwaysShowRobot,
  onCancel,
  models = DEFAULT_AI_MODELS,
  defaultModelId = "gpt-5",
  enableVoice = true,
  enableWebSearch = true,
  enableAttachments = true,
  className = "",
  containerClassName = "",
}: AiMascotInputProps) {
  const [internalPrompt, setInternalPrompt] = useState("");
  const [internalSending, setInternalSending] = useState(false);
  const [useWebSearch, setUseWebSearch] = useState(false);
  
  const isControlledValue = controlledValue !== undefined;
  const promptText = isControlledValue ? controlledValue : internalPrompt;

  const handlePromptChange = (val: string) => {
    if (onControlledChange) onControlledChange(val);
    if (!isControlledValue) setInternalPrompt(val);
  };

  const initialModel = models.find(m => m.id === defaultModelId) || models[0] || DEFAULT_AI_MODELS[0];
  const [selectedModel, setSelectedModel] = useState<AIModel>(initialModel);
  const [modelEfforts, setModelEfforts] = useState<Record<string, string>>(() => {
    const initialMap: Record<string, string> = {};
    models.forEach(m => {
      initialMap[m.id] = m.defaultLevel;
    });
    return initialMap;
  });

  const [isModelMenuOpen, setIsModelMenuOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [attachedFile, setAttachedFile] = useState<AttachedFile | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const modelMenuRef = useRef<HTMLDivElement>(null);
  const sendTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const recognitionRef = useRef<ISpeechRecognitionInstance | null>(null);
  const isListeningRef = useRef(false);
  const hasReceivedSpeechRef = useRef(false);
  const basePromptRef = useRef("");
  const simIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const isSending = controlledProcessing !== undefined ? controlledProcessing : internalSending;

    const stopListening = () => {
    isListeningRef.current = false;
    setIsListening(false);
    if (simIntervalRef.current) {
      clearInterval(simIntervalRef.current);
      simIntervalRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
              }
      recognitionRef.current = null;
    }
  };

    useEffect(() => {
    return () => {
      if (sendTimeoutRef.current) {
        clearTimeout(sendTimeoutRef.current);
      }
      isListeningRef.current = false;
      if (simIntervalRef.current) {
        clearInterval(simIntervalRef.current);
        simIntervalRef.current = null;
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // Ignore stop errors on unmount
        }
        recognitionRef.current = null;
      }
    };
  }, []);

    useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (modelMenuRef.current && !modelMenuRef.current.contains(e.target as Node)) {
        setIsModelMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsModelMenuOpen(false);
      }
    };
    if (isModelMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModelMenuOpen]);

    useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      const scrollH = textareaRef.current.scrollHeight;
      const newHeight = Math.max(54, Math.min(scrollH, 260));
      textareaRef.current.style.height = `${newHeight}px`;
    }
  }, [promptText]);

    const runSimulatedSpeech = () => {
    if (disabled) return;
    if (simIntervalRef.current) {
      clearInterval(simIntervalRef.current);
      simIntervalRef.current = null;
    }

    setIsListening(true);
    isListeningRef.current = true;

    const sampleSentences = [
      "Can you explain how this robot mascot follows the text in real-time?",
      "Design a modern UI with glassmorphism effects and smooth micro-interactions.",
      "Build an intelligent minimal assistant for the hero section.",
      "What are the best architectural patterns for Next.js and Tailwind CSS?",
    ];
    const sentence = sampleSentences[Math.floor(Math.random() * sampleSentences.length)];
    const words = sentence.split(" ");
    let currentIdx = 0;

    const baseText = promptText ? promptText.trim() + " " : "";

    simIntervalRef.current = setInterval(() => {
      if (!isListeningRef.current || currentIdx >= words.length) {
        if (simIntervalRef.current) {
          clearInterval(simIntervalRef.current);
          simIntervalRef.current = null;
        }
        setIsListening(false);
        isListeningRef.current = false;
        return;
      }
      currentIdx++;
      const currentText = words.slice(0, currentIdx).join(" ");
      handlePromptChange(baseText + currentText);
    }, 220);
  };

    const startListening = () => {
    if (disabled) return;
    hasReceivedSpeechRef.current = false;

    const windowWithSpeech = typeof window !== "undefined" ? (window as unknown as {
      SpeechRecognition?: SpeechRecognitionConstructor;
      webkitSpeechRecognition?: SpeechRecognitionConstructor;
    }) : {};

    const SpeechRecognitionClass = 
      windowWithSpeech.SpeechRecognition || 
      windowWithSpeech.webkitSpeechRecognition;

    if (!SpeechRecognitionClass) {
      runSimulatedSpeech();
      return;
    }

    setIsListening(true);
    isListeningRef.current = true;
    basePromptRef.current = promptText ? promptText.trim() + " " : "";

    try {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
        recognitionRef.current = null;
      }

      const recognition = new SpeechRecognitionClass();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = typeof navigator !== "undefined" && navigator.language ? navigator.language : "en-US";

      recognition.onstart = () => {
        setIsListening(true);
        isListeningRef.current = true;
      };

      recognition.onresult = (event: ISpeechRecognitionEvent) => {
        hasReceivedSpeechRef.current = true;
        let transcript = "";
        for (let i = 0; i < event.results.length; i++) {
          const item = event.results[i];
          if (item && item[0]) {
            transcript += item[0].transcript;
          }
        }
        if (transcript) {
          handlePromptChange(basePromptRef.current + transcript);
        }
      };

      recognition.onerror = (event: { error: string }) => {
        if (event.error === "no-speech") return;
        if (!hasReceivedSpeechRef.current) {
          try {
            recognition.stop();
          } catch {}
          recognitionRef.current = null;
          runSimulatedSpeech();
        } else {
          stopListening();
        }
      };

      recognition.onend = () => {
        if (isListeningRef.current) {
          stopListening();
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      runSimulatedSpeech();
    }
  };

  const toggleListening = () => {
    if (disabled) return;
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;
    const file = e.target.files?.[0];
    if (file) {
      setAttachedFile({
        name: file.name,
        isImage: file.type.startsWith("image/"),
        file,
      });
    }
    e.target.value = "";
  };

    const isTyping = promptText.length > 0 || attachedFile !== null || isListening || isSending;
  const showRobotOnInput = alwaysShowRobot !== undefined ? alwaysShowRobot : (!showWelcome || isTyping);
  const currentEmotion: RobotEmotion = isSending ? "thinking" : "reading";

  const currentEffortId = modelEfforts[selectedModel.id] || selectedModel.defaultLevel;
  const currentEffortObj = selectedModel.levels.find(l => l.id === currentEffortId) || selectedModel.levels[0];

  const handleSelectEffort = (levelId: string) => {
    setModelEfforts(prev => ({
      ...prev,
      [selectedModel.id]: levelId,
    }));
  };

    const handleSend = async () => {
    if (disabled || (!promptText.trim() && !attachedFile) || isSending) return;
    stopListening();

    const submitData: ChatSubmitData = {
      prompt: promptText.trim(),
      model: selectedModel,
      effort: currentEffortId,
      useWebSearch,
      attachedFile,
    };

    if (onSubmit) {
            setInternalSending(true);
      try {
        await onSubmit(submitData);
      } finally {
        setInternalSending(false);
        if (!isControlledValue) setInternalPrompt("");
        setAttachedFile(null);
      }
    } else {
            setInternalSending(true);
      const multiplier = currentEffortObj?.multiplier || 2.8;
      const baseDuration = Math.round(multiplier * 1000);
      const finalDuration = useWebSearch ? baseDuration + 900 : baseDuration;

      sendTimeoutRef.current = setTimeout(() => {
        setInternalSending(false);
        if (!isControlledValue) setInternalPrompt("");
        setAttachedFile(null);
        sendTimeoutRef.current = null;
      }, finalDuration);
    }
  };

  const handleCancel = () => {
    stopListening();
    if (sendTimeoutRef.current) {
      clearTimeout(sendTimeoutRef.current);
      sendTimeoutRef.current = null;
    }
    setInternalSending(false);
    if (onCancel) {
      onCancel();
    }
  };

  return (
    <div className={`relative w-full flex flex-col items-center ${containerClassName}`}>
      
      {showWelcome && !isTyping && (
        <motion.div
          key="welcome-header"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mb-3.5 sm:mb-4 flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-3.5 sm:gap-4.5 text-center sm:text-left select-none w-full"
        >
          <motion.div
            layoutId="robot-mascot-container"
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="shrink-0"
          >
            <RobotBeta 
              emotion="reading" 
              textLength={0} 
              isListening={isListening} 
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

      <motion.div 
        className="relative w-full"
        animate={{ paddingTop: showRobotOnInput && (!showWelcome || isTyping) ? 72 : 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
      >
        {showRobotOnInput && (!showWelcome || isTyping) && (
          <motion.div
            layoutId="robot-mascot-container"
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="absolute top-1 right-4 sm:right-6 z-20 pointer-events-auto"
          >
            <RobotBeta 
              emotion={currentEmotion} 
              textLength={promptText.length} 
              isListening={isListening}
              forceJump={isSending}
            />
          </motion.div>
        )}

        <div className={`relative z-10 w-full p-4 sm:p-5 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.06)] dark:shadow-[0_25px_60px_rgba(0,0,0,0.5)] transition-all duration-300 focus-within:border-zinc-400 dark:focus-within:border-white/25 focus-within:shadow-[0_25px_60px_rgba(0,0,0,0.08)] ${disabled ? "opacity-60 cursor-not-allowed" : ""} ${className}`}>
          
          {attachedFile && (
            <div className="flex items-center gap-2 mb-2 p-1.5 px-3 rounded-xl bg-zinc-100 dark:bg-white/10 w-fit text-xs font-medium text-zinc-800 dark:text-zinc-200">
              {attachedFile.isImage ? (
                <PiImageBold className="text-cyan-500" size={15} />
              ) : (
                <PiFileBold className="text-blue-500" size={15} />
              )}
              <span className="truncate max-w-40">{attachedFile.name}</span>
              <button
                type="button"
                onClick={() => setAttachedFile(null)}
                disabled={disabled}
                aria-label="Remove attachment"
                className="p-0.5 hover:text-red-500 rounded-full transition-colors cursor-pointer ml-1"
              >
                <PiXBold size={12} />
              </button>
            </div>
          )}

          <div className="relative w-full">
            <textarea
              ref={textareaRef}
              value={promptText}
              onChange={(e) => handlePromptChange(e.target.value)}
              disabled={disabled}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder={
                isListening 
                  ? "Listening to your voice... Speak your mind" 
                  : isSending 
                  ? (useWebSearch ? "Searching the web and processing..." : "Thinking response...") 
                  : placeholder
              }
              className="w-full bg-transparent resize-none outline-none focus:outline-none font-medium text-base text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 leading-relaxed max-h-64 overflow-y-auto transition-[height] duration-150"
              style={{ minHeight: "54px" }}
            />
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center justify-between pt-3 border-t border-zinc-200/70 dark:border-white/5 gap-2 min-w-0">
            
            <div className="flex items-center gap-1.5 sm:gap-2 relative min-w-0 flex-wrap sm:flex-nowrap">
              
              <div ref={modelMenuRef} className="relative shrink-0">
                <button
                  type="button"
                  onClick={() => setIsModelMenuOpen(prev => !prev)}
                  disabled={disabled}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200/70 dark:hover:bg-white/10 text-xs font-semibold text-zinc-900 dark:text-zinc-100 transition-all cursor-pointer shrink-0 whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <selectedModel.icon size={14} className={`${selectedModel.badgeColor} shrink-0`} />
                  <span className="truncate max-w-22.5 sm:max-w-32.5 whitespace-nowrap">{selectedModel.name}</span>
                  
                  <span className="px-1.5 py-0.5 rounded-md text-[9px] font-mono uppercase font-bold tracking-wider bg-zinc-200/70 dark:bg-white/10 text-zinc-700 dark:text-zinc-300 shrink-0 whitespace-nowrap">
                    {currentEffortObj.label}
                  </span>

                  <PiCaretDownBold size={11} className={`text-zinc-500 dark:text-zinc-400 transition-transform shrink-0 ${isModelMenuOpen ? "rotate-180" : ""}`} />
                </button>

                <AnimatePresence>
                  {isModelMenuOpen && !disabled && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute bottom-full mb-2 left-0 z-30 w-68 sm:w-76 p-2.5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 shadow-[0_15px_40px_rgba(0,0,0,0.12)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
                    >
                      <div className="px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-bold flex items-center justify-between">
                        <span>AI Models</span>
                        <span className="text-[9px] font-mono opacity-80">2026</span>
                      </div>
                      <div className="space-y-0.5">
                        {models.map((model) => {
                          const isSelected = selectedModel.id === model.id;
                          const Icon = model.icon;
                          const modelEffort = modelEfforts[model.id] || model.defaultLevel;
                          return (
                            <button
                              key={model.id}
                              type="button"
                              onClick={() => {
                                setSelectedModel(model);
                              }}
                              className={`w-full flex items-center justify-between p-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                                isSelected
                                  ? "bg-zinc-100 dark:bg-white/10 text-zinc-950 dark:text-white font-semibold"
                                  : "hover:bg-zinc-100/70 dark:hover:bg-white/5 text-zinc-700 dark:text-zinc-300"
                              }`}
                            >
                              <div className="flex items-center gap-2.5">
                                <Icon size={16} className={model.badgeColor} />
                                <div className="text-left">
                                  <div className="leading-tight flex items-center gap-1.5">
                                    <span className="font-semibold">{model.name}</span>
                                    {model.tag && (
                                      <span className="text-[9px] px-1 py-0.5 rounded bg-zinc-200/70 dark:bg-white/10 text-zinc-600 dark:text-zinc-300 font-mono">
                                        {model.tag}
                                      </span>
                                    )}
                                  </div>
                                  <div className="text-[10px] text-zinc-500 dark:text-zinc-400 font-mono">
                                    {model.provider} · {modelEffort.toUpperCase()}
                                  </div>
                                </div>
                              </div>
                              {isSelected && <PiCheckBold size={13} className="text-emerald-500" />}
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-2.5 pt-2.5 border-t border-zinc-200 dark:border-white/10">
                        <div className="px-2 pb-1.5 flex items-center justify-between">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-bold">
                            {selectedModel.reasoningTitle}
                          </span>
                          <span className="text-[10px] font-mono uppercase font-bold text-zinc-800 dark:text-zinc-200">
                            {currentEffortObj.label}
                          </span>
                        </div>

                        <div
                          className="grid gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-white/5"
                          style={{
                            gridTemplateColumns: `repeat(${selectedModel.levels.length}, minmax(0, 1fr))`,
                          }}
                        >
                          {selectedModel.levels.map((lvl) => {
                            const isActive = currentEffortId === lvl.id;
                            return (
                              <button
                                key={lvl.id}
                                type="button"
                                onClick={() => handleSelectEffort(lvl.id)}
                                className={`py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer text-center ${
                                  isActive
                                    ? "bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs border border-zinc-200 dark:border-white/10"
                                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200/50 dark:hover:bg-white/5"
                                }`}
                              >
                                <span>{lvl.label}</span>
                              </button>
                            );
                          })}
                        </div>

                        <div className="px-2 pt-1.5 text-[10px] text-zinc-600 dark:text-zinc-400 leading-tight">
                          {currentEffortObj.desc}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {enableAttachments && (
                <>
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileChange} 
                    disabled={disabled}
                    className="hidden" 
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={disabled}
                    title="Attach photos or files"
                    className="p-2 rounded-xl text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/5 transition-all cursor-pointer shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <PiPaperclipBold size={16} />
                  </button>
                </>
              )}

              {enableWebSearch && (
                <button
                  type="button"
                  onClick={() => setUseWebSearch(prev => !prev)}
                  disabled={disabled}
                  title={useWebSearch ? "Web search enabled" : "Enable live web search"}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs transition-all cursor-pointer shrink-0 whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed ${
                    useWebSearch
                      ? "bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 font-semibold border border-emerald-500/30 dark:border-emerald-500/40"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/5 font-medium"
                  }`}
                >
                  <PiGlobeBold size={15} className={`shrink-0 ${useWebSearch ? "text-emerald-700 dark:text-emerald-400" : ""}`} />
                  <span className="whitespace-nowrap">
                    {useWebSearch ? "Search active" : "Search"}
                  </span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              
              <AnimatePresence>
                {isListening && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.85, x: 6 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.85, x: 6 }}
                    transition={{ duration: 0.18 }}
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-red-500/10 border border-red-500/25 shadow-[0_0_12px_rgba(239,68,68,0.25)] shrink-0 h-8"
                    title="Voice dictation active"
                  >
                    {[
                      { min: 4, max: 13, duration: 0.45 },
                      { min: 6, max: 18, duration: 0.55 },
                      { min: 8, max: 22, duration: 0.38 },
                      { min: 5, max: 16, duration: 0.5 },
                      { min: 4, max: 11, duration: 0.42 },
                    ].map((bar, i) => (
                      <motion.span
                        key={i}
                        className="w-1 bg-red-500 rounded-full"
                        animate={{
                          height: [`${bar.min}px`, `${bar.max}px`, `${bar.min}px`],
                          opacity: [0.7, 1, 0.7],
                        }}
                        transition={{
                          duration: bar.duration,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: i * 0.08,
                        }}
                      />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {enableVoice && (
                <button
                  type="button"
                  onClick={toggleListening}
                  disabled={disabled}
                  title={isListening ? "Stop voice input" : "Dictate with voice"}
                  className={`p-2 rounded-xl transition-all duration-200 cursor-pointer shrink-0 disabled:opacity-50 disabled:cursor-not-allowed ${
                    isListening
                      ? "bg-red-500 text-white animate-pulse shadow-[0_0_12px_rgba(239,68,68,0.5)]"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/5"
                  }`}
                >
                  {isListening ? <PiMicrophoneFill size={16} /> : <PiMicrophoneBold size={16} />}
                </button>
              )}

              <button
                type="button"
                onClick={isSending ? handleCancel : handleSend}
                disabled={disabled || (!isSending && (!promptText.trim() && !attachedFile))}
                title={isSending ? "Click to cancel (Thinking...)" : "Send message"}
                aria-label={isSending ? "Cancel message" : "Send message"}
                className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer shrink-0 ${
                  isSending
                    ? "bg-amber-400/20 dark:bg-amber-500/25 border border-amber-500/40 text-amber-500 hover:bg-amber-400/30 hover:scale-105 active:scale-95 shadow-[0_0_14px_rgba(245,158,11,0.3)]"
                    : promptText.trim() || attachedFile
                    ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 hover:scale-105 active:scale-95 shadow-sm"
                    : "bg-zinc-200/60 dark:bg-white/5 text-zinc-400 dark:text-zinc-600 cursor-not-allowed"
                }`}
              >
                {isSending ? (
                  <PiBrainFill className="animate-spin text-amber-500" size={17} />
                ) : (
                  <PiArrowUpBold size={16} />
                )}
              </button>

            </div>

          </div>

        </div>

      </motion.div>
    </div>
  );
}

export default AiMascotInput;
