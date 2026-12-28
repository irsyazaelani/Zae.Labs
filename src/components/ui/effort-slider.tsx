"use client";

import * as React from "react";

import {
  useCanvas,
  type CanvasSurface,
} from "@/components/ui/effort-slider-utils/canvas";
import {
  usePalette,
  type ColorToken,
  type Palette,
} from "@/components/ui/effort-slider-utils/color";
import {
  clamp,
  easeOutCubic,
  hash,
  mixRgb,
  rgba,
  smoothstep,
  TAU,
  type RGB,
} from "@/components/ui/effort-slider-utils/math";
import {
  prefersReducedMotion,
  springStep,
  useAnimationLoop,
  useLazyRef,
  useReducedMotion,
} from "@/components/ui/effort-slider-utils/motion";
import { ROLL_TIMING } from "@/components/ui/effort-slider-utils/roll-text";
import { useControllableState } from "@/components/ui/effort-slider-utils/use-controllable-state";
import { cn } from "@/lib/utils";

/** Id of an effort level, from fastest to smartest. */
export type EffortLevel =
  "low" | "medium" | "high" | "xhigh" | "max" | "ultracode";

/** One effort level: its id, its name, and what it does to the answer. */
export interface EffortLevelInfo {
  readonly id: EffortLevel;
  readonly name: string;
  readonly note: string;
}

/** The six levels, in slider order. The notes say what api/zae-server.js asks for at each level. */
export const EFFORT_LEVELS: readonly EffortLevelInfo[] = [
  { id: "low", name: "Low", note: "Ringkas, langsung ke intinya." },
  { id: "medium", name: "Medium", note: "Seimbang, jelas, dan terstruktur." },
  { id: "high", name: "High", note: "Lengkap, dengan alasannya." },
  { id: "xhigh", name: "Extra", note: "Analisis mendalam, detailnya dicek ulang." },
  { id: "max", name: "Max", note: "Sangat mendalam, dicek langkah demi langkah." },
  { id: "ultracode", name: "Ultracode", note: "Dibongkar sampai tuntas, termasuk kasus tepi." },
];

export interface EffortSliderProps extends Omit<
  React.ComponentProps<"div">,
  "defaultValue"
> {
  /** The committed level (controlled). Use with `onValueChange`. */
  value?: EffortLevel;
  /** The level the slider starts at when uncontrolled. */
  defaultValue?: EffortLevel;
  /** Called when the user commits a new level: on pointer release, or on each key press that changes the level. */
  onValueChange?: (value: EffortLevel) => void;
  /** Called on press and while dragging, each time the level under the pointer changes. */
  onValueInput?: (value: EffortLevel) => void;
  /** The level marked "Disarankan". */
  recommended?: EffortLevel;
  /** Dims the slider and blocks pointer and keyboard changes. The track leaves the tab order. */
  disabled?: boolean;
}

/**
 * Six-level effort slider, drawn as a pixel equalizer: bars rise from fast to thorough and light up as far as the
 * thumb. At Ultracode the bars play, light pulses run along them and a burst fires when the thumb lands. The level
 * name rolls like a picker wheel in the direction of the change, and the thumb snaps on a slightly under-damped
 * spring. It has no frame of its own, so it can sit inside a menu.
 */
