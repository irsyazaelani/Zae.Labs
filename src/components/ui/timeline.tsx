// Built using Hyperiux Vault & Adapted for Zae Labs
"use client";

import {
  useLayoutEffect,
  useRef,
  useMemo,
  type CSSProperties,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TemporalLoom from "@/components/ui/temporal-loom";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

function useGSAP(
  callback: () => void | (() => void),
  options?: {
    dependencies?: unknown[];
    scope?: { current: Element | null } | Element | null;
  }
) {
  const deps = options?.dependencies ?? [];
  const scope = options?.scope;
  const ctxRef = useRef<gsap.Context | null>(null);
  const cleanupRef = useRef<(() => void) | undefined>(undefined);

  useLayoutEffect(() => {
    const el =
      scope && typeof scope === "object" && "current" in scope
        ? scope.current
        : (scope as Element | null);
    ctxRef.current = gsap.context(() => {}, el ?? undefined);
    return () => {
      cleanupRef.current?.();
      cleanupRef.current = undefined;
      ctxRef.current?.revert();
      ctxRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useLayoutEffect(() => {
    if (!ctxRef.current) return;
    cleanupRef.current?.();
    const ret = ctxRef.current.add(callback);
    cleanupRef.current = typeof ret === "function" ? ret : undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

const monthOrder: Record<string, number> = {
  January: 1,
  February: 2,
  March: 3,
  April: 4,
  May: 5,
  June: 6,
  July: 7,
  August: 8,
  September: 9,
  October: 10,
  November: 11,
  December: 12,
};

export type JourneyItem = {
  id: string;
  year: string;
  month: string;
  content: string;
};

export type TimelineProps = {
  title?: string;
  periodLabel?: string;
  textColor?: string;
  mutedTextColor?: string;
  activeColor?: string;
  backgroundColor?: string;
  imageUrl?: string;
  imageAlt?: string;
  topItems?: JourneyItem[];
  bottomItems?: JourneyItem[];
  duration?: number;
  scrollDuration?: number;
};

const defaultTopJourneyData: JourneyItem[] = [
  {
    id: "2023-june",
    year: "2023",
    month: "June",
    content: "Robotics D'Astha (SMAN 28): Led robotics club & engineered Line Follower Robot",
  },
  {
    id: "2023-october",
    year: "2023",
    month: "October",
    content: "D'Astha Research Team (SMAN 28): Applied analytics & scientific research",
  },
  {
    id: "2024-august",
    year: "2024",
    month: "August",
    content: "IPB University: Entered Computer Science, AI Systems & Engineering",
  },
  {
    id: "2026-march",
    year: "2026",
    month: "March",
    content: "Zae Labs: Engineering practical AI workflows, prompt systems & web builds",
  },
];

const defaultBottomJourneyData: JourneyItem[] = [
  {
    id: "2023-may",
    year: "2023",
    month: "May",
    content: "Student Integrity Movement: School campaigns and transparent governance",
  },
  {
    id: "2024-september",
    year: "2024",
    month: "September",
    content: "IT TODAY (IPB University): Staging and division coordination for national tech contest",
  },
  {
    id: "2025-november",
    year: "2025",
    month: "November",
    content: "LPK Tepi Sawah (IPB CS Volunteer): Teaching computing foundations to community youth",
  },
];

export default function Timeline({
  title = "Growth Storyline",
  periodLabel = "2023 — 2026",
  textColor = "#ffffff",
  mutedTextColor = "rgba(255, 255, 255, 0.65)",
  activeColor = "var(--accent)",
  backgroundColor = "#000000",
  topItems = defaultTopJourneyData,
  bottomItems = defaultBottomJourneyData,
}: TimelineProps) {
  const spaceRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const wholeSliderRef = useRef<HTMLDivElement>(null);
  const arriveRef = useRef<(() => void) | null>(null);

  const chronologicalItems = useMemo(() => {
    return [...topItems, ...bottomItems].sort((a, b) => {
      const yearDiff = Number(a.year) - Number(b.year);
      if (yearDiff !== 0) return yearDiff;
      const aM = monthOrder[a.month] || 0;
      const bM = monthOrder[b.month] || 0;
      return aM - bM;
    });
  }, [topItems, bottomItems]);

  useGSAP(() => {
    const section = sectionRef.current;
    const slider = wholeSliderRef.current;
    const space = spaceRef.current;
    if (!section || !slider || !space) return;

    const stepNodes = Array.from(
      section.querySelectorAll<HTMLElement>("[data-timeline-step]")
    );
    const totalSteps = Math.max(1, stepNodes.length);

    const beamTrack = section.querySelector<HTMLElement>(".timeline-beam-track");
    const progressFill = section.querySelector<HTMLElement>(".timeline-progress-fill");
    const progressTip = section.querySelector<HTMLElement>(".timeline-progress-tip");

    // Measured on refresh only: reading sizes while scrolling forces extra layout work.
    let trackW = 1;
    let litCount = -1;
    const measureTrack = () => {
      if (beamTrack) trackW = Math.max(1, beamTrack.offsetWidth);
    };
    measureTrack();

    const syncSteps = (progress: number) => {
      let count = 0;
      while (count < stepNodes.length && progress >= (count + 0.35) / (totalSteps + 0.35)) count++;
      if (count !== litCount) {
        litCount = count;
        stepNodes.forEach((node, i) => node.classList.toggle("is-lit", i < count));
      }
      if (beamTrack && progressFill && progressTip) {
        const w = trackW;
        const isNarrow = window.innerWidth < 640;
        const startPx = isNarrow ? 145 : 318;
        const beamPx = startPx + Math.min(1, Math.max(0, progress)) * (w - startPx + 40);
        const scale = Math.min(1, Math.max(0, beamPx / w));
        progressFill.style.transform = `scaleX(${scale.toFixed(4)})`;
        progressTip.style.transform = `translate3d(${beamPx.toFixed(1)}px, -50%, 0)`;
      }
    };
    syncSteps(0);

    const getScrollDistance = () => {
      const extraPad = window.innerWidth < 600 ? 60 : 140;
      return Math.max(slider.scrollWidth - window.innerWidth + extraPad, 800);
    };

    const isTouchOrNarrow =
      window.matchMedia?.("(pointer: coarse)").matches || window.innerWidth <= 768;

    // The section is held by the browser itself (position: sticky): a pin set by script comes a
    // frame late or early on a touch screen, and the heading visibly shifts. Its room to travel
    // is written down before every measurement.
    const makeRoom = () => {
      space.style.height = `${section.offsetHeight + getScrollDistance()}px`;
    };
    makeRoom();
    ScrollTrigger.addEventListener("refreshInit", makeRoom);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: space,
        start: "top top",
        end: () => `+=${getScrollDistance()}`,
        scrub: isTouchOrNarrow ? 0.2 : 0.5,
        invalidateOnRefresh: true,
        onUpdate: (self) => syncSteps(self.progress),
        onRefresh: (self) => {
          measureTrack();
          syncSteps(self.progress);
        },
      },
    });

    // 1. Scroll the entire Loom + Experience track horizontally on vertical scroll
    tl.to(
      slider,
      {
        x: () => -getScrollDistance(),
        ease: "none",
        force3D: true,
      },
      0
    );

    // The heading fades in and out on the spot. The machine, the beam and the cards make their
    // entrance once the section is in place, and leave again only on the way back up.
    const titleEnd = 170; // px from the top of the screen: below this the heading is over
    let near = false;
    let begun = false;
    let titled = false;
    let hurried = false;
    const syncEntrance = (self: ScrollTrigger) => {
      const y = self.scroll();
      const vh = window.innerHeight;
      const from = self.start + Math.max(0, titleEnd - vh * 0.1);
      const over = y > self.start && y < self.end;
      const on = y >= from;
      const named = on && y <= self.end - Math.max(0, vh * 0.88 - titleEnd);
      // Once the section has left the heading's place, it is gone at once: it never lies over another section.
      if (over !== near) section.toggleAttribute("data-near", (near = over));
      if (named !== titled) section.toggleAttribute("data-titled", (titled = named));
      if (on !== begun) {
        begun = on;
        hurried = false;
        if (on) arriveRef.current?.();
        section.toggleAttribute("data-begun", on);
      }
      // Whoever scrolls on should not have to wait: what is still on its way speeds up.
      if (begun && !hurried && y - from > vh * 0.4) {
        hurried = true;
        section.getAnimations?.({ subtree: true }).forEach((a) => a instanceof CSSTransition && a.updatePlaybackRate(3));
      }
    };
    ScrollTrigger.create({
      trigger: space,
      start: `top ${titleEnd}px`,
      end: `bottom ${titleEnd}px`,
      onUpdate: syncEntrance,
      onRefresh: syncEntrance,
    });

    let refreshTimer: number | null = null;
    let pendingRefresh = false;
    let lastTrackW = slider.scrollWidth;
    let lastViewW = window.innerWidth;
    const scheduleRefresh = () => {
      if ((window as unknown as { __zaeNavScrolling?: boolean }).__zaeNavScrolling) {
        pendingRefresh = true;
        return;
      }
      const nextTrackW = slider.scrollWidth;
      const nextViewW = window.innerWidth;
      if (Math.abs(nextTrackW - lastTrackW) < 2 && nextViewW === lastViewW) return;
      lastTrackW = nextTrackW;
      lastViewW = nextViewW;
      if (refreshTimer !== null) window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => {
        refreshTimer = null;
        pendingRefresh = false;
        ScrollTrigger.refresh();
      }, 150);
    };
    const forceInitialRefresh = () => {
      if ((window as unknown as { __zaeNavScrolling?: boolean }).__zaeNavScrolling) {
        pendingRefresh = true;
        return;
      }
      lastTrackW = slider.scrollWidth;
      lastViewW = window.innerWidth;
      ScrollTrigger.refresh();
    };

    const onNavEnd = () => {
      if (pendingRefresh) {
        pendingRefresh = false;
        ScrollTrigger.refresh();
      }
    };

    window.addEventListener("resize", scheduleRefresh, { passive: true });
    window.addEventListener("zae-nav-scroll-end", onNavEnd);
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(scheduleRefresh) : null;
    if (ro) {
      ro.observe(slider);
    }
    if (document.fonts?.ready) {
      document.fonts.ready.then(forceInitialRefresh).catch(() => {});
    }
    const timer1 = setTimeout(forceInitialRefresh, 200);
    const timer2 = setTimeout(forceInitialRefresh, 800);

    // Touch swipe support on mobile: swiping left/right advances/rewinds vertical scroll
    let touchStartX = 0;
    let touchStartY = 0;
    let isHorizontalSwipe = false;

    const onTouchStart = (e: TouchEvent) => {
      if (!e.touches[0]) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      isHorizontalSwipe = false;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!e.touches[0]) return;
      const dx = touchStartX - e.touches[0].clientX;
      const dy = touchStartY - e.touches[0].clientY;

      if (!isHorizontalSwipe && Math.abs(dx) > Math.abs(dy) + 6 && Math.abs(dx) > 10) {
        isHorizontalSwipe = true;
      }

      if (isHorizontalSwipe) {
        window.scrollBy({ top: dx * 0.9, behavior: "instant" });
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        if (e.cancelable) e.preventDefault();
      }
    };

    slider.addEventListener("touchstart", onTouchStart, { passive: true });
    slider.addEventListener("touchmove", onTouchMove, { passive: false });

    return () => {
      ScrollTrigger.removeEventListener("refreshInit", makeRoom);
      window.removeEventListener("resize", scheduleRefresh);
      window.removeEventListener("zae-nav-scroll-end", onNavEnd);
      ro?.disconnect();
      if (refreshTimer !== null) window.clearTimeout(refreshTimer);
      clearTimeout(timer1);
      clearTimeout(timer2);
      slider.removeEventListener("touchstart", onTouchStart);
      slider.removeEventListener("touchmove", onTouchMove);
    };
  }, { dependencies: [], scope: sectionRef });

  return (
    // The menu and the backdrop look for this class name to find where the story starts and ends.
    <div ref={spaceRef} className="pin-spacer relative">
      <section
        ref={sectionRef}
        id="experience"
        className="w-full h-[100svh] sticky top-0 z-20 overflow-hidden flex flex-col justify-center"
        style={{ backgroundColor: backgroundColor || "#000000", color: textColor }}
      >
        <style>{`
          .timeline-step-dot {
            transition: transform 0.35s ease, box-shadow 0.35s ease, background-color 0.35s ease;
          }
          .timeline-step-card {
            transition: border-color 0.35s ease, box-shadow 0.35s ease;
            background: rgb(var(--surface));
            color: var(--ink);
          }
          /* Entrance. Only transform and opacity move, so it costs the page nothing. */
          .story-title > span, .story-title h3, .story-title h3 + * {
            opacity: 0;
            transition: opacity 0.22s ease;
          }
          .story-machine {
            transform: translateX(-104%);
            transition: transform 0.55s cubic-bezier(0.55, 0, 0.8, 0.4);
          }
          .timeline-beam-track {
            transform: translateY(-50%) scaleX(0);
            transform-origin: 0 50%;
            transition: transform 0.35s ease-in;
          }
          [data-timeline-step] {
            opacity: 0;
            transform: translateX(-56px) scale(0.94);
            transition: opacity 0.25s ease, transform 0.35s ease;
          }
          [data-titled] .story-title > span, [data-titled] .story-title h3, [data-titled] .story-title h3 + * {
            opacity: 1;
            transition: opacity 1.4s ease;
          }
          [data-titled] .story-title h3 { transition-delay: 0.2s; }
          [data-titled] .story-title h3 + * { transition-delay: 0.45s; }
          [data-begun] .story-machine {
            transform: none;
            transition: transform 1.7s cubic-bezier(0.2, 0.62, 0.3, 1);
          }
          [data-begun] .timeline-beam-track {
            transform: translateY(-50%);
            transition: transform 1.1s cubic-bezier(0.6, 0, 0.4, 1) 1.35s;
          }
          [data-begun] [data-timeline-step] {
            opacity: 1;
            transform: none;
            transition: opacity 0.6s ease, transform 0.8s cubic-bezier(0.16, 0.84, 0.3, 1);
            transition-delay: calc(1.45s + var(--turn) * 0.14s);
          }
          section:not([data-near]) > .story-title { visibility: hidden; }
          @media (prefers-reduced-motion: reduce) {
            .story-machine, [data-begun] .story-machine, .timeline-beam-track, [data-begun] .timeline-beam-track,
            [data-timeline-step], [data-begun] [data-timeline-step] {
              transition: opacity 0.5s ease;
            }
            .story-machine, .timeline-beam-track { opacity: 0; transform: none; }
            .timeline-beam-track { transform: translateY(-50%); }
            [data-timeline-step] { transform: none; }
            [data-begun] .story-machine, [data-begun] .timeline-beam-track { opacity: 1; }
          }
          [data-timeline-step].is-lit .timeline-step-dot {
            transform: translate(-50%, -50%) scale(1.28);
            box-shadow: 0 0 18px #ff9b52, 0 0 6px #ffffff;
          }
          [data-timeline-step].is-lit .timeline-step-card {
            border-color: rgb(var(--accent-rgb) / 0.42);
            box-shadow: 0 16px 38px rgba(0, 0, 0, 0.55), 0 0 24px rgb(var(--accent-rgb) / 0.14);
          }
        `}</style>

        {/* Fixed to the screen, not to the section: it never scrolls, it only fades. */}
        <div className="story-title pointer-events-none fixed top-[68px] sm:top-[90px] left-[clamp(20px,5vw,56px)] z-30 flex flex-col gap-1">
          <span
            className="text-[10.5px] font-semibold uppercase tracking-[0.28em]"
            style={{ color: "#ffd8a6" }}
          >
            Experience Storyline
          </span>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="text-xl sm:text-2xl font-medium tracking-[-0.04em] text-white m-0">
              {title}
            </h3>
            <span className="text-xs font-mono text-white/85">
              {periodLabel} · Scroll down to follow
              <span className="zae-look font-mono"> · Drag to look around</span>
            </span>
          </div>
        </div>

        {/* Horizontal Slider Track */}
        <div
          ref={wholeSliderRef}
          className="timeline-slider flex items-center h-[580px] max-[600px]:h-[430px] pl-0 pr-[12vw] w-max shrink-0"
          style={{ willChange: "transform", transform: "translateZ(0)" }}
        >
          {/* ── Temporal Loom Lead-in: z-10 keeps dark metal rings cleanly in front of downstream beam glow ── */}
          <div
            className="story-machine relative z-10 w-[88vw] sm:w-[76vw] md:w-[64vw] lg:w-[780px] h-[580px] max-[600px]:h-[430px] shrink-0 mr-[-72px] sm:mr-[-124px]"
            style={{
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, #000 6%, #000 84%, transparent 100%)",
              maskImage:
                "linear-gradient(to right, transparent 0%, #000 6%, #000 84%, transparent 100%)",
              filter: "var(--loom-filter)",
            }}
          >
            <TemporalLoom
              className="w-full h-full"
              orientation="horizontal"
              alignOutputCenter
              transparentBackground
              intro
              arriveRef={arriveRef}
            />
          </div>

          {/* ── Timeline Track with Thick Plasma Beam starting cleanly after the Loom muzzle tip ── */}
          <div className="relative z-0 h-[580px] max-[600px]:h-[430px] flex items-center shrink-0">
            {/* Continuous full-length Experience Beam Track extending cleanly past the nozzle to Next Chapter */}
            <div
              className="timeline-beam-track pointer-events-none absolute -left-[58px] sm:-left-[182px] right-0 top-1/2 -translate-y-1/2 h-[120px] z-0"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0px, rgba(0,0,0,0.5) 45px, #000 120px, #000 100%)",
                maskImage:
                  "linear-gradient(to right, transparent 0px, rgba(0,0,0,0.5) 45px, #000 120px, #000 100%)",
              }}
            >
              {/* Ambient feathered plasma halo (gradient-feathered, zero GPU blur passes during scroll) */}
              <div
                className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[44px] max-[600px]:h-[32px]"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 0%, rgba(255,156,78,0.12) 28%, rgb(var(--accent-rgb) / 0.30) 50%, rgba(164,61,255,0.14) 72%, transparent 100%)",
                }}
              />
              {/* Ambient continuous orange plasma tube */}
              <div
                className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[14px] max-[600px]:h-[10px]"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 0%, rgba(255,176,104,0.44) 38%, rgb(var(--accent-rgb) / 0.52) 50%, rgba(186,104,255,0.28) 64%, transparent 100%)",
                }}
              />
              {/* Subtle base inner filament */}
              <div
                className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[3px]"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(255,228,196,0.46) 0%, rgba(255,192,132,0.28) 70%, rgba(212,170,255,0.22) 100%)",
                }}
              />

              {/* Pure GPU transform-driven energized Loom beam fill (zero per-frame mask/blur repaint) */}
              <div
                className="timeline-progress-fill absolute inset-0"
                style={{
                  transformOrigin: "0 50%",
                  transform: "scaleX(0.08)",
                  willChange: "transform",
                }}
              >
                <div
                  className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[48px] max-[600px]:h-[36px]"
                  style={{
                    background:
                      "linear-gradient(180deg, transparent 0%, rgba(255,168,92,0.22) 26%, rgba(255,142,64,0.46) 50%, rgb(var(--accent-rgb) / 0.22) 74%, transparent 100%)",
                  }}
                />
                <div
                  className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[16px] max-[600px]:h-[12px]"
                  style={{
                    background:
                      "linear-gradient(180deg, transparent 0%, rgba(255,172,96,0.62) 30%, #ff8a3d 50%, rgba(255,152,72,0.62) 70%, transparent 100%)",
                  }}
                />
                <div
                  className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[6px] max-[600px]:h-[4.5px]"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(255,216,176,0.65) 0%, #fff4e4 50%, rgba(255,192,128,0.65) 100%)",
                  }}
                />
                <div
                  className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2.5px]"
                  style={{
                    background: "linear-gradient(90deg, #fff5ea 0%, #ffffff 100%)",
                  }}
                />
              </div>

              {/* Tapered spearhead glow riding the beam tip */}
              <div
                className="timeline-progress-tip pointer-events-none absolute top-1/2 left-0 w-[120px] h-[36px] -ml-[48px]"
                style={{
                  transform: "translate3d(120px, -50%, 0)",
                  willChange: "transform",
                  background:
                    "radial-gradient(closest-side, rgba(255,244,228,0.92) 0%, rgba(255,168,92,0.5) 34%, rgb(var(--accent-rgb) / 0.16) 66%, transparent 100%)",
                }}
              />
            </div>

            {/* Sequence of alternating milestones */}
            <div className="flex items-center gap-[4vw] max-[600px]:gap-[5vw] relative z-10">
              {chronologicalItems.map((item, index) => {
                const isTop = index % 2 === 1;
                const [itemTitle, itemDesc] = item.content.includes(":")
                  ? item.content.split(":", 2)
                  : [item.content, ""];

                return (
                  <div
                    key={item.id}
                    data-timeline-step={index}
                    style={{ "--turn": Math.min(index, 3) } as CSSProperties}
                    className="relative w-[270px] max-[600px]:w-[220px] h-[420px] max-[600px]:h-[360px] shrink-0 flex items-center justify-center"
                  >
                    {/* Node Dot: Centered directly on top of the thick plasma beam */}
                    <div
                      className="timeline-step-dot absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 max-[600px]:w-3.5 max-[600px]:h-3.5 rounded-full z-20 ring-[3px] ring-[rgb(var(--space-ring))]/80"
                      style={{
                        background: "radial-gradient(circle, #fff8ee 0%, #ff9b52 55%, var(--accent) 100%)",
                        boxShadow: "0 0 14px rgba(255, 148, 72, 0.85)",
                      }}
                    />

                    {/* Connecting Stem: Exactly links the central dot to the card with ZERO gap */}
                    <div
                      className="absolute left-1/2 -translate-x-1/2 w-[2px] z-10"
                      style={{
                        backgroundColor: activeColor,
                        boxShadow: "0 0 8px rgb(var(--accent-rgb) / 0.75)",
                        height: "42px",
                        ...(isTop ? { bottom: "50%" } : { top: "50%" }),
                      }}
                    />

                    {/* Milestone Card */}
                    <div
                      className="absolute left-1/2 -translate-x-1/2 w-full z-15"
                      style={{
                        ...(isTop
                          ? { bottom: "calc(50% + 42px)" }
                          : { top: "calc(50% + 42px)" }),
                      }}
                    >
                      <div className="timeline-step-card p-4 max-[600px]:p-3 rounded-2xl border border-ink/10 shadow-xl hover:border-[color:rgb(var(--accent-rgb)/0.6)]">
                        <div className="flex items-center gap-2 mb-1.5">
                          <span
                            className="text-[11px] max-[600px]:text-[10px] font-bold px-2 py-0.5 rounded-full"
                            style={{
                              backgroundColor: "rgb(var(--accent-rgb) / 0.16)",
                              color: activeColor,
                            }}
                          >
                            {item.year} {item.month}
                          </span>
                        </div>
                        <h4 className="text-[13px] max-[600px]:text-[12px] font-bold leading-snug text-ink">
                          {itemTitle}
                        </h4>
                        {itemDesc && (
                          <p
                            className="text-[11.5px] max-[600px]:text-[10.5px] leading-relaxed mt-1"
                            style={{ color: mutedTextColor }}
                          >
                            {itemDesc.trim()}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* ── Final Destination: Next Chapter Card ── */}
              <div
                data-timeline-step={chronologicalItems.length}
                style={{ "--turn": 3 } as CSSProperties}
                className="relative z-20 w-[270px] max-[600px]:w-[220px] shrink-0 ml-[2vw] flex items-center justify-center"
              >
                <div className="timeline-step-card p-5 max-[600px]:p-4 rounded-2xl border border-[color:rgb(var(--accent-rgb)/0.45)] shadow-2xl text-center w-full">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[color:var(--accent)]">
                    Next Chapter
                  </span>
                  <h4 className="text-sm font-bold text-ink mt-1">
                    Active &amp; Expanding
                  </h4>
                  <p className="text-[11px] text-ink/75 mt-1.5 leading-relaxed">
                    Scaling practical AI workflows, prompt systems &amp; full-stack web builds.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
