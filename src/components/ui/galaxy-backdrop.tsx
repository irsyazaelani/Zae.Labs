"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { onSongAhead, sceneSrc, useSong } from "@/components/ui/song-themes";
import { createPanorama, type Panorama } from "@/components/ui/story-panorama";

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
  rgb: string;
  flare: boolean;
}

/**
 * The world behind the storyline: a full turn around the viewer that follows the
 * story, the pointer and the hand. It fades in over the end of the section before
 * `#experience` and out at `#certifications`. The sky with drifting embers is there
 * until the picture has arrived; the flat scene only where the turn cannot be drawn.
 */
export default function GalaxyBackdrop() {
  const rootRef = useRef<HTMLDivElement>(null);
  const wormRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLCanvasElement>(null);
  const panorama = useRef<Panorama | null>(null);
  const near = useRef(false);
  const [flat, setFlat] = useState(false);
  const song = useSong();
  const songNow = useRef(song);
  songNow.current = song;

  // Before the next picture is painted, so that the change of song already shows the new world.
  useLayoutEffect(() => {
    if (near.current) panorama.current?.show(song.scenes, song.vars.dusk);
  }, [song]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const canvases = Array.from(root.querySelectorAll<HTMLCanvasElement>("canvas.zae-stars"));
    const page = document.documentElement;

    let tried = false;
    let live = false;
    const world = () => {
      if (tried) return panorama.current;
      tried = true;
      panorama.current = worldRef.current && createPanorama(worldRef.current, {
        onReady: () => {
          root.dataset.pano = "on";
          page.dataset.pano = "on";
        },
        onLoss: () => delete root.dataset.pano,
        onFail: () => setFlat(true),
      });
      if (!panorama.current) setFlat(true);
      panorama.current?.live(live);
      return panorama.current;
    };
    const forgetAhead = onSongAhead((next, now) => (live ? panorama.current?.prepare(next.scenes, now) : undefined));

    // Fetched and handed to the graphics card in a quiet moment, long before anyone gets here:
    // doing that in the middle of a scroll would be felt as a hitch.
    const thrifty = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const fetchTimer = window.setTimeout(() => {
      const run = () => void world()?.prepare(songNow.current.scenes, true).catch(() => undefined);
      if (thrifty) return;
      if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(run, { timeout: 4000 });
      else run();
    }, 5000);

    const rand = mulberry32(20261211);
    const stars: StarDot[] = [];
    const starCount = 120;
    for (let i = 0; i < starCount; i++) {
      const tintPick = rand();
      // Match TemporalLoom star tints: cool ice-blue, warm neutral cream, amber highlight
      const rgb =
        tintPick < 0.52
          ? "255, 240, 214"
          : tintPick < 0.84
            ? "255, 220, 176"
            : "255, 200, 140";
      const bright = Math.pow(rand(), 4.2);
      stars.push({
        x: rand(),
        y: rand(),
        r: 0.55 + bright * 1.45,
        baseAlpha: 0.22 + bright * 0.72,
        rgb,
        flare: bright > 0.72,
      });
    }

    let scrollRaf = 0;
    let currentOpacity = 0;

    // Drawn once per size. The twinkle is an opacity animation on each layer,
    // which the compositor runs without repainting anything.
    const drawStars = () => {
      const w = Math.max(1, window.innerWidth);
      const h = Math.max(1, window.innerHeight);
      const dpr = Math.min(1.25, window.devicePixelRatio || 1);
      canvases.forEach((canvas, layer) => {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        for (let i = layer; i < stars.length; i += canvases.length) {
          const s = stars[i];
          const px = s.x * w;
          const py = s.y * h;
          if (s.flare) {
            const glowR = s.r * 4.2;
            const grad = ctx.createRadialGradient(px, py, 0, px, py, glowR);
            grad.addColorStop(0, `rgba(${s.rgb}, ${(s.baseAlpha * 0.55).toFixed(3)})`);
            grad.addColorStop(1, `rgba(${s.rgb}, 0)`);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(px, py, glowR, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = `rgba(${s.rgb}, ${s.baseAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    };

    const resize = () => {
      drawnW = window.innerWidth;
      drawnH = window.innerHeight;
      drawStars();
      panorama.current?.resize();
    };
    let drawnW = 0;
    let drawnH = 0;

    // Section edges in page coordinates. Measured only when the page changes
    // height, because reading them on every scroll frame forces extra layout.
    const edges = { enterEnd: 0, enterSpan: 1, exitStart: Infinity, exitSpan: 1 };
    let stale = true;
    const measure = () => {
      stale = false;
      const vh = window.innerHeight || 800;
      const y = window.scrollY;
      const storyEl = document.getElementById("experience");
      const certEl = document.getElementById("certifications");
      // Dusk falls over the last desert scene, which stays put and dissolves, before the storyline is half way in
      if (storyEl) {
        // While it is pinned the storyline is moved inside its spacer, which stays in place.
        const box = storyEl.parentElement?.classList.contains("pin-spacer") ? storyEl.parentElement : storyEl;
        edges.enterEnd = box.getBoundingClientRect().top + y - vh;
        edges.enterSpan = Math.max(240, vh * 0.55);
      }
      // Fade smoothly back to normal backdrop as Certifications enters after Experience unpins
      if (certEl) {
        edges.exitStart = certEl.getBoundingClientRect().top + y - vh * 0.4;
        edges.exitSpan = Math.max(240, vh * 0.6);
      }
    };
    const computeOpacity = (): number => {
      if (stale) measure();
      const y = window.scrollY;
      return Math.min(
        smoothstep01((y - edges.enterEnd) / edges.enterSpan),
        smoothstep01((edges.exitStart - y) / edges.exitSpan),
      );
    };

    // The worm climbs out of the sand once dusk has fallen, leans closer as the story goes on and dives before day breaks.
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let wormAt = -1;
    const syncWorm = () => {
      const y = window.scrollY;
      const story = clamp01((y - edges.enterEnd - edges.enterSpan) / Math.max(1, edges.exitStart - edges.enterEnd - edges.enterSpan));
      if (!calm) panorama.current?.travel(story);
      const worm = wormRef.current;
      if (!worm || calm) return;
      const rise = Math.min(
        smoothstep01((y - edges.enterEnd - edges.enterSpan * 0.7) / (edges.enterSpan * 1.1)),
        smoothstep01((edges.exitStart - y) / edges.exitSpan),
      );
      const at = rise + story;
      if (Math.abs(at - wormAt) < 0.0006) return;
      wormAt = at;
      worm.style.transform = `translate3d(${(-3 * story).toFixed(2)}%,${(78 * (1 - rise)).toFixed(2)}%,0) scale(${(1 + 0.12 * story).toFixed(4)})`;
    };

    const syncOpacity = () => {
      scrollRaf = 0;
      const next = computeOpacity();
      if (!near.current && edges.enterEnd > 0 && window.scrollY > edges.enterEnd - 3 * window.innerHeight) {
        near.current = true;
        world()?.show(songNow.current.scenes, songNow.current.vars.dusk);
      }
      if (next > 0.005) syncWorm();
      if (Math.abs(next - currentOpacity) < 0.0005) return;
      currentOpacity = next;
      root.style.opacity = next.toFixed(4);
      root.style.visibility = next > 0.005 ? "visible" : "hidden";
      live = next > 0.005;
      root.toggleAttribute("data-on", live);
      panorama.current?.live(live);
      // Fully covered by this backdrop: no need to keep drawing the one underneath.
      page.classList.toggle("zae-galaxy-full", next > 0.995);
    };

    const scheduleSync = () => {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(syncOpacity);
    };

    const onResize = () => {
      // Phones resize the viewport when the address bar slides away: ignore that.
      if (window.innerWidth !== drawnW || Math.abs(window.innerHeight - drawnH) > 160) resize();
      stale = true;
      scheduleSync();
    };

    resize();
    syncOpacity();
    const ro = new ResizeObserver(() => {
      stale = true;
      scheduleSync();
    });
    ro.observe(document.body);

    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("zae-nav-scroll-end", scheduleSync);

    // Looking around: hold any empty spot of the storyline and turn the world.
    // On a touch screen a swipe over the cards moves the story, so there it is the space above and below them.
    const hand = { id: -1, x: 0, y: 0, vx: 0, vy: 0, at: 0 };
    let held: Element | null = null;
    const onDown = (e: PointerEvent) => {
      if (!live || !root.dataset.pano || e.button !== 0 || held || !(e.target instanceof Element)) return;
      const story = e.target.closest("#experience");
      if (!story || e.target.closest('a,button,input,.timeline-step-card,[class*=":cursor-grab"]')) return;
      if (e.pointerType === "touch" && e.target.closest(".timeline-slider")) return;
      held = story;
      held.classList.add("zae-looking");
      Object.assign(hand, { id: e.pointerId, x: e.clientX, y: e.clientY, vx: 0, vy: 0, at: e.timeStamp });
    };
    const onMove = (e: PointerEvent) => {
      if (!live) return;
      if (held) {
        if (e.pointerId !== hand.id) return;
        const dx = e.clientX - hand.x;
        const dy = e.clientY - hand.y;
        const dt = Math.max(1, e.timeStamp - hand.at);
        hand.vx += (dx / dt - hand.vx) * 0.4;
        hand.vy += (dy / dt - hand.vy) * 0.4;
        Object.assign(hand, { x: e.clientX, y: e.clientY, at: e.timeStamp });
        panorama.current?.drag(dx, dy);
      } else if (e.pointerType === "mouse") {
        panorama.current?.lean((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
      }
    };
    const onUp = (e: PointerEvent) => {
      if (!held || e.pointerId !== hand.id) return;
      held.classList.remove("zae-looking");
      held = null;
      // Let go while moving and it swings on for a moment.
      if (e.type === "pointerup" && e.timeStamp - hand.at < 60) panorama.current?.drag(hand.vx * 220, hand.vy * 110);
    };
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);

    // Extra delayed sync after initial GSAP ScrollTrigger spacer layout stabilizes
    const initTimer = window.setTimeout(syncOpacity, 280);

    return () => {
      page.classList.remove("zae-galaxy-full");
      delete page.dataset.pano;
      delete root.dataset.pano;
      held?.classList.remove("zae-looking");
      forgetAhead();
      window.clearTimeout(fetchTimer);
      panorama.current?.destroy();
      panorama.current = null;
      near.current = false;
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      ro.disconnect();
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      window.clearTimeout(initTimer);
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("zae-nav-scroll-end", scheduleSync);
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
          "var(--space-bg)",
      }}
    >
      <div className="zae-under">
      {/* Left-upper violet & magenta deep-space nebula (echoes TemporalLoom plume palette) */}
      <div
        style={{
          position: "absolute",
          inset: "-12%",
          background:
            "var(--space-a)",
        }}
      />

      {/* Left-lower crimson/ember nebula */}
      <div
        style={{
          position: "absolute",
          inset: "-10%",
          background:
            "var(--space-b)",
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
            "var(--space-c)",
        }}
      />

      {/* Subtle cosmic dust lane contrast */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(95% 75% at 50% 50%, transparent 45%, var(--space-edge) 100%)",
        }}
      />

      <style>{`
        .zae-under{position:absolute;inset:0}
        /* As tall as the screen without its address bar, so that sliding it away uncovers nothing. */
        .zae-world{position:absolute;left:0;top:0;display:block;width:100%;height:100%;height:max(100%,100lvh);opacity:0;transition:opacity .7s ease}
        [data-pano=on]>.zae-world{opacity:1}
        [data-pano=on]>.zae-under{visibility:hidden;transition:visibility 0s .75s}
        [data-pano=on] .zae-stars{animation:none!important}
        :root[data-pano] #experience{cursor:grab;touch-action:pan-y pinch-zoom}
        :root[data-pano] #experience canvas{cursor:grab}
        :root[data-pano] #experience .timeline-step-card{cursor:auto}
        #experience .zae-look{display:none}
        @media (hover:hover) and (pointer:fine){:root[data-pano] #experience .zae-look{display:inline}}
        #experience.zae-looking,#experience.zae-looking *{cursor:grabbing!important;-webkit-user-select:none;user-select:none}
        .zae-stars{position:absolute;inset:0;display:block;width:100%;height:100%}
        [data-slot=galaxy-backdrop]:not([data-on]) *{animation-play-state:paused!important}
        @keyframes zaeTwinkle{0%,100%{opacity:.95}50%{opacity:.4}}
        .zae-stars:nth-of-type(2){animation:zaeTwinkle 4.6s ease-in-out infinite}
        .zae-stars:nth-of-type(3){animation:zaeTwinkle 7.3s ease-in-out -3s infinite}
        .zae-dune{--w:max(100%,118vh);position:absolute;bottom:0;left:calc((100% - var(--w)) * .7);width:var(--w);aspect-ratio:2/1}
        .zae-dune::before{content:"";position:absolute;inset:-30% -10% 0 20%;background:radial-gradient(38% 46% at 52% 62%,rgba(255,224,168,.62) 0%,rgba(255,190,120,.26) 42%,transparent 74%)}
        .zae-dune img{position:absolute;inset:0;display:block;width:100%;height:100%;max-width:none}
        .zae-worm{position:absolute;inset:0;transform-origin:70% 100%;will-change:transform}
        .zae-worm img{transform-origin:70% 100%;animation:zaeWorm 9s ease-in-out infinite alternate}
        @keyframes zaeWorm{from{transform:rotate(-1.1deg) translateY(.8%)}to{transform:rotate(1.3deg) translateY(-1%)}}
        @media (prefers-reduced-motion:reduce){.zae-stars,.zae-worm img{animation:none!important}}
      `}</style>
      <canvas className="zae-stars" />
      <canvas className="zae-stars" />
      <canvas className="zae-stars" />
      {flat && (
        <div className="zae-dune">
          <div ref={wormRef} className="zae-worm">
            <img data-scene="worm" src={sceneSrc("worm", song)} width={1800} height={900} alt="" decoding="async" {...{ fetchpriority: "low" }} draggable={false} />
          </div>
          <img data-scene="wormsand" src={sceneSrc("wormsand", song)} width={2000} height={1000} alt="" decoding="async" {...{ fetchpriority: "low" }} draggable={false} />
        </div>
      )}
      </div>
      <canvas ref={worldRef} className="zae-world" />
    </div>
  );
}