export function EffortSlider({
  value,
  defaultValue = "ultracode",
  onValueChange,
  onValueInput,
  recommended = "medium",
  disabled = false,
  className,
  ...props
}: EffortSliderProps) {
  const [committed, setCommitted] = useControllableState<EffortLevel>({
    value,
    defaultValue,
    onChange: onValueChange,
  });
  const committedIndex = levelIndex(committed, LAST);
  const recommendedIndex = levelIndex(recommended, 1);
  const reducedMotion = useReducedMotion();

  /** The level under the pointer while dragging, else null. */
  const [liveIndex, setLiveIndex] = React.useState<number | null>(null);
  /** Ultracode styling (glowing thumb, dimmed ticks): on while the trail is out. */
  const [lit, setLit] = React.useState(committedIndex === LAST);
  // The server markup places the thumb with `left`; the loop moves it from there with a transform.
  const [thumbOrigin] = React.useState(committedIndex / LAST);
  const dragging = liveIndex !== null;
  const shownIndex = liveIndex ?? committedIndex;

  const panelRef = React.useRef<HTMLDivElement>(null);
  const dotsRef = React.useRef<HTMLCanvasElement>(null);
  const effectsRef = React.useRef<HTMLCanvasElement>(null);
  const thumbRef = React.useRef<HTMLDivElement>(null);
  const knobRef = React.useRef<HTMLDivElement>(null);
  const flashRef = React.useRef<HTMLDivElement>(null);
  const ringRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const levelRef = React.useRef<HTMLSpanElement>(null);

  const motionRef = useLazyRef(() => createMotion(committedIndex));
  const track = React.useRef<TrackLayout>({ width: 0, height: 0, dots: [] });
  const arrival = React.useRef<Animation[]>([]);
  const glow = React.useRef<Animation | null>(null);

  const loop = useAnimationLoop(panelRef, step);
  const colors = usePalette(panelRef, SLIDER_COLORS, () => loop.kick());
  const dots = useCanvas(dotsRef, (surface) => {
    track.current = {
      width: surface.width,
      height: surface.height,
      dots: buildLattice(surface.width, surface.height),
    };
    loop.kick();
  });
  const effects = useCanvas(effectsRef, () => loop.kick());

  const stopGlow = React.useCallback(() => {
    glow.current?.cancel();
    glow.current = null;
  }, []);
  const startGlow = React.useCallback((delay: number) => {
    glow.current?.cancel();
    const knob = knobRef.current;
    glow.current =
      knob && typeof knob.animate === "function"
        ? knob.animate(GLOW_KEYFRAMES, {
            duration: 2600,
            iterations: Infinity,
            delay,
          })
        : null;
  }, []);

  // A committed level that changes from outside (or is refused by a controlled parent) moves the thumb.
  React.useEffect(() => {
    const state = motionRef.current;
    if (state.dragging || state.index === committedIndex) return;
    state.index = committedIndex;
    state.target = committedIndex;
    if (prefersReducedMotion()) {
      state.position = committedIndex;
      state.velocity = 0;
    }
    loop.kick();
  }, [committedIndex, dragging, motionRef, loop]);

  // The thumb breathes while Ultracode is lit. The arrival burst may already have started it with a delay.
  React.useEffect(() => {
    if (!lit || reducedMotion) return;
    if (!glow.current) startGlow(0);
    return stopGlow;
  }, [lit, reducedMotion, startGlow, stopGlow]);

  // The ambient trail animation stops with reduced motion; restart the loop when that changes.
  React.useEffect(() => {
    loop.kick();
  }, [reducedMotion, loop]);

  function step(time: number, delta: number) {
    const state = motionRef.current;
    const { width } = track.current;
    const now = time * 1000;
    const reduced = prefersReducedMotion();

    if (!state.dragging || state.grabGlide) {
      if (reduced) {
        state.position = state.target;
        state.velocity = 0;
      } else {
        // under-damped spring: a small, quick overshoot on snap
        springStep(state, state.target, delta);
        state.position = clamp(state.position, -0.15, LAST + 0.15);
      }
    }

    // Ultracode trail: grows out of the thumb toward the left, retracts faster
    const ultraOn = state.dragging
      ? Math.round(clamp(state.position, 0, LAST)) === LAST
      : state.index === LAST;
    const thumbX = xFor(clamp(state.position, 0, LAST), width);
    if (!ultraOn) state.ultraLive = false;
    else if (!state.ultraLive && state.position >= LAST - 0.12)
      fireArrival(now, thumbX); // the thumb has landed
    const goal = ultraOn && state.ultraLive ? 1 : 0;
    if (reduced) state.ultra = goal;
    else if (state.ultra < goal)
      state.ultra = Math.min(goal, state.ultra + delta / GROW_SECONDS);
    else if (state.ultra > goal)
      state.ultra = Math.max(goal, state.ultra - delta / RETRACT_SECONDS);
    state.growing = ultraOn;
    if (state.lit !== (goal === 1)) {
      state.lit = goal === 1;
      // stop the glow right away: the arrival burst may have started it before React rendered `lit`
      if (!state.lit) stopGlow();
      setLit(state.lit);
    }

    const thumb = thumbRef.current;
    if (thumb && width) {
      const offset =
        (clamp(state.position, 0, LAST) / LAST - thumbOrigin) *
        (width - THUMB_WIDTH);
      thumb.style.transform = `translate3d(${offset.toFixed(2)}px,0,0)`;
    }

    const palette = colors.current;
    const trail = palette ? trailColors(palette) : null;
    const dotsSurface = dots.current;
    if (trail && dotsSurface)
      drawTrail(
        dotsSurface.context,
        track.current,
        trail,
        state,
        thumbX,
        now,
        reduced,
      );
    const effectsSurface = effects.current;
    const sparksLive =
      trail && effectsSurface
        ? drawEffects(
            effectsSurface,
            track.current,
            trail,
            state,
            thumbX,
            now,
            delta,
          )
        : false;

    const bursting =
      sparksLive || (state.burstStart > 0 && now - state.burstStart < 1300);
    const settled =
      !state.dragging &&
      Math.abs(state.position - state.target) < 0.0005 &&
      Math.abs(state.velocity) < 0.001 &&
      state.ultra === goal;
    const ambient = !reduced && state.ultra > 0;
    return !settled || ambient || bursting;
  }

  /** The thumb landed on Ultracode: let the trail out, and play the burst unless motion is reduced. */
  function fireArrival(now: number, thumbX: number) {
    const state = motionRef.current;
    state.ultraLive = true;
    if (prefersReducedMotion()) return;
    state.burstStart = now;

    for (const animation of arrival.current) animation.cancel();
    const played: Animation[] = [];
    const play = (
      element: Element | null | undefined,
      keyframes: Keyframe[],
      options: KeyframeAnimationOptions,
    ) => {
      if (element && typeof element.animate === "function")
        played.push(element.animate(keyframes, options));
    };
    play(flashRef.current, FLASH_KEYFRAMES, {
      duration: 550,
      easing: "cubic-bezier(.1,.8,.3,1)",
    });
    RING_TIMINGS.forEach((timing, i) =>
      play(ringRefs.current[i], RING_KEYFRAMES, {
        ...timing,
        easing: "cubic-bezier(.1,.75,.3,1)",
      }),
    );
    play(knobRef.current, POP_KEYFRAMES, { duration: 550 });
    const word = levelRef.current?.lastElementChild;
    if (word instanceof HTMLElement) {
      word.style.transformOrigin = "left center";
      play(word, LEVEL_POP_KEYFRAMES, {
        duration: 560,
        easing: "cubic-bezier(.2,.8,.2,1)",
      });
    }
    arrival.current = played;
    startGlow(550);

    const { height } = track.current;
    state.sparks.push(...arrivalSparks(thumbX + FX_X, height / 2 + FX_Y));
  }

  function dragTo(trackElement: HTMLElement, clientX: number, first: boolean) {
    const state = motionRef.current;
    const position = positionOnTrack(trackElement, clientX);
    if (first && !prefersReducedMotion()) {
      // glide to the press point instead of jumping
      state.target = position;
      state.grabGlide = true;
    } else {
      state.grabGlide = false;
      state.position = position;
      state.velocity = 0;
    }
    const nearest = Math.round(position);
    if (nearest !== state.lastInput) {
      state.lastInput = nearest;
      state.index = nearest;
      setLiveIndex(nearest);
      onValueInput?.(EFFORT_LEVELS[nearest].id);
    }
    loop.kick();
  }

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || disabled) return;
    event.preventDefault();
    const trackElement = event.currentTarget;
    trackElement.focus({ preventScroll: true });
    trackElement.setPointerCapture(event.pointerId);
    const state = motionRef.current;
    state.dragging = true;
    state.lastInput = state.index;
    setLiveIndex(state.index);
    dragTo(trackElement, event.clientX, true);
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (motionRef.current.dragging)
      dragTo(event.currentTarget, event.clientX, false);
  }

  function handlePointerUp(event: React.PointerEvent<HTMLDivElement>) {
    const state = motionRef.current;
    if (!state.dragging) return;
    const glide = state.grabGlide;
    state.dragging = false;
    state.grabGlide = false;
    const trackElement = event.currentTarget;
    if (trackElement.hasPointerCapture(event.pointerId))
      trackElement.releasePointerCapture(event.pointerId);
    // the burst already played during the drag when the thumb entered the last stop
    const index = clamp(
      Math.round(glide ? state.target : state.position),
      0,
      LAST,
    );
    state.index = index;
    state.target = index;
    setLiveIndex(null);
    setCommitted(EFFORT_LEVELS[index].id);
    loop.kick();
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const { key } = event;
    if (disabled || keyTarget(key, 0) === null) return;
    event.preventDefault();
    // from the latest committed level, so presses that arrive before a re-render still add up
    setCommitted(
      (previous) =>
        EFFORT_LEVELS[
          clamp(keyTarget(key, levelIndex(previous, LAST)) ?? 0, 0, LAST)
        ].id,
    );
  }

  return (
    <div
      data-slot="effort-slider"
      data-disabled={disabled ? "" : undefined}
      className={cn(
        "block w-full [-webkit-tap-highlight-color:transparent] data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className,
      )}
      {...props}
    >
      <div
        ref={panelRef}
        className="text-[12px] leading-[1.35] text-muted-foreground"
      >
        <div className="flex items-end justify-between gap-3">
          <LevelName
            ref={levelRef}
            index={shownIndex}
            text={EFFORT_LEVELS[shownIndex].name}
            reducedMotion={reducedMotion}
          />
          <span
            className={cn(
              "mb-[3px] rounded-full bg-song/10 px-2 py-0.5 text-[11px] font-medium text-song transition-opacity duration-200",
              shownIndex !== recommendedIndex && "opacity-0",
            )}
            aria-hidden={shownIndex !== recommendedIndex}
          >
            Disarankan
          </span>
        </div>
        <p className="mt-0.5 mb-3 text-[12.5px]">{EFFORT_LEVELS[shownIndex].note}</p>
        <div
          role="slider"
          tabIndex={disabled ? -1 : 0}
          aria-label="Tingkat berpikir"
          aria-valuemin={0}
          aria-valuemax={LAST}
          aria-valuenow={shownIndex}
          aria-valuetext={EFFORT_LEVELS[shownIndex].name}
          aria-disabled={disabled || undefined}
          data-dragging={dragging ? "" : undefined}
          data-ultra={lit ? "" : undefined}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          className="group/track relative h-11 cursor-pointer touch-none rounded-xl bg-muted/70 outline-none focus-visible:shadow-[0_0_0_2px_hsl(var(--card)),0_0_0_4px_var(--lumesec)] data-[dragging]:cursor-grabbing"
        >
          <canvas
            ref={dotsRef}
            aria-hidden="true"
            className="absolute inset-0 block size-full rounded-xl"
          />
          <canvas
            ref={effectsRef}
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 -left-8 z-[1] block h-[calc(100%+80px)] w-[calc(100%+64px)]"
          />
          <div
            ref={thumbRef}
            className="pointer-events-none absolute inset-y-0 z-[2] w-4 will-change-transform"
            style={{ left: `calc((100% - ${THUMB_WIDTH}px) * ${thumbOrigin})` }}
          >
            <div
              ref={flashRef}
              className="absolute top-1/2 left-1/2 -mt-8 -ml-8 size-16 rounded-full bg-[radial-gradient(circle,var(--lumesec-glint)_0%,color-mix(in_srgb,var(--lumesec)_70%,transparent)_30%,transparent_68%)] opacity-0"
            />
            {RING_TIMINGS.map((timing, i) => (
              <div
                key={timing.duration}
                ref={(node) => {
                  ringRefs.current[i] = node;
                }}
                className="absolute inset-0 rounded-[8px] border-2 border-lumesec opacity-0"
              />
            ))}
            <div
              ref={knobRef}
              className="absolute inset-0 rounded-[8px] bg-white shadow-[0_1px_2px_rgba(0,0,0,.28),0_0_0_.5px_rgba(0,0,0,.18)] [transition:transform_.18s_cubic-bezier(.2,.8,.2,1),box-shadow_.4s_ease] group-data-[dragging]/track:[transform:scale(.9,.94)] group-data-[ultra]/track:shadow-[0_1px_2px_rgba(0,0,0,.28),0_0_0_1px_color-mix(in_srgb,var(--lumesec)_55%,transparent),0_0_14px_2px_color-mix(in_srgb,var(--lumesec)_50%,transparent)] motion-reduce:transition-none"
            />
          </div>
        </div>
        <div aria-hidden="true" className="mt-1.5 flex justify-between text-[11.5px]">
          <span>Lebih cepat</span>
          <span>Lebih teliti</span>
        </div>
      </div>
    </div>
  );
}

