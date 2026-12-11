"use client";

import React, { useEffect, useRef } from "react";

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothstep01(t: number): number {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface StarDot {
  x: number;
  y: number;
  r: number;
  baseAlpha: number;
  speed: number;
  phase: number;
  rgb: string;
  flare: boolean;
}

/**
 * Full-screen deep-space backdrop synchronized with scroll position:
 * smoothly transitions in across the bottom of `#about`, holds through
 * `#experience`, and fades back to normal Zae Labs backdrop at `#certifications`.
 */
export default function GalaxyBackdrop() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const rand = mulberry32(20261211);
    const stars: StarDot[] = [];
    const starCount = 190;
    for (let i = 0; i < starCount; i++) {
      const tintPick = rand();
      // Match TemporalLoom star tints: cool ice-blue, warm neutral cream, amber highlight
      const rgb =
        tintPick < 0.52
          ? "190, 212, 255"
          : tintPick < 0.84
            ? "244, 239, 230"
            : "255, 206, 158";
      const bright = Math.pow(rand(), 4.2);
      stars.push({
        x: rand(),
        y: rand(),
        r: 0.55 + bright * 1.45,
        baseAlpha: 0.22 + bright * 0.72,
        speed: 0.6 + rand() * 1.9,
        phase: rand() * Math.PI * 2,
        rgb,
        flare: bright > 0.72,
      });
    }

    let w = 1;
    let h = 1;
    let dpr = 1;
    let raf = 0;
    let scrollRaf = 0;
    let currentOpacity = 0;
    let running = false;

    const drawStars = (timeSec: number) => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const tw = reducedMotion
          ? 0.85
          : 0.62 + 0.38 * Math.sin(timeSec * s.speed + s.phase);
        const alpha = s.baseAlpha * tw;
        const px = s.x * w;
        const py = s.y * h;

        if (s.flare) {
          const glowR = s.r * 4.2;
          const grad = ctx.createRadialGradient(px, py, 0, px, py, glowR);
          grad.addColorStop(0, `rgba(${s.rgb}, ${Math.min(1, alpha * 0.55).toFixed(3)})`);
          grad.addColorStop(1, `rgba(${s.rgb}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(px, py, glowR, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(${s.rgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const stopLoop = () => {
      if (!running) return;
      running = false;
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const startLoop = () => {
      if (running || document.visibilityState !== "visible") return;
      if (reducedMotion) {
        drawStars(0);
        return;
      }
      running = true;
      const tick = (now: number) => {
        if (!running) return;
        drawStars(now * 0.001);
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const resize = () => {
      w = Math.max(1, window.innerWidth);
      h = Math.max(1, window.innerHeight);
      dpr = Math.min(1.5, window.devicePixelRatio || 1);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (currentOpacity > 0.015) drawStars(performance.now() * 0.001);
    };

    const computeOpacity = (): number => {
      const vh = window.innerHeight || 800;
      const aboutEl = document.getElementById("about") ?? document.getElementById("portfolio");
      const certEl = document.getElementById("certifications");
      const expEl = document.getElementById("experience");

      let enter = 1;
      if (aboutEl) {
        const rect = aboutEl.getBoundingClientRect();
        // Fade in gradually through the lower half of About as Experience approaches
        enter = smoothstep01((vh * 1.4 - rect.bottom) / Math.max(240, vh * 1.18));
      } else if (expEl) {
        const rect = expEl.getBoundingClientRect();
        enter = smoothstep01((vh * 1.0 - rect.top) / Math.max(240, vh * 0.75));
      }

      let exit = 1;
      if (certEl) {
        const rect = certEl.getBoundingClientRect();
        // Fade smoothly back to normal backdrop as Certifications enters after Experience unpins
        exit = smoothstep01((rect.top - vh * 0.25) / Math.max(240, vh * 0.75));
      }

      return Math.min(enter, exit);
    };

    const syncOpacity = () => {
      scrollRaf = 0;
      const next = computeOpacity();
      currentOpacity = next;
      root.style.opacity = next.toFixed(4);
      root.style.visibility = next > 0.005 ? "visible" : "hidden";

      if (next > 0.015) startLoop();
      else stopLoop();
    };

    const scheduleSync = () => {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(syncOpacity);
    };

    const onResize = () => {
      resize();
      scheduleSync();
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible" && currentOpacity > 0.015) startLoop();
      else stopLoop();
    };

    resize();
    syncOpacity();

    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("zae-nav-scroll-end", scheduleSync);
    document.addEventListener("visibilitychange", onVisibilityChange);

    // Extra delayed sync after initial GSAP ScrollTrigger spacer layout stabilizes
    const initTimer = window.setTimeout(syncOpacity, 280);

    return () => {
      stopLoop();
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      window.clearTimeout(initTimer);
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("zae-nav-scroll-end", scheduleSync);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-slot="galaxy-backdrop"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        overflow: "hidden",
        opacity: 0,
        visibility: "hidden",
        willChange: "opacity",
        background:
          "radial-gradient(120% 100% at 50% 50%, #050510 0%, #030309 58%, #010206 100%)",
      }}
    >
      {/* Left-upper violet & magenta deep-space nebula (echoes TemporalLoom plume palette) */}
      <div
        style={{
          position: "absolute",
          inset: "-12%",
          background:
            "radial-gradient(48% 42% at 14% 26%, rgba(118, 36, 152, 0.24) 0%, rgba(72, 22, 108, 0.11) 46%, transparent 78%)",
        }}
      />

      {/* Left-lower crimson/ember nebula */}
      <div
        style={{
          position: "absolute",
          inset: "-10%",
          background:
            "radial-gradient(46% 38% at 18% 78%, rgba(132, 32, 48, 0.20) 0%, rgba(76, 18, 56, 0.08) 50%, transparent 80%)",
        }}
      />

      {/* Center-left warm cosmic horizon glow behind the Loom core */}
      <div
        style={{
          position: "absolute",
          inset: "-8%",
          background:
            "radial-gradient(42% 34% at 38% 50%, rgba(212, 104, 42, 0.17) 0%, rgba(168, 70, 26, 0.08) 44%, transparent 78%)",
        }}
      />

      {/* Right sapphire & teal nebula continuing behind Experience milestones */}
      <div
        style={{
          position: "absolute",
          inset: "-10%",
          background:
            "radial-gradient(54% 48% at 84% 48%, rgba(28, 86, 156, 0.20) 0%, rgba(18, 48, 108, 0.09) 48%, transparent 82%)",
        }}
      />

      {/* Subtle cosmic dust lane contrast */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(95% 75% at 50% 50%, transparent 45%, rgba(1, 2, 6, 0.55) 100%)",
        }}
      />

      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          display: "block",
          width: "100%",
          height: "100%",
        }}
      />
    </div>
  );
}