/* Level name ---------------------------------------------------------------------------------------- */

interface WordMotion {
  /** 1: toward "Smarter", the wheel scrolls up and the new name rolls in from below. -1: the other way. */
  direction: number;
  animate: boolean;
}

interface LevelWord {
  key: number;
  text: string;
  ultra: boolean;
  enter: WordMotion;
  /** Set once a newer name replaces this one. */
  exit: WordMotion | null;
}

const STILL: WordMotion = { direction: 1, animate: false };

/** Masks the top and bottom 6px so the rolling names fade at the edges, like a scroll wheel window. */
const LEVEL_MASK =
  "linear-gradient(to bottom, transparent 0, #000 6px, #000 calc(100% - 6px), transparent 100%)";

/**
 * Picker-wheel label: names roll on a small drum. Ultracode does not roll; it materialises, shimmers, and pops
 * when the thumb lands. The current name is always the last child (the arrival burst animates it).
 */
function LevelName({
  index,
  text,
  reducedMotion,
  ref,
}: {
  index: number;
  text: string;
  reducedMotion: boolean;
  ref: React.Ref<HTMLSpanElement>;
}) {
  const [state, setState] = React.useState<{
    index: number;
    text: string;
    words: LevelWord[];
  }>(() => ({
    index,
    text,
    words: [{ key: 0, text, ultra: index === LAST, enter: STILL, exit: null }],
  }));

  // Derive the word list during render, so the new name is in the first paint after the change.
  if (state.text !== text) {
    const current = state.words[state.words.length - 1];
    // a language change swaps the name in place; reduced motion swaps it too
    const change: WordMotion = {
      direction: index > state.index ? 1 : -1,
      animate: index !== state.index && !reducedMotion,
    };
    const next: LevelWord = {
      key: current.key + 1,
      text,
      ultra: index === LAST,
      enter: change,
      exit: null,
    };
    // keep at most two outgoing names when the level changes faster than the animation
    const words = change.animate
      ? [...state.words.slice(-2, -1), { ...current, exit: change }, next]
      : [next];
    setState({ index, text, words });
  }

  const removeWord = React.useCallback((key: number) => {
    setState((value) => ({
      ...value,
      words: value.words.filter((word) => word.key !== key),
    }));
  }, []);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className="relative -my-1.5 inline-grid justify-items-start py-1.5 text-[27px] leading-[1.2] text-foreground [perspective:220px]"
      style={{ maskImage: LEVEL_MASK, WebkitMaskImage: LEVEL_MASK }}
    >
      {state.words.map((word) => (
        <LevelNameWord
          key={word.key}
          word={word}
          reducedMotion={reducedMotion}
          onExited={removeWord}
        />
      ))}
    </span>
  );
}

function LevelNameWord({
  word,
  reducedMotion,
  onExited,
}: {
  word: LevelWord;
  reducedMotion: boolean;
  onExited: (key: number) => void;
}) {
  const node = React.useRef<HTMLSpanElement>(null);
  const { key, ultra, enter, exit } = word;

  React.useLayoutEffect(() => {
    const element = node.current;
    if (!element || !enter.animate || typeof element.animate !== "function")
      return;
    const animation = ultra
      ? element.animate(ULTRA_ENTER_KEYFRAMES, {
          duration: 220,
          easing: "cubic-bezier(.2,.8,.2,1)",
        })
      : element.animate(rollInKeyframes(enter.direction), ROLL_TIMING);
    return () => animation.cancel();
  }, [enter, ultra]);

  React.useLayoutEffect(() => {
    if (!exit) return;
    const element = node.current;
    if (!element || typeof element.animate !== "function") {
      onExited(key);
      return;
    }
    // same timing as the incoming name so both ride the drum together
    const animation = ultra
      ? element.animate(ULTRA_EXIT_KEYFRAMES, {
          duration: 200,
          easing: "ease-out",
          fill: "forwards",
        })
      : element.animate(rollOutKeyframes(exit.direction), {
          ...ROLL_TIMING,
          fill: "forwards",
        });
    animation.onfinish = () => onExited(key);
    return () => {
      animation.onfinish = null;
      animation.cancel();
    };
  }, [exit, ultra, key, onExited]);

  React.useEffect(() => {
    const element = node.current;
    if (
      !ultra ||
      reducedMotion ||
      !element ||
      typeof element.animate !== "function"
    )
      return;
    const animation = element.animate(SHIMMER_KEYFRAMES, {
      duration: 2600,
      iterations: Infinity,
    });
    return () => animation.cancel();
  }, [ultra, reducedMotion]);

  return (
    <span
      ref={node}
      className={cn(
        "font-playfair col-start-1 row-start-1 inline-block pr-1.5 [transform-origin:50%_50%_-16px] whitespace-nowrap will-change-[transform,opacity] [backface-visibility:hidden]",
        ultra &&
          "bg-[linear-gradient(100deg,var(--lumesec)_0%,var(--lumesec)_38%,var(--lumesec-glint)_50%,var(--lumesec)_62%,var(--lumesec)_100%)] [background-size:260%_100%] bg-clip-text [background-position:100%_0] text-transparent",
      )}
    >
      {word.text}
    </span>
  );
}

/* Constants ------------------------------------------------------------------------------------------ */

const LAST = EFFORT_LEVELS.length - 1;

// Geometry in CSS pixels
const THUMB_WIDTH = 16;
const TRACK_PAD = THUMB_WIDTH / 2;
const DOT_PITCH = 3.5;
const DOT_SIZE = 1.5;
/** Pixels per equalizer bar, then one column of space. */
const BAR_COLUMNS = 3;
/** The trail covers three quarters of the track. */
const TRAIL_LENGTH = 0.75;
/** Seconds for the trail to shoot out. */
const GROW_SECONDS = 0.6;
/** Seconds to pull back into the thumb. */
const RETRACT_SECONDS = 0.35;
/** How far burst sparks may fly past the track. */
const FX_X = 32;
const FX_Y = 40;

const SLIDER_COLORS = {
  accent: ["--lumesec", "#6219f3"],
  glint: ["--lumesec-glint", "#c9bdff"],
  muted: ["--muted-foreground", "#71717b"],
  card: ["--card", "#ffffff"],
} as const satisfies Record<string, ColorToken>;

const KNOB_DROP = "0 1px 2px rgba(0,0,0,.28)";
const accentMix = (percent: number) =>
  `color-mix(in srgb, var(--lumesec) ${percent}%, transparent)`;

const GLOW_KEYFRAMES: Keyframe[] = [
  {
    boxShadow: `${KNOB_DROP}, 0 0 0 1px ${accentMix(55)}, 0 0 10px 1px ${accentMix(40)}`,
    easing: "ease-in-out",
  },
  {
    boxShadow: `${KNOB_DROP}, 0 0 0 1px ${accentMix(75)}, 0 0 18px 4px ${accentMix(60)}`,
    easing: "ease-in-out",
    offset: 0.5,
  },
  {
    boxShadow: `${KNOB_DROP}, 0 0 0 1px ${accentMix(55)}, 0 0 10px 1px ${accentMix(40)}`,
  },
];

const POP_EASING = "cubic-bezier(.2,1.5,.4,1)";
const POP_KEYFRAMES: Keyframe[] = [
  { transform: "scale(.82)", easing: POP_EASING },
  { transform: "scale(1.28, 1.16)", easing: POP_EASING, offset: 0.4 },
  { transform: "scale(1)" },
];

/** Three rings ripple out of the thumb, the later ones slower (in DOM order, bottom to top). */
const RING_TIMINGS = [
  { duration: 900, delay: 80 },
  { duration: 1050, delay: 180 },
  { duration: 750, delay: 0 },
];
const RING_KEYFRAMES: Keyframe[] = [
  { opacity: 1, transform: "scale(1)" },
  { opacity: 0, transform: "scale(4.2, 2.8)" },
];
const FLASH_KEYFRAMES: Keyframe[] = [
  { opacity: 1, transform: "scale(.3)" },
  { opacity: 0, transform: "scale(1.9)" },
];
const LEVEL_POP_KEYFRAMES: Keyframe[] = [
  { transform: "scale(.75)", opacity: 0, filter: "blur(3px)" },
  {
    transform: "scale(1.16)",
    opacity: 1,
    filter: "blur(0) brightness(1.7)",
    offset: 0.45,
  },
  { transform: "scale(1)", opacity: 1, filter: "blur(0) brightness(1)" },
];
const SHIMMER_KEYFRAMES: Keyframe[] = [
  { backgroundPosition: "100% 0", easing: "cubic-bezier(.45,0,.25,1)" },
  { backgroundPosition: "0% 0", offset: 0.7 },
  { backgroundPosition: "0% 0" },
];
const ULTRA_ENTER_KEYFRAMES: Keyframe[] = [
  { opacity: 0, transform: "scale(.8)", filter: "blur(3px)" },
  { opacity: 1, transform: "scale(1)", filter: "blur(0)" },
];
const ULTRA_EXIT_KEYFRAMES: Keyframe[] = [
  { opacity: 1, transform: "scale(1)", filter: "blur(0)" },
  { opacity: 0, transform: "scale(.85)", filter: "blur(3px)" },
];

const rollInKeyframes = (direction: number): Keyframe[] => [
  {
    opacity: 0,
    transform: `rotateX(${-direction * 88}deg)`,
    filter: "blur(1.2px)",
    offset: 0,
  },
  { opacity: 1, filter: "blur(0)", offset: 0.55 },
  { opacity: 1, transform: "rotateX(0deg)", filter: "blur(0)", offset: 1 },
];

const rollOutKeyframes = (direction: number): Keyframe[] => [
  { opacity: 1, transform: "rotateX(0deg)", filter: "blur(0)", offset: 0 },
  { opacity: 0.35, offset: 0.45 },
  {
    opacity: 0,
    transform: `rotateX(${direction * 88}deg)`,
    filter: "blur(1.2px)",
    offset: 1,
  },
];

/* Motion state and drawing --------------------------------------------------------------------------- */

interface Dot {
  x: number;
  y: number;
  /** Equalizer bar this pixel belongs to, 0 to 1 from left to right; -1 in the gap between two bars. */
  bar: number;
  /** Height above the floor of the track, 0 to 1. */
  level: number;
  density: number;
  jitter: number;
  phase: number;
  speed: number;
}

interface TrackLayout {
  width: number;
  height: number;
  dots: Dot[];
}

interface TrailSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  size: number;
  mix: number;
}

interface TrailColors {
  dot: RGB;
  accent: RGB;
  glint: RGB;
}

interface SliderMotion {
  position: number;
  velocity: number;
  target: number;
  index: number;
  ultra: number;
  ultraLive: boolean;
  growing: boolean;
  burstStart: number;
  dragging: boolean;
  grabGlide: boolean;
  lastInput: number;
  lit: boolean;
  sparks: TrailSpark[];
  fxDirty: boolean;
}

function createMotion(index: number): SliderMotion {
  const atUltracode = index === LAST;
  return {
    position: index,
    velocity: 0,
    target: index,
    index,
    ultra: atUltracode ? 1 : 0,
    ultraLive: atUltracode,
    growing: atUltracode,
    burstStart: -1,
    dragging: false,
    grabGlide: false,
    lastInput: index,
    lit: atUltracode,
    sparks: [],
    fxDirty: false,
  };
}

function levelIndex(id: string, fallback: number) {
  const index = EFFORT_LEVELS.findIndex((level) => level.id === id);
  return index >= 0 ? index : fallback;
}

function keyTarget(key: string, index: number) {
  switch (key) {
    case "ArrowRight":
    case "ArrowUp":
      return index + 1;
    case "ArrowLeft":
    case "ArrowDown":
      return index - 1;
    case "Home":
    case "PageDown":
      return 0;
    case "End":
    case "PageUp":
      return LAST;
    default:
      return null;
  }
}

const xFor = (position: number, width: number) =>
  TRACK_PAD + (position / LAST) * (width - 2 * TRACK_PAD);

function positionOnTrack(trackElement: HTMLElement, clientX: number) {
  const rect = trackElement.getBoundingClientRect();
  return (
    clamp(
      (clientX - rect.left - TRACK_PAD) / (rect.width - 2 * TRACK_PAD),
      0,
      1,
    ) * LAST
  );
}

const trailColors = (
  palette: Palette<keyof typeof SLIDER_COLORS>,
): TrailColors => ({
  dot: mixRgb(palette.muted, palette.card, 1 / 3),
  accent: palette.accent,
  glint: palette.glint,
});

function buildLattice(width: number, height: number) {
  const columns = Math.floor((width - 4) / DOT_PITCH);
  const rows = Math.floor((height - 4) / DOT_PITCH);
  const left = (width - (columns - 1) * DOT_PITCH) / 2;
  const top = (height - (rows - 1) * DOT_PITCH) / 2;
  const bars = Math.ceil(columns / (BAR_COLUMNS + 1));
  const dots: Dot[] = [];
  for (let column = 0; column < columns; column++) {
    for (let row = 0; row < rows; row++) {
      const seed = column * 31 + row * 7 + 1;
      dots.push({
        x: left + column * DOT_PITCH,
        y: top + row * DOT_PITCH,
        bar:
          column % (BAR_COLUMNS + 1) === BAR_COLUMNS
            ? -1
            : Math.floor(column / (BAR_COLUMNS + 1)) / Math.max(1, bars - 1),
        level: (rows - 1 - row) / Math.max(1, rows - 1),
        density: hash(seed),
        jitter: hash(seed + 1.13),
        phase: hash(seed + 0.37) * TAU,
        speed: 2 + hash(seed + 0.71) * 5,
      });
    }
  }
  return dots;
}

function arrivalSparks(x: number, y: number): TrailSpark[] {
  return Array.from({ length: 110 }, (_, i) => {
    const alongTrail = i < 78;
    const angle = alongTrail
      ? Math.PI + (Math.random() - 0.5) * 1.3
      : Math.random() * TAU;
    const speed = alongTrail
      ? 160 + Math.random() * 520
      : 70 + Math.random() * 230;
    return {
      x: x + (Math.random() - 0.5) * 6,
      y: y + (Math.random() - 0.5) * 14,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed * (alongTrail ? 0.75 : 1),
      age: 0,
      life: 0.45 + Math.random() * 0.75,
      size: Math.random() < 0.25 ? 2.5 : 1.5,
      mix: Math.random(),
    };
  });
}

/** The bars: low on the fast side, full height on the thorough side, lit up to the thumb. */
function drawBars(
  context: CanvasRenderingContext2D,
  track: TrackLayout,
  colors: TrailColors,
  playing: number,
  thumbX: number,
  now: number,
) {
  const { dot, accent, glint } = colors;
  const t = now / 1000;
  for (const d of track.dots) {
    if (d.bar < 0) continue;
    let height = 0.1 + 0.84 * Math.pow(d.bar, 1.25);
    if (playing > 0) {
      // three slow waves that never line up, like a song's levels
      const wave =
        Math.sin(t * 5.1 + d.bar * 31) * 0.5 +
        Math.sin(t * 3.3 + d.bar * 17) * 0.3 +
        Math.sin(t * 7.7 + d.bar * 53) * 0.2;
      height += playing * wave * (0.12 + 0.24 * d.bar);
    }
    if (d.level > height) continue;
    const lit = d.x < thumbX;
    // the top pixels of a lit bar catch the light
    const tip = lit ? smoothstep(height - 0.3, height, d.level) * playing : 0;
    const color = lit ? mixRgb(accent, glint, tip * 0.75) : dot;
    context.globalAlpha = lit ? 0.5 + 0.5 * d.bar : 0.42;
    context.fillStyle = `rgb(${color[0] | 0},${color[1] | 0},${color[2] | 0})`;
    context.fillRect(d.x - DOT_SIZE / 2, d.y - DOT_SIZE / 2, DOT_SIZE, DOT_SIZE);
  }
  context.globalAlpha = 1;
}

function drawTrail(
  context: CanvasRenderingContext2D,
  track: TrackLayout,
  colors: TrailColors,
  state: SliderMotion,
  thumbX: number,
  now: number,
  reduced: boolean,
) {
  const { width, height } = track;
  if (!width) return;
  context.clearRect(0, 0, width, height);
  drawBars(context, track, colors, reduced ? 0 : state.ultra, thumbX, now);
  if (state.ultra <= 0) return;
  const growth = state.growing ? easeOutCubic(state.ultra) : state.ultra;
  const { dot, accent, glint } = colors;
  const t = now / 1000;
  const start = thumbX - THUMB_WIDTH / 2;
  const length = width * TRAIL_LENGTH;

  const bloom = context.createLinearGradient(start, 0, start - length, 0);
  bloom.addColorStop(0, rgba(accent, 0.26 * smoothstep(0, 0.35, growth)));
  bloom.addColorStop(1, rgba(accent, 0));
  context.fillStyle = bloom;
  context.fillRect(
    Math.max(0, start - length),
    0,
    Math.min(length, start),
    height,
  );

  const pulses = reduced ? [] : [(t * 0.48) % 1.3, (t * 0.48 + 0.62) % 1.3];
  const pulseStrength = reduced ? 0 : smoothstep(0.55, 1, growth);
  const flashWindow =
    state.growing && !reduced ? 1 - smoothstep(0.9, 1, growth) : 0;
  const since = now - state.burstStart;
  const burstGlow =
    state.burstStart > 0 && since < 1500 && !reduced
      ? Math.exp(-since / 280)
      : 0;

  for (const d of track.dots) {
    const n = (start - d.x) / length;
    if (n < 0 || n > 1) continue;

    const threshold = n * 0.82 + d.jitter * 0.18;
    const appear = clamp((growth - threshold) / 0.07, 0, 1);
    if (appear <= 0) continue;

    let pulse = 0;
    for (const p of pulses) {
      const distance = n - p;
      pulse += Math.exp(-(distance * distance) / (2 * 0.045 * 0.045));
    }
    pulse = Math.min(1, pulse) * pulseStrength * (1 - n * 0.35);

    const density =
      0.9 - 0.8 * Math.pow(n, 0.85) + pulse * 0.25 + burstGlow * 0.75;
    // loose pixels stay sparse, so the bars keep their shape
    if (d.density > density * (0.3 + 0.7 * Math.max(pulse, burstGlow))) continue;

    let alpha = 0.95 - 0.68 * n;
    let tint = 1 - smoothstep(0.2, 1, n) * 0.85;
    let white = 0;

    if (flashWindow > 0) {
      const flash = Math.exp(-(growth - threshold) / 0.05) * flashWindow;
      alpha += flash * 0.5;
      white += flash * 0.7;
    }
    if (!reduced) alpha *= 0.66 + 0.34 * Math.sin(t * d.speed + d.phase);
    alpha += pulse * 0.6 + burstGlow * 0.7;
    white += pulse * 0.55 + burstGlow * 0.55;
    alpha *= appear * (1 - smoothstep(0.82, 1, n) * 0.6);

    alpha = clamp(alpha, 0, 1);
    if (alpha < 0.02) continue;
    tint = clamp(tint, 0, 1);
    white = clamp(white, 0, 1);
    const red =
      (dot[0] + (accent[0] - dot[0]) * tint) * (1 - white) + glint[0] * white;
    const green =
      (dot[1] + (accent[1] - dot[1]) * tint) * (1 - white) + glint[1] * white;
    const blue =
      (dot[2] + (accent[2] - dot[2]) * tint) * (1 - white) + glint[2] * white;
    context.globalAlpha = alpha;
    context.fillStyle = `rgb(${red | 0},${green | 0},${blue | 0})`;
    context.fillRect(
      d.x - DOT_SIZE / 2,
      d.y - DOT_SIZE / 2,
      DOT_SIZE,
      DOT_SIZE,
    );
  }
  context.globalAlpha = 1;
}

function drawEffects(
  surface: CanvasSurface,
  track: TrackLayout,
  colors: TrailColors,
  state: SliderMotion,
  thumbX: number,
  now: number,
  delta: number,
) {
  const { context, width, height } = surface;
  const since = now - state.burstStart;
  const shock = state.burstStart > 0 && since < 420;
  if (!state.sparks.length && !shock) {
    if (state.fxDirty) {
      context.clearRect(0, 0, width, height);
      state.fxDirty = false;
    }
    return false;
  }
  state.fxDirty = true;
  const { accent, glint } = colors;
  context.clearRect(0, 0, width, height);
  const cx = thumbX + FX_X;
  const cy = track.height / 2 + FX_Y;

  if (shock) {
    const k = since / 420;
    const reach = easeOutCubic(k * 1.6) * track.width * 0.9;
    const alpha = 0.55 * (1 - k);
    const beam = context.createLinearGradient(cx, 0, cx - reach, 0);
    beam.addColorStop(0, rgba(glint, alpha));
    beam.addColorStop(0.25, rgba(accent, alpha * 0.8));
    beam.addColorStop(1, rgba(accent, 0));
    context.fillStyle = beam;
    const thickness = 3 + 8 * (1 - k);
    context.fillRect(cx - reach, cy - thickness / 2, reach, thickness);
  }

  const drag = Math.exp(-delta * 3.4);
  const alive: TrailSpark[] = [];
  for (const spark of state.sparks) {
    spark.age += delta;
    if (spark.age >= spark.life) continue;
    spark.vx *= drag;
    spark.vy *= drag;
    spark.x += spark.vx * delta;
    spark.y += spark.vy * delta;
    const life = 1 - spark.age / spark.life;
    const hot = Math.max(0, 1 - spark.age / 0.12);
    const color = mixRgb(accent, glint, Math.min(1, spark.mix * 0.6 + hot));
    context.globalAlpha = Math.pow(life, 1.3);
    context.fillStyle = `rgb(${color[0] | 0},${color[1] | 0},${color[2] | 0})`;
    context.fillRect(
      Math.round(spark.x * 2) / 2,
      Math.round(spark.y * 2) / 2,
      spark.size,
      spark.size,
    );
    alive.push(spark);
  }
  context.globalAlpha = 1;
  state.sparks = alive;
  return alive.length > 0 || shock;
}

export default EffortSlider;
