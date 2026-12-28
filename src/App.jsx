import { useState, useEffect, useLayoutEffect, useRef, lazy } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue, animate } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
}
import { Code2, Bot, Video, Zap, ArrowRight, Search, ChevronDown, ExternalLink, BookOpen, Wrench, GraduationCap, Copy, Check, Cpu, Sparkles, Terminal, Activity, Server } from "lucide-react";
import { FaDatabase, FaGithub, FaMicroscope, FaRobot, FaCheckCircle, FaSpotify, FaDiscord, FaInstagram, FaTiktok, FaYoutube, FaFacebook, FaBook, FaLinkedin, FaTwitter, FaEnvelope } from "react-icons/fa";

// Lazy-load heavy 3D / canvas widgets to eliminate main-thread parse lag on low-end mobile devices
const WorksWheel = lazy(() => import("./components/ui/works-wheel"));
const GlyphPortal = lazy(() => import("./components/ui/glyph-portal"));
const Timeline = lazy(() => import("./components/ui/timeline"));
const GlassFolder = lazy(() => import("./components/ui/glass-folder-cards"));
const ChatView = lazy(() => import("./components/chat/chat-view"));
const BuildsPromptsShowcase = lazy(() => import("./components/ui/builds-prompts-showcase"));
import { LIQUID_GLASS_NAVBAR_PROMPT } from "./data/liquid-glass-navbar-prompt";
import { LiquidNavbar, NimbusIcons } from "./components/ui/liquid-glass-navbar";
import GalaxyBackdrop from "./components/ui/galaxy-backdrop";
import ZaeLogo from "./components/ui/zae-logo";
import ZaeLogoIntro from "./components/ui/zae-logo-intro";
import { ParallaxScene, useSmoothScroll } from "./components/ui/parallax-scrolling";
import { DotOrnithopter } from "./components/ui/dot-ornithopter";
import { DesertScene } from "./components/ui/desert-scene";
import { SongPlayer } from "./components/ui/song-player";
import { SuitReveal } from "./components/ui/suit-reveal";
import { SONG_CSS, useSong } from "./components/ui/song-themes";
import IconFolder from "./components/ui/icon-folder";
import { Deferred, startDeferred, flushDeferred, useSkipOffscreen } from "./components/ui/deferred";

// ─── Asset URLs ───────────────────────────────────────────────────────────────
const PROFILE_PHOTO = "/Zae.webp";

const GLOBAL_CSS = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html {
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
    overflow-x: clip;
  }
  body {
    font-family: 'Inter', sans-serif;
    color: var(--ink);
    overflow-x: clip;
    -webkit-tap-highlight-color: transparent;
    -webkit-overflow-scrolling: touch;
  }
  .font-playfair { font-family: 'Playfair Display', serif; font-style: italic; }
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: rgb(var(--page)); }
  ::-webkit-scrollbar-thumb { background: rgb(var(--surface) / 0.7); border-radius: 10px; }

  @keyframes heroReveal {
    0%  { opacity:0; transform:translateY(28px); filter:blur(12px); }
    100%{ opacity:1; transform:translateY(0); filter:blur(0); }
  }
  @keyframes heroFadeUp {
    0%  { opacity:0; transform:translateY(20px); }
    100%{ opacity:1; transform:translateY(0); }
  }
  @keyframes heroZoom {
    0%  { transform:scale(1.12); }
    100%{ transform:scale(1); }
  }
  @keyframes floatY {
    0%,100% { transform: translateY(0px); }
    50%     { transform: translateY(-14px); }
  }

  .hero-anim { opacity:0; animation-fill-mode:forwards; animation-timing-function:cubic-bezier(0.16,1,0.3,1); }
  .zae-intro .hero-anim { animation-play-state:paused !important; }
  .zae-landing .zae-title { filter:none !important; }
  .hero-reveal { animation-name:heroReveal; animation-duration:1.1s; }
  .hero-fade   { animation-name:heroFadeUp; animation-duration:1s; }
  .hero-zoom   { animation:heroZoom 1.8s cubic-bezier(0.16,1,0.3,1) forwards; }
  .float-anim  { animation: floatY 8s ease-in-out infinite; }

  @media (prefers-reduced-motion: reduce) {
    .hero-anim, .hero-zoom, .float-anim { animation:none; opacity:1; }
  }

  .search-input-styled {
    width:100%; padding:14px 20px 14px 48px;
    border-radius:9999px; border:1px solid rgb(var(--ink-rgb) / 0.13);
    background:rgb(var(--surface) / 0.44); color:var(--ink); font-size:14px;
    outline:none; font-family:'Inter',sans-serif;
    transition: all 0.3s;
  }
  .search-input-styled::placeholder { color: rgb(var(--ink-rgb) / 0.6); }
  .search-input-styled:focus { border-color:rgb(var(--accent-rgb) / 0.5); background:rgb(var(--surface) / 0.48); }

  .tool-link-card { text-decoration:none; }
  .tool-link-card:hover .tool-card-inner {
    border-color: rgb(var(--accent-rgb) / 0.40) !important;
    background: rgb(var(--surface) / 0.63) !important;
    box-shadow: 0 8px 32px rgb(var(--shade) / 0.11), inset 0 1px 0 rgb(255 255 255 / .6) !important;
    transform: translateY(-4px) !important;
  }

  .glass-panel { position: relative; isolation: isolate; }
  .glass-panel::before {
    content: "";
    position: absolute; inset: 0; border-radius: inherit;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='matrix' values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    background-size: 120px 120px;
    opacity: 0.04;
    mix-blend-mode: overlay;
    pointer-events: none;
    z-index: 0;
  }
  .glass-panel::after {
    content: "";
    position: absolute; inset: 0; border-radius: inherit;
    background: linear-gradient(155deg, rgb(255 255 255 / 0.6) 0%, rgb(255 255 255 / 0.12) 22%, rgb(255 255 255 / 0) 45%);
    pointer-events: none;
    z-index: 0;
  }
  .glass-panel > * { position: relative; z-index: 1; }

  @supports (backdrop-filter: blur(14px)) or (-webkit-backdrop-filter: blur(14px)) {
    .glass-panel {
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
    }
  }

  /* Mobile / Low-end Phone Performance Optimizations */
  @media (max-width: 768px) {
    .glass-panel::before { display: none !important; }
    .glass-panel,
    .zae-skyline-widget,
    .zae-mobile-flat,
    .mo-surface {
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
    }
    .glass-panel {
      background: rgb(var(--surface) / 0.9) !important;
    }
    .scroll-deco,
    .zae-ambient-noise {
      display: none !important;
    }
    .zae-ambient-orb-a,
    .zae-ambient-orb-b {
      animation: none !important;
    }
  }

  @keyframes zaeSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  @keyframes zaeSpinRev { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
  @keyframes zaePulse { 0%,100% { opacity: 0.55; } 50% { opacity: 1; } }

  .zae-ai-shell { display: grid; grid-template-columns: 220px 1fr; width: 100%; }
  /* Fix: grid items default to min-width:auto, which lets long chat content
     force the track wider than its container and get clipped on mobile. */
  .zae-ai-shell > * { min-width: 0; }
  .zae-ai-avatar-panel { display: flex; flex-direction: column; min-width: 0; }
  .zae-ai-body { min-width: 0; }
  .zae-ai-scroll { min-width: 0; }
  .zae-ai-scroll::-webkit-scrollbar { width: 4px; }
  .zae-ai-scroll::-webkit-scrollbar-thumb { background: rgb(var(--surface) / 0.7); border-radius: 10px; }
  .zae-ai-input-row { min-width: 0; }
  .zae-ai-msg { min-width: 0; overflow-wrap: break-word; word-break: break-word; }

  @media (max-width: 640px) {
    .zae-ai-shell { grid-template-columns: 1fr !important; width: 100% !important; max-width: 100% !important; }
    .zae-ai-avatar-panel {
      flex-direction: row !important;
      padding: 12px 14px !important;
      gap: 10px !important;
      border-right: none !important;
      border-bottom: 1px solid rgb(var(--ink-rgb) / 0.09);
    }
    .zae-ai-avatar-panel .zae-ai-orb { width: 44px !important; height: 44px !important; }
    .zae-ai-scroll { padding: 12px 12px 6px !important; max-height: 260px !important; }
    .zae-ai-msg { font-size: 12.5px !important; max-width: 92% !important; }
    .zae-ai-input-row { padding: 8px 8px !important; gap: 5px !important; flex-wrap: nowrap !important; }
    .zae-ai-input-row input { font-size: 12.5px !important; padding: 8px 10px !important; }
    .zae-ai-input-row button { width: 28px !important; height: 28px !important; flex-shrink: 0 !important; }
  }

  @media (max-width: 768px) {
    .about-section-container {
      padding: 64px 20px !important;
    }
    .about-stats-grid {
      grid-template-columns: repeat(3, 1fr) !important;
      gap: 8px !important;
    }
    .about-stat-card {
      padding: 14px 10px !important;
      border-radius: 16px !important;
    }
    .about-stat-num {
      font-size: 20px !important;
    }
    .about-stat-label {
      font-size: 11px !important;
    }
  }
  @media (max-width: 480px) {
    .about-section-container {
      padding: 48px 16px !important;
    }
    .about-stats-grid {
      grid-template-columns: repeat(3, 1fr) !important;
      gap: 6px !important;
    }
    .about-stat-card {
      padding: 12px 6px !important;
      border-radius: 14px !important;
    }
    .about-stat-num {
      font-size: 17px !important;
    }
    .about-stat-label {
      font-size: 10px !important;
    }
  }

  @keyframes photoReveal {
    0% { opacity: 0; transform: scale(0.92) translateY(24px); filter: blur(10px); }
    100% { opacity: 1; transform: scale(1) translateY(0); filter: blur(0); }
  }
  .photo-reveal { animation: photoReveal 0.9s cubic-bezier(0.16,1,0.3,1) forwards; }

  @keyframes infoCardReveal {
    0% { opacity: 0; transform: translate(24px, 20px) scale(0.92); }
    100% { opacity: 1; transform: translate(0, 0) scale(1); }
  }
  .portfolio-info-card {
    opacity: 0;
    animation: infoCardReveal 0.7s cubic-bezier(0.16,1,0.3,1) forwards;
    animation-delay: 0.55s;
  }

  @media (prefers-reduced-motion: reduce) {
    .photo-reveal, .portfolio-info-card { animation: none; opacity: 1; }
  }

  .cert-folder-grid {
    display: grid;
    grid-template-columns: repeat(3, auto);
    justify-content: center;
    align-items: end;
    gap: 56px 36px;
  }
  @media (max-width: 1120px) {
    .cert-folder-grid {
      grid-template-columns: repeat(2, auto);
      gap: 72px 32px;
    }
  }
  @media (max-width: 720px) {
    .cert-folder-grid {
      grid-template-columns: auto;
      gap: 68px;
    }
  }
  .tools-bento-layout {
    display: grid;
    grid-template-columns: minmax(300px, 370px) minmax(0, 1fr);
    gap: 28px;
    align-items: stretch;
  }
  .tools-header-block {
    text-align: left;
  }
  .tools-control-card {
    border-radius: 28px;
    border: 1px solid rgb(var(--ink-rgb) / 0.13);
    background: rgb(var(--surface) / 0.44);
    padding: clamp(24px, 3vw, 34px);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 28px;
  }
  .tools-stage-panel {
    position: relative;
    min-width: 0;
    border-radius: 28px;
    border: 1px solid rgb(var(--ink-rgb) / 0.11);
    background: rgb(var(--surface) / 0.39);
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  @media (max-width: 1024px) {
    .tools-bento-layout {
      grid-template-columns: minmax(0, 1fr);
      gap: 24px;
    }
    .tools-header-block {
      text-align: center;
    }
    .tools-header-block p {
      margin-left: auto;
      margin-right: auto;
    }
  }

  .exp-dropdown-content {
    max-height: 0; overflow: hidden; opacity: 0;
    transition: max-height 0.45s ease, opacity 0.35s ease;
  }
  .exp-dropdown-content.open { max-height: 900px; opacity: 1; }

  .nav-link-item { text-decoration:none; }
  .footer-link-item { text-decoration:none; }
  a { text-decoration:none; }

  .scroll-deco { transition: opacity 0.3s ease; }
  @media (max-width: 640px) {
    .scroll-deco { transform: scale(0.5); }
  }
  @media (min-width: 641px) and (max-width: 1024px) {
    .scroll-deco { transform: scale(0.75); }
  }

  /* ─── Atmospheric Studio Backdrop & Section Framing ─── */
  body { background: rgb(var(--page)); }
  @keyframes ambientDriftA {
    0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
    50%      { transform: translate3d(-4%, 4%, 0) scale(1.06); }
  }
  @keyframes ambientDriftB {
    0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
    50%      { transform: translate3d(5%, -4%, 0) scale(1.05); }
  }
  .zae-ambient-orb-a {
    animation: ambientDriftA 24s ease-in-out infinite;
    will-change: transform;
  }
  .zae-ambient-orb-b {
    animation: ambientDriftB 28s ease-in-out infinite;
    will-change: transform;
  }
  .zae-ambient-grid {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(to right, rgb(var(--ink-rgb) / 0.04) 1px, transparent 1px),
      linear-gradient(to bottom, rgb(var(--ink-rgb) / 0.04) 1px, transparent 1px),
      radial-gradient(circle, rgb(var(--ink-rgb) / 0.05) 1px, transparent 1px);
    background-size: 72px 72px, 72px 72px, 24px 24px;
    -webkit-mask-image: radial-gradient(ellipse 90% 80% at 50% 45%, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.35) 70%, transparent 100%);
    mask-image: radial-gradient(ellipse 90% 80% at 50% 45%, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.35) 70%, transparent 100%);
  }
  .zae-ambient-noise {
    position: absolute;
    inset: 0;
    opacity: 0.035;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E");
    background-size: 160px 160px;
  }
  .zae-section-divider::before { content: none; }
  .zae-galaxy-full .zae-ambient { visibility: hidden; }
  .zae-galaxy-full .zae-ambient > * { animation-play-state: paused; }
  @media (prefers-reduced-motion: reduce) {
    .zae-ambient-orb-a, .zae-ambient-orb-b { animation: none; }
  }
`;

// ─── Atmospheric Studio Backdrop ─────────────────────────────────────────────
function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="zae-ambient"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        overflow: "hidden",
        background:
          "var(--page-bg)",
      }}
    >
      <div className="zae-ambient-grid" />
      <div
        className="zae-ambient-orb-a"
        style={{
          position: "absolute",
          top: "-14%",
          right: "-10%",
          width: "min(72vw, 760px)",
          height: "min(72vw, 760px)",
          borderRadius: "50%",
          background:
            "var(--glow-a)",
        }}
      />
      <div
        className="zae-ambient-orb-b"
        style={{
          position: "absolute",
          top: "32%",
          left: "-16%",
          width: "min(68vw, 720px)",
          height: "min(68vw, 720px)",
          borderRadius: "50%",
          background:
            "var(--glow-b)",
        }}
      />
      <div
        className="zae-ambient-orb-a"
        style={{
          position: "absolute",
          bottom: "-18%",
          right: "8%",
          width: "min(64vw, 680px)",
          height: "min(64vw, 680px)",
          borderRadius: "50%",
          background:
            "var(--glow-c)",
          animationDelay: "-12s",
        }}
      />
      <div className="zae-ambient-noise" />
    </div>
  );
}

// ─── Scroll-linked Rotating Object (Compositor-accelerated, 0% CPU JS loop) ─────
function ScrollSpin({ size = 280, accent = "var(--accent)", reverse = false, dim = 1, variant = "orbit" }) {
  const outerAnim = reverse ? "zaeSpinRev 40s linear infinite" : "zaeSpin 40s linear infinite";
  const midAnim = reverse ? "zaeSpin 24s linear infinite" : "zaeSpinRev 24s linear infinite";

  let shape;
  if (variant === "diamond") {
    shape = (
      <>
        <div style={{ position:"absolute", inset:0, animation: outerAnim, willChange:"transform" }}>
          <svg viewBox="0 0 200 200" width="100%" height="100%" fill="none">
            <rect x="24" y="24" width="152" height="152" rx="16" transform="rotate(45 100 100)" stroke={accent} strokeOpacity="0.55" strokeWidth="1.6" strokeDasharray="5 11" />
            <rect x="90" y="2" width="20" height="20" rx="4" fill={accent} fillOpacity="0.85" transform="rotate(45 100 12)" />
          </svg>
        </div>
        <div style={{ position:"absolute", inset:"20%", animation: midAnim, willChange:"transform" }}>
          <svg viewBox="0 0 200 200" width="100%" height="100%" fill="none">
            <rect x="14" y="14" width="172" height="172" rx="12" transform="rotate(45 100 100)" stroke="var(--ink)" strokeOpacity="0.30" strokeWidth="1.3" />
          </svg>
        </div>
      </>
    );
  } else if (variant === "triangle") {
    shape = (
      <>
        <div style={{ position:"absolute", inset:0, animation: outerAnim, willChange:"transform" }}>
          <svg viewBox="0 0 200 200" width="100%" height="100%" fill="none">
            <polygon points="100,6 189,176 11,176" stroke={accent} strokeOpacity="0.55" strokeWidth="1.6" strokeDasharray="4 10" strokeLinejoin="round" />
            <circle cx="100" cy="6" r="5" fill={accent} fillOpacity="0.85" />
          </svg>
        </div>
        <div style={{ position:"absolute", inset:"22%", animation: midAnim, willChange:"transform" }}>
          <svg viewBox="0 0 200 200" width="100%" height="100%" fill="none">
            <polygon points="100,12 182,168 18,168" stroke="var(--ink)" strokeOpacity="0.28" strokeWidth="1.3" strokeLinejoin="round" />
          </svg>
        </div>
      </>
    );
  } else if (variant === "arc") {
    shape = (
      <>
        <div style={{ position:"absolute", inset:0, animation: outerAnim, willChange:"transform" }}>
          <svg viewBox="0 0 200 200" width="100%" height="100%" fill="none">
            <circle cx="100" cy="100" r="96" stroke={accent} strokeOpacity="0.6" strokeWidth="2.2" strokeDasharray="66 224" strokeLinecap="round" />
            <circle cx="100" cy="100" r="68" stroke="var(--ink)" strokeOpacity="0.22" strokeWidth="1.4" strokeDasharray="36 180" strokeLinecap="round" />
          </svg>
        </div>
        <div style={{ position:"absolute", inset:"14%", animation: midAnim, willChange:"transform" }}>
          <svg viewBox="0 0 200 200" width="100%" height="100%" fill="none">
            <circle cx="100" cy="100" r="96" stroke={accent} strokeOpacity="0.32" strokeWidth="1.2" strokeDasharray="16 26" />
          </svg>
        </div>
      </>
    );
  } else if (variant === "grid") {
    const pts = [30, 70, 110, 150, 170];
    const dots = [];
    pts.forEach((cy, r) => pts.forEach((cx, c) => {
      if ((r + c) % 2 === 0) {
        const key = `${r}-${c}`;
        const big = (r + c) % 4 === 0;
        dots.push(<circle key={key} cx={cx} cy={cy} r={big ? 3.6 : 1.9} fill={big ? accent : "var(--ink)"} fillOpacity={big ? 0.85 : 0.32} />);
      }
    }));
    shape = (
      <div style={{ position:"absolute", inset:0, animation: outerAnim, willChange:"transform" }}>
        <svg viewBox="0 0 200 200" width="100%" height="100%" fill="none">{dots}</svg>
      </div>
    );
  } else {
    shape = (
      <>
        <div style={{ position:"absolute", inset:0, animation: outerAnim, willChange:"transform" }}>
          <svg viewBox="0 0 200 200" width="100%" height="100%" fill="none">
            <circle cx="100" cy="100" r="97" stroke={accent} strokeOpacity="0.55" strokeWidth="1.6" strokeDasharray="3 11" />
            <circle cx="100" cy="3" r="5.2" fill={accent} fillOpacity="0.9" />
            <circle cx="100" cy="197" r="3.2" fill="var(--ink)" fillOpacity="0.45" />
          </svg>
        </div>
        <div style={{ position:"absolute", inset:"16%", animation: midAnim, willChange:"transform" }}>
          <svg viewBox="0 0 200 200" width="100%" height="100%" fill="none">
            <circle cx="100" cy="100" r="97" stroke="var(--ink)" strokeOpacity="0.28" strokeWidth="1.3" />
            <circle cx="196" cy="100" r="4" fill={accent} fillOpacity="0.75" />
          </svg>
        </div>
        <div style={{ position:"absolute", inset:"36%", borderRadius:"50%", border:`1px solid ${accent}`, opacity:0.32 }} />
      </>
    );
  }

  return (
    <div className="scroll-deco" style={{ position:"relative", width:size, height:size, pointerEvents:"none", opacity:dim }}>
      {shape}
    </div>
  );
}

// ─── Navigation ───────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { label: "Home",       href: "#hero",       icon: NimbusIcons.home,  fx: "glow" },
  { label: "About",      href: "#portfolio",  icon: NimbusIcons.user,  fx: "wave" },
  { label: "Experience", href: "#experience", icon: NimbusIcons.globe, fx: "spin" },
  { label: "Tools",      href: "#tools",      icon: NimbusIcons.drop,  fx: "drop" },
  { label: "Prompts",    href: "#prompts",    icon: NimbusIcons.plane, fx: "plane" },
];

function Nav({ unlocked }) {
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  // The bar is over the hero or the storyline, which have a deep sky behind them.
  const [place, setPlace] = useState("hero");
  const { deepSky } = useSong();
  const onDeep = place === "story" || (place === "hero" && deepSky);
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 960 : false
  );

  // Too narrow for the full bar with labels beside the icons
  const [isPhone, setIsPhone] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const syncCompact = () => {
      setIsCompact(window.innerWidth < 960);
      setIsPhone(window.innerWidth < 640);
    };
    syncCompact();
    window.addEventListener("resize", syncCompact, { passive: true });
    return () => window.removeEventListener("resize", syncCompact);
  }, []);

  useEffect(() => {
    let rafId = 0;
    // Section positions, measured again only when the page changes height.
    let entries = null;
    const measureEntries = (y) => {
      const box = document.getElementById("experience");
      if (box) {
        const { top, bottom } = (box.parentElement?.classList.contains("pin-spacer") ? box.parentElement : box).getBoundingClientRect();
        story = [top + y - window.innerHeight * 0.4, bottom + y - window.innerHeight * 0.5];
      }
      return NAV_LINKS.map(({ label, href }) => {
        const id = href.slice(1);
        const el = document.getElementById(id);
        if (!el) return null;
        const target = el.parentElement?.classList?.contains("pin-spacer") ? el.parentElement : el;
        return { label, top: target.getBoundingClientRect().top + y };
      }).filter(Boolean).sort((a, b) => a.top - b.top);
    };
    let story = [Infinity, Infinity];
    const placeAt = (y) => {
      if (y < window.innerHeight * 0.62) return "hero";
      return y > story[0] && y < story[1] ? "story" : "page";
    };
    const syncNav = () => {
      rafId = 0;
      const y = window.scrollY;
      setScrolled((prev) => (prev === (y > 20) ? prev : y > 20));
      if (!entries) entries = measureEntries(y);
      setPlace(placeAt(y));
      if (window.__zaeNavScrolling) return;
      if (y < 120) {
        setActive((prev) => (prev === "Home" ? prev : "Home"));
        return;
      }
      const probe = y + window.innerHeight * 0.35;
      if (!entries) entries = measureEntries(y);

      let current = "Home";
      for (const entry of entries) {
        if (probe >= entry.top) current = entry.label;
      }
      setActive((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(syncNav);
    };

    const onNavActive = (e) => {
      const id = e?.detail?.id;
      const found = NAV_LINKS.find((item) => item.href === `#${id}`);
      if (found) setActive(found.label);
    };

    const ro = new ResizeObserver(() => { entries = null; });
    ro.observe(document.body);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("zae-nav-scroll-end", syncNav);
    window.addEventListener("zae-nav-active", onNavActive);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("zae-nav-scroll-end", syncNav);
      window.removeEventListener("zae-nav-active", onNavActive);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const activeIndex = Math.max(0, NAV_LINKS.findIndex((item) => item.label === active));

  return (
    <>
      <nav
        className={`zae-top-nav ${scrolled ? "is-scrolled" : ""}`}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: scrolled ? "12px 24px" : "16px 24px",
          background: scrolled
            ? "linear-gradient(180deg, rgb(var(--nav-veil) / 0.8) 0%, rgb(var(--nav-veil) / 0.3) 70%, rgb(var(--nav-veil) / 0) 100%)"
            : "transparent",
          color: onDeep ? "#fff6ea" : "var(--ink)",
          "--nav-veil": onDeep ? "var(--dusk)" : "var(--page)",
          transition: "color 0.35s ease, padding 0.35s cubic-bezier(0.16,1,0.3,1), background 0.35s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        {/* Logo */}
        <a href="#hero" style={{ display:"flex",alignItems:"center",gap:10,position:"relative",zIndex:2 }} onClick={() => setActive("Home")}>
          <ZaeLogo height={44} ink="currentColor" />
        </a>

        {/* Song + Follow CTA — consistent on desktop & mobile */}
        <div style={{ display:"flex",alignItems:"center",gap:10,position:"relative",zIndex:2 }}>
        {unlocked && <SongPlayer />}
        <a
          href="https://www.instagram.com/irsyazaelani/"
          target="_blank"
          rel="noopener noreferrer"
          className="zae-follow-btn"
          style={{
            position:"relative", zIndex:2,
            background:"var(--ink)", color:"rgb(var(--surface))", fontSize:13, fontWeight:600,
            padding:"10px 22px", borderRadius:9999, transition:"background 0.25s ease, opacity 0.45s ease, transform 0.45s ease",
            opacity: unlocked ? 1 : 0,
            pointerEvents: unlocked ? "auto" : "none",
            transform: unlocked ? "translateY(0px)" : "translateY(-12px)",
          }}
          onMouseEnter={e => e.currentTarget.style.background="var(--accent)"}
          onMouseLeave={e => e.currentTarget.style.background="var(--ink)"}
        >Follow</a>
        </div>
      </nav>

      {/* Unified Liquid Glass Nav Bar — centered top on PC (>=960px), floating bottom dock on mobile (<960px) */}
      <div
        className={`zae-liquid-dock ${scrolled ? "is-scrolled" : ""}`}
        style={{
          position: "fixed",
          left: "50%",
          zIndex: 100,
          opacity: unlocked ? 1 : 0,
          pointerEvents: unlocked ? "auto" : "none",
          transform: unlocked
            ? "translateX(-50%) translateY(0px)"
            : isCompact
              ? "translateX(-50%) translateY(16px)"
              : "translateX(-50%) translateY(-12px)",
          transition: "opacity 0.45s ease, transform 0.45s cubic-bezier(0.16,1,0.3,1), top 0.35s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        <LiquidNavbar
          tone={onDeep ? "dark" : "light"}
          compact={false}
          stacked={isPhone}
          items={NAV_LINKS}
          active={activeIndex}
          onChange={(_idx, item) => setActive(item.label)}
        />
      </div>

      <style>{`
        .zae-liquid-dock {
          top: 10px;
          bottom: auto;
        }
        .zae-liquid-dock.is-scrolled {
          top: 6px;
        }
        @media(max-width:959px){
          .zae-top-nav {
            padding: 12px 18px !important;
          }
          .zae-top-nav.is-scrolled {
            background: linear-gradient(180deg, rgb(var(--nav-veil) / 0.84) 0%, rgb(var(--nav-veil) / 0.34) 72%, rgb(var(--nav-veil) / 0) 100%) !important;
          }
          .zae-follow-btn {
            padding: 8px 16px !important;
            font-size: 12px !important;
          }
          .zae-liquid-dock,
          .zae-liquid-dock.is-scrolled {
            top: auto;
            bottom: max(12px, env(safe-area-inset-bottom));
          }
        }
      `}</style>
    </>
  );
}

// ─── Animated Zae Labs Title (Interactive Kinetic Glyphs) ──────────────────────
// The logo intro flies its letters onto the [data-hero-glyph] elements, so they stay still at load.
function AnimatedZaeLabsTitle() {
  const { accent, deepSky } = useSong();
  const letters = [
    { char: "Z" },
    { char: "a" },
    { char: "e" },
    { char: "\u00A0" },
    { char: "L" },
    { char: "a" },
    { char: "b" },
    { char: "s" },
    { char: ".", isDot: true },
  ];

  return (
    <h1 style={{ color: deepSky ? "#fff" : "var(--ink)", lineHeight: 0.95, margin: 0, userSelect: "none" }}>
      <span
        className="zae-title"
        style={{
          display: "inline-flex",
          alignItems: "baseline",
          fontSize: "var(--title)",
          fontWeight: 700,
          letterSpacing: "-0.05em",
          cursor: "default",
          filter: "drop-shadow(0 10px 30px rgba(0,0,0,0.25))",
          transition: "filter 0.8s ease",
        }}
      >
        {letters.map(({ char, isDot }, idx) => (
          <motion.span
            key={idx}
            className={isDot ? "font-playfair" : ""}
            data-hero-glyph={char === "\u00A0" ? undefined : ""}
            whileHover={{
              y: -14,
              scale: 1.14,
              color: accent,
              textShadow: `0 0 40px ${accent}cc, 0 0 80px ${accent}66`,
              transition: { duration: 0.2 },
            }}
            style={{
              display: "inline-block",
              fontWeight: isDot ? 400 : 700,
              cursor: "pointer",
              willChange: "transform, opacity",
            }}
          >
            {char}
          </motion.span>
        ))}
      </span>
    </h1>
  );
}

// ─── Hero (Zae Labs) ─────────────────────────────────────────────────────────
const LABS_TEXT = "Zae Labs builds practical AI workflows, web experiments, and prompt systems that help creators build faster with modern tools.";

function HeroSection() {
  const { deepSky } = useSong();
  const lineShadow = deepSky ? "0 1px 14px rgba(40,10,6,0.6)" : "0 0 3px rgb(var(--surface) / 0.7), 0 0 14px rgb(var(--surface) / 0.95), 0 0 30px rgb(var(--surface) / 0.7)";
  const lineColor = deepSky ? "#fff6ea" : "var(--ink)";
  return (
    <ParallaxScene
      id="hero"
      title={
        <>
          <span className="hero-anim hero-fade" style={{ display: "block", fontSize: "clamp(13px, 1.6vw, 16px)", color: lineColor, letterSpacing: "0.01em", textShadow: lineShadow, animationDelay: "0.55s", pointerEvents: "none" }}>
            Do your best today.
          </span>
          <span className="hero-anim hero-fade" style={{ display: "block", margin: "8px 0 14px", fontSize: "clamp(16px, 2.2vw, 22px)", color: lineColor, fontWeight: 600, letterSpacing: "-0.01em", textShadow: lineShadow, animationDelay: "0.42s", pointerEvents: "none" }}>
            Ideas engineered into real digital products.
          </span>
          <AnimatedZaeLabsTitle />
        </>
      }
    >
      {/* Bottom left */}
      <div className="hero-anim hero-fade hero-bl" style={{ position: "absolute", bottom: 56, left: 56, maxWidth: 260, zIndex: 50, animationDelay: "0.7s" }}>
        <p style={{ fontSize: 14, color: "rgb(var(--ink-rgb) / 0.9)", lineHeight: 1.65 }}>
          {LABS_TEXT}
        </p>
      </div>

      {/* Bottom right */}
      <div className="hero-anim hero-fade hero-br" style={{ position: "absolute", bottom: 40, right: 56, maxWidth: 260, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 12, zIndex: 50, animationDelay: "0.85s" }}>
        <p style={{ fontSize: 14, color: "rgb(var(--ink-rgb) / 0.9)", lineHeight: 1.65 }}>
          Every great product starts with a single decision. Explore the work, and see what's possible when ideas meet execution.
        </p>
      </div>

      <style>{`
        /* keep the copy clear of the bottom dock */
        @media(max-width:959px){ .hero-bl,.hero-br{bottom:calc(104px + env(safe-area-inset-bottom))!important;} }
        @media(max-width:767px){ .hero-bl{display:none!important;} .hero-br{right:20px!important;left:20px!important;max-width:100%!important;} }
      `}</style>
    </ParallaxScene>
  );
}

// ─── Portfolio Hero (Irsya) ───────────────────────────────────────────────────
const SOCIAL_LINKS = [
  { icon:<FaInstagram/>, href:"https://www.instagram.com/irsyazaelani/", label:"Instagram" },
  { icon:<FaLinkedin/>, href:"https://www.linkedin.com/in/muhammad-irsya-zaelani", label:"LinkedIn" },
  { icon:<FaTwitter/>, href:"https://x.com/TweetsOfCats/status/1578127628179210240", label:"X" },
  { icon:<FaEnvelope/>, href:"https://maszae-bit.github.io/Login-Zae-Group/", label:"Newsletter" },
];

function PortfolioPhoto() {
  return (
    <div className="portfolio-photo-col" style={{ display:"flex",justifyContent:"center",alignItems:"center" }}>
      <div className="portfolio-photo-wrap photo-reveal" style={{ touchAction:"pan-y", position:"relative", maxWidth:420, width:"100%" }}>
        <img src={PROFILE_PHOTO} alt="Irsya Zaelani"
          className="portfolio-photo-img"
          loading="lazy"
          decoding="async"
          style={{ display:"block", width:"100%", aspectRatio:"4/5", objectFit:"cover", borderRadius:24, border:"1px solid rgb(var(--ink-rgb) / 0.11)", boxShadow:"0 24px 60px rgb(var(--shade) / 0.22)" }}
          onError={e => { e.currentTarget.style.display="none"; }}
        />
        <SuitReveal />

        {/* Overlapping info card */}
        <div className="glass-panel portfolio-info-card" style={{
          position:"absolute", right:"-12%", bottom:"-8%", width:"70%", minWidth:220,
          borderRadius:24, border:"1px solid rgb(var(--ink-rgb) / 0.2)", background:"rgb(var(--surface) / 0.82)",
          backdropFilter:"blur(20px) saturate(180%)", WebkitBackdropFilter:"blur(20px) saturate(180%)",
          boxShadow:"0 20px 50px rgb(var(--shade) / 0.18), inset 0 1px 0 rgb(255 255 255 / .6)",
          padding:"22px 22px 18px",
        }}>
          <p style={{ fontSize:16,fontWeight:700,color:"var(--ink)",letterSpacing:"-0.02em" }}>Irsya Zaelani</p>
          <p style={{ fontSize:12,color:"rgb(var(--ink-rgb) / 0.72)",marginTop:2 }}>Tech Enthusiast · IPB University</p>
          <div style={{ display:"flex",gap:8,marginTop:16 }}>
            {SOCIAL_LINKS.map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                style={{ width:30,height:30,borderRadius:"50%",background:"rgb(var(--surface) / 0.53)",border:"1px solid rgb(var(--ink-rgb) / 0.17)",color:"var(--ink)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,transition:"all 0.25s" }}
                onMouseEnter={e => { e.currentTarget.style.background="var(--accent)"; e.currentTarget.style.borderColor="var(--accent)"; }}
                onMouseLeave={e => { e.currentTarget.style.background="rgb(var(--surface) / 0.53)"; e.currentTarget.style.borderColor="rgb(var(--ink-rgb) / 0.17)"; }}
              >{s.icon}</a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const ABOUT_TEXT = "Hi there! I'm a tech enthusiast currently focused on learning how to turn simple ideas into code. Still a work in progress, but always excited to learn and try new things.";

function PortfolioHero() {
  const [typed, setTyped] = useState("");
  const fullText = ABOUT_TEXT;
  const timerRef = useRef(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !startedRef.current) {
        startedRef.current = true;
        let i = 0;
        timerRef.current = setInterval(() => {
          i++;
          setTyped(fullText.slice(0, i));
          if (i >= fullText.length) clearInterval(timerRef.current);
        }, 28);
      }
    }, { threshold: 0.3 });
    const el = document.getElementById("portfolio-hero-trigger");
    if (el) obs.observe(el);
    return () => { obs.disconnect(); if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  return (
    <section id="portfolio" className="zae-section-divider" style={{ position:"relative",background:"transparent",color:"var(--ink)",padding:"120px clamp(20px, 5vw, 56px) clamp(330px,33vw,640px)",minHeight:"100vh",display:"flex",alignItems:"center" }}>
      <DesertScene name="thopter" focus={0.9} height={865} />
      <div className="portfolio-deco-orbit" style={{ position:"absolute",top:"10%",left:"2%",opacity:0.85 }}>
        <ScrollSpin size={180} reverse variant="orbit" />
      </div>
      <div className="portfolio-deco-triangle" style={{ position:"absolute",bottom:"6%",right:"3%",opacity:0.7 }}>
        <ScrollSpin size={150} accent="var(--ink)" dim={0.7} variant="triangle" />
      </div>
      <div id="portfolio-hero-trigger" style={{ position:"relative",zIndex:1,maxWidth:1152,margin:"0 auto",width:"100%",display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(300px,100%),1fr))",gap:64,alignItems:"center" }}>
        {/* Left text */}
        <div className="portfolio-text-col">
          <p style={{ fontSize:11,textTransform:"uppercase",letterSpacing:"0.3em",color:"var(--accent)",fontWeight:600,marginBottom:20 }}>Portfolio</p>
          <h2 style={{ fontSize:"clamp(36px,5vw,60px)",fontWeight:600,letterSpacing:"-0.05em",lineHeight:1.05,marginBottom:12 }}>
            Hello, I'm <span style={{ fontWeight:700 }}>Irsya Zaelani</span>
          </h2>
          <h3 style={{ fontSize:"clamp(16px,2vw,20px)",color:"rgb(var(--ink-rgb) / 0.75)",fontWeight:400,marginBottom:28 }}>
            Tech Enthusiast & Student at <span style={{ color:"var(--ink)",fontWeight:600 }}>IPB University</span>
          </h3>
          <p style={{ fontSize:15,color:"rgb(var(--ink-rgb) / 0.81)",lineHeight:1.8,maxWidth:520,marginBottom:36,display:"grid" }}>
            <span aria-hidden="true" style={{ gridArea:"1 / 1", visibility:"hidden" }}>{fullText}|</span>
            <span style={{ gridArea:"1 / 1" }}>{typed}<span style={{ opacity:0.5 }}>|</span></span>
          </p>
          <div style={{ display:"flex",gap:12,flexWrap:"wrap" }}>
            <a href="#experience" className="zae-mobile-flat" style={{ display:"inline-flex",alignItems:"center",gap:10,padding:"13px 26px",background:"rgb(var(--surface) / 0.51)",border:"1px solid rgb(var(--ink-rgb) / 0.22)",color:"var(--ink)",borderRadius:9999,fontSize:14,fontWeight:500,transition:"all 0.3s",backdropFilter:"blur(20px) saturate(180%)",WebkitBackdropFilter:"blur(20px) saturate(180%)" }}
              onMouseEnter={e => { e.currentTarget.style.background="var(--ink)"; e.currentTarget.style.color="rgb(var(--surface))"; e.currentTarget.style.borderColor="var(--ink)"; }}
              onMouseLeave={e => { e.currentTarget.style.background="rgb(var(--surface) / 0.46)"; e.currentTarget.style.color="var(--ink)"; e.currentTarget.style.borderColor="rgb(var(--ink-rgb) / 0.22)"; }}>
              <GraduationCap size={16} /> Get to Know Me
            </a>
            <a href="#tools" className="zae-mobile-flat" style={{ display:"inline-flex",alignItems:"center",gap:10,padding:"13px 26px",background:"rgb(var(--accent-rgb) / 0.14)",border:"1px solid rgb(var(--accent-rgb) / 0.35)",color:"var(--accent)",borderRadius:9999,fontSize:14,fontWeight:500,transition:"all 0.3s",backdropFilter:"blur(20px) saturate(180%)",WebkitBackdropFilter:"blur(20px) saturate(180%)" }}
              onMouseEnter={e => { e.currentTarget.style.background="var(--accent)"; e.currentTarget.style.color="#fff"; e.currentTarget.style.borderColor="var(--accent)"; }}
              onMouseLeave={e => { e.currentTarget.style.background="rgb(var(--accent-rgb) / 0.10)"; e.currentTarget.style.color="var(--accent)"; e.currentTarget.style.borderColor="rgb(var(--accent-rgb) / 0.35)"; }}>
              <Wrench size={16} /> My Tools
            </a>
          </div>
        </div>

        {/* Right photo */}
        <PortfolioPhoto />
      </div>

      <style>{`
        @media (max-width: 640px) {
          .portfolio-deco-orbit, .portfolio-deco-triangle { display:none !important; }
          .portfolio-photo-wrap { max-width: 280px !important; }
          .portfolio-info-card { padding:16px 16px 14px !important; }
          .portfolio-photo-col { order:1; }
          .portfolio-text-col { order:2; }
        }
      `}</style>
    </section>
  );
}

// ─── Builds: folders with the things Zae Labs made ────────────────────────────
// Opens the project sheet of the Prompts section on top of the current page.
// That section mounts a moment after the page opens, so an early tap waits for it.
const openBuild = (image) => () => {
  flushDeferred();
  let tries = 40;
  const send = () => {
    const waiting = window.dispatchEvent(new CustomEvent("zae-open-build", { detail: { image }, cancelable: true }));
    if (waiting && tries-- > 0) window.setTimeout(send, 100);
  };
  send();
};
const liveUrl = (name) => TOOLS.find((tool) => tool.name === name)?.href;

const BUILD_FOLDERS = () => [
  {
    title: "Arduino & ESP32",
    items: [
      { label: "Birthday greeting", src: "/builds/birthday.webp", onSelect: openBuild("/HBD.png") },
      { label: "Distance sensor", src: "/builds/distance.webp", onSelect: openBuild("/Distance.png") },
      { label: "Traffic light", src: "/builds/traffic.webp", onSelect: openBuild("/Traffict.png") },
      { label: "Earthquake alarm", src: "/builds/earthquake.webp", onSelect: openBuild("/Earthquake.png") },
    ],
  },
  {
    title: "Downloaders",
    items: [
      { label: "Instagram", href: liveUrl("Instagram DL"), background: "linear-gradient(45deg,#f9a03f,#e1306c 50%,#7a3bbd)", node: <FaInstagram size={50} /> },
      { label: "TikTok", href: liveUrl("TikTok DL"), background: "#0b0b0d", node: <FaTiktok size={44} /> },
      { label: "YouTube", href: liveUrl("YouTube DL"), background: "#e62117", node: <FaYoutube size={52} /> },
      { label: "Facebook", href: liveUrl("Facebook DL"), background: "#1769e0", node: <FaFacebook size={50} /> },
      { label: "Twitter", href: liveUrl("Twitter DL"), background: "#1d8fe0", node: <FaTwitter size={48} /> },
    ],
  },
  {
    title: "AI & study",
    items: [
      { label: "Grammar Checker", href: liveUrl("Grammar Checker"), background: "#2f7d4f", node: <span style={{ fontSize:46,fontWeight:600,letterSpacing:"-0.06em",borderBottom:"4px solid rgb(var(--ink-rgb) / 0.83)",lineHeight:1.02 }}>Aa</span> },
      { label: "Zae AI", href: liveUrl("Zae AI"), background: "#131318", node: <ZaeLogo height={56} ink="#fff" /> },
      { label: "Journal Search", href: liveUrl("Journal Search"), background: "#c9622a", node: <FaBook size={42} /> },
    ],
  },
];

function BuildsSection() {
  // Tools that are hidden from TOOLS have no link, so they drop out here too.
  const [folders] = useState(() => BUILD_FOLDERS().map((folder) => ({ ...folder, items: folder.items.filter((item) => item.href || item.onSelect) })));
  return (
    <section id="builds" style={{ position:"relative",color:"var(--ink)",padding:"clamp(56px,8vw,96px) clamp(20px,5vw,56px) clamp(380px,41vw,800px)" }}>
      <DesertScene name="citadel" focus={0.2} height={907} flyer={{ to:"right",top:"16%" }} />
      <div style={{ position:"relative",zIndex:1,maxWidth:1152,margin:"0 auto" }}>
        <div className="builds-head">
          <h2 style={{ fontSize:"clamp(32px,4.6vw,54px)",fontWeight:500,letterSpacing:"-0.055em",lineHeight:1 }}>Things I've built</h2>
          <p style={{ fontSize:15,lineHeight:1.6,color:"rgb(var(--ink-rgb) / 0.81)",maxWidth:330 }}>
            Pick an icon. The tools open live, the circuits open with their wiring and code.
          </p>
        </div>
        <div className="builds-grid">
          {folders.map((folder) => <IconFolder key={folder.title} title={folder.title} items={folder.items} />)}
        </div>
      </div>
      <style>{`
        .builds-head { display:flex; justify-content:space-between; align-items:flex-end; gap:16px 40px; flex-wrap:wrap; margin-bottom:44px; }
        .builds-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:36px 24px; }
        @media (max-width: 1023px) {
          .builds-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
          .builds-grid > :first-child { grid-column:1 / -1; }
        }
        @media (max-width: 699px) {
          .builds-head { margin-bottom:28px; }
          .builds-grid { grid-template-columns:minmax(0,1fr); }
        }
      `}</style>
    </section>
  );
}

// ─── Experience Storyline (SMA to University & Beyond) ────────────────────────
const EXPERIENCE_TOP_JOURNEY = [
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

const EXPERIENCE_BOTTOM_JOURNEY = [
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

function ExperienceSection() {
  return (
    <Deferred fallback={<section id="experience" style={{ height: "100vh", display: "grid", placeItems: "center", color: "#666" }}>Loading Storyline…</section>}>
      <Timeline
        title="Growth Storyline"
        periodLabel="2023 — 2026"
        textColor="var(--ink)"
        mutedTextColor="rgb(var(--ink-rgb) / 0.72)"
        activeColor="var(--accent)"
        backgroundColor="transparent"
        topItems={EXPERIENCE_TOP_JOURNEY}
        bottomItems={EXPERIENCE_BOTTOM_JOURNEY}
      />
    </Deferred>
  );
}

// ─── Certifications Section ───────────────────────────────────────────────────
const CERTS = [
  {
    id: "google",
    title: "Google Certification",
    shortTitle: "Google",
    art: "aurora",
    seed: 3,
    desc: "Official certifications from Google demonstrating industry-standard technical competence and expertise.",
    links: [
      {
        name: "AI Basics (Dicoding)",
        meta: "Dicoding",
        art: "dusk",
        href: "https://www.dicoding.com/certificates/53XEKKEYVXRN",
      },
      {
        name: "Gemini Certified Educator",
        meta: "Google",
        art: "aurora",
        href: "https://edu.google.accredible.com/5463895f-480a-4157-96ab-885dcaeda295",
      },
    ],
  },
  {
    id: "ibm",
    title: "IBM Certification",
    shortTitle: "IBM SkillsBuild",
    art: "ember",
    seed: 11,
    desc: "Official certifications from IBM SkillsBuild validating advanced technical skills and problem-solving abilities.",
    links: [
      {
        name: "Code Generation & Optimization",
        meta: "IBM",
        art: "dusk",
        href: "https://skills.yourlearning.ibm.com/certificate/share/b08c8c0376ewogICJvYmplY3RJZCIgOiAiTURMLTU2NiIsCiAgIm9iamVjdFR5cGUiIDogIkFDVElWSVRZIiwKICAibGVhcm5lckNOVU0iIDogIjU4MjQ4NDdSRUciCn018aaaf58d0-10",
      },
      {
        name: "Software Development",
        meta: "IBM",
        art: "aurora",
        href: "https://skills.yourlearning.ibm.com/certificate/share/2c385c2b05ewogICJvYmplY3RJZCIgOiAiTURMLTU2NyIsCiAgIm9iamVjdFR5cGUiIDogIkFDVElWSVRZIiwKICAibGVhcm5lckNOVU0iIDogIjU4MjQ4NDdSRUciCn0853fb8f20d-10",
      },
      {
        name: "Use Generative AI",
        meta: "IBM",
        art: "verdant",
        href: "https://skills.yourlearning.ibm.com/certificate/share/e07590991dewogICJvYmplY3RJZCIgOiAiTURMLTUwNCIsCiAgIm9iamVjdFR5cGUiIDogIkFDVElWSVRZIiwKICAibGVhcm5lckNOVU0iIDogIjU4MjQ4NDdSRUciCn034e5a94fee-10",
      },
      {
        name: "IBM Granite Certified",
        meta: "IBM",
        art: "ember",
        href: "https://drive.google.com/file/d/1Dv_RjEFOiQA1fwK1ahvhWnMW3Z_4erMK/view",
      },
    ],
  },
  {
    id: "ruangguru",
    title: "Ruang Guru Certification",
    shortTitle: "Ruang Guru",
    art: "verdant",
    seed: 7,
    desc: "Official certifications validating achievements, technical skills, and dedication in the technology field.",
    links: [
      {
        name: "Science Competition",
        meta: "Ruangguru",
        art: "dusk",
        href: "https://drive.google.com/file/d/1Zpok9g5uSva0wBmO2ZazaHaxNEwQjVQV/view",
      },
      {
        name: "National Teacher Training",
        meta: "Ruangguru",
        art: "verdant",
        href: "https://drive.google.com/file/d/179zxv3gzpcUGfLKBfmZVsOaKyb_7QNOz/view",
      },
    ],
  },
];

function CertificationsSection() {
  const [activeId, setActiveId] = useState(null);
  const [folderWidth, setFolderWidth] = useState(310);

  useEffect(() => {
    const syncWidth = () => {
      const vw = window.innerWidth;
      if (vw < 420) setFolderWidth(Math.max(250, vw - 76));
      else if (vw < 720) setFolderWidth(308);
      else setFolderWidth(310);
    };
    syncWidth();
    window.addEventListener("resize", syncWidth);
    return () => window.removeEventListener("resize", syncWidth);
  }, []);

  return (
    <section
      id="certifications"
      className="zae-section-divider"
      style={{ position:"relative",background:"transparent",color:"var(--ink)",padding:"96px clamp(20px, 5vw, 56px) clamp(420px, 44vw, 860px)" }}
    >
      <DesertScene name="lander" focus={0.97} height={974} flyer={{ to:"left",top:"8%" }} />
      <div style={{ position:"absolute",top:"20%",right:"-6%",opacity:0.8,pointerEvents:"none" }}>
        <ScrollSpin size={200} variant="grid" />
      </div>
      <div style={{ maxWidth:1152,margin:"0 auto",position:"relative",zIndex:1 }}>
        <div style={{ marginBottom:44 }}>
          <p style={{ fontSize:11,textTransform:"uppercase",letterSpacing:"0.3em",color:"var(--accent)",fontWeight:600,marginBottom:16 }}>
            Certifications
          </p>
          <h2 style={{ fontSize:"clamp(32px,5vw,56px)",fontWeight:500,letterSpacing:"-0.06em",lineHeight:0.95,maxWidth:560 }}>
            Credentials that <span className="font-playfair">prove</span> the work.
          </h2>
        </div>

        <div
          style={{
            position:"relative",
            borderRadius:28,
            border:"1px solid rgb(var(--ink-rgb) / 0.12)",
            background:"rgb(var(--surface) / 0.5)",
            padding:"96px clamp(16px, 3vw, 36px) 52px",
            boxShadow:"0 24px 64px rgb(var(--shade) / 0.16), inset 0 1px 0 rgb(255 255 255 / .6)",
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position:"absolute",
              inset:0,
              borderRadius:"inherit",
              pointerEvents:"none",
              opacity:0.18,
              backgroundImage:"radial-gradient(rgb(var(--ink-rgb) / 0.83) 1.05px, transparent 1.35px)",
              backgroundSize:"22px 22px",
              WebkitMaskImage:"radial-gradient(85% 80% at 50% 45%, #000 40%, transparent 100%)",
              maskImage:"radial-gradient(85% 80% at 50% 45%, #000 40%, transparent 100%)",
            }}
          />

          <Deferred
            fallback={
              <div style={{ minHeight:320,display:"grid",placeItems:"center",color:"rgb(var(--ink-rgb) / 0.72)",fontSize:13 }}>
                Loading certification folders…
              </div>
            }
          >
            <div className="cert-folder-grid" style={{ position:"relative",zIndex:2 }}>
              {CERTS.map((cert, idx) => (
                <GlassFolder
                  key={cert.id}
                  label={cert.title}
                  meta={`${cert.links.length} Certificates`}
                  tone="light"
                  art={cert.art}
                  seed={cert.seed}
                  files={cert.links}
                  action="none"
                  labelPlacement="bottom-left"
                  open={activeId === cert.id}
                  onOpenChange={(isOpen) => {
                    setActiveId((prev) => {
                      if (isOpen) return cert.id;
                      return prev === cert.id ? null : prev;
                    });
                  }}
                  width={folderWidth}
                  appearDelay={idx * 140}
                />
              ))}
            </div>
          </Deferred>
        </div>
      </div>
    </section>
  );
}

// ─── Tools Collection ─────────────────────────────────────────────────────────
const TOOLS = [
  { name:"Database",       keyword:"vscode coding database",            href:"https://maszae-bit.github.io/Login-Zae-Group/", icon:<FaDatabase/> },
  { name:"Github",         keyword:"github repo code",                  href:"https://github.com/MasZae-BIT",                 icon:<FaGithub/> },
  { name:"Knowledge Hub",  keyword:"knowledge hub drive flask",         href:"https://drive.google.com/drive/u/1/folders/1rC5fnbguTs4TBfGauJ9_8HD-0uiyKKWg", icon:<FaMicroscope/> },
  { name:"Zae AI",         keyword:"chatgpt ai bot microchip",          href:"https://zae-ai.vercel.app/",                    icon:<FaRobot/> },
  { name:"Grammar Checker",keyword:"grammar checker english spell text", href:"https://grammar-checker-ashen.vercel.app/",     icon:<FaCheckCircle/> },
  { name:"Spotify",        keyword:"spotify music song playlist",       href:"https://open.spotify.com/playlist/4T7MrNwyHzB3DwtzaIGFFn?si=ddabd6a078a64c0a", icon:<FaSpotify/> },
  { name:"Discord",        keyword:"discord social chat",               href:"https://discord.gg/3JdWnYsV",                   icon:<FaDiscord/> },
  { name:"Instagram DL",   keyword:"instagram ig reels story download zaelabs", href:"https://instagram-downloader-zaelabs.vercel.app/", icon:<FaInstagram/> },
  { name:"TikTok DL",      keyword:"tiktok video tt download zaelabs",           href:"https://tiktok-downloader-zaelabs.vercel.app/",    icon:<FaTiktok/> },
  { name:"YouTube DL",     keyword:"youtube yt video audio download zaelabs",    href:"https://youtube-downloader-zaelabs.vercel.app/",   icon:<FaYoutube/> },
  { name:"Facebook DL",    keyword:"facebook fb video reels download zaelabs",   href:"https://facebook-downloader-zaelabs.vercel.app/",  icon:<FaFacebook/> },
  { name:"Twitter DL",     keyword:"twitter x tweet video download zaelabs",     href:"https://twitter-downloader-zaelabs.vercel.app/",   icon:<FaTwitter/> },
  // Hidden: the page returns 404. Fix the href and uncomment to bring it back here and in the "AI & study" folder.
  // { name:"Journal Search", keyword:"database sql journal search book",  href:"https://maszae-bit.github.io/Journal/",           icon:<FaBook/> },
];

// ─── Gallery Scroll Section (3D tilt scroll animation) ────────────────────────
const GALLERY_PHOTOS = [
  "/gallery/moment1.webp",
  "/gallery/moment2.webp",
  "/gallery/moment3.webp",
  "/gallery/moment4.webp",
  "/gallery/moment5.webp",
];

// Titik-titik fase dalam progres scroll section ini (0 → 1):
// 0 .. ENTRY_END        → kartu tegak berdiri (tilt + scale + judul naik)
// ENTRY_END .. HOLD_END → kartu "nempel" di layar, foto gantian di sini
// HOLD_END .. 1         → section lepas & lanjut scroll ke bawah seperti biasa
const GALLERY_ENTRY_END = 0.22;
const GALLERY_HOLD_END = 0.9;

function GalleryScrollSection() {
  const containerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
  const [slideState, setSlideState] = useState(() => ({
    active: 0,
    base: 0,
    entering: [],
    z: GALLERY_PHOTOS.map((_, i) => (i === 0 ? 1 : 0)),
    topZ: 1,
  }));
  const settleTimerRef = useRef(null);
  const lastScrollIdxRef = useRef(0);

  const activePhoto = slideState.active;

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener("resize", checkMobile, { passive: true });
    // Pre-decode gallery images so slide crossfades never stutter on first reveal
    GALLERY_PHOTOS.forEach((src) => {
      const img = new Image();
      img.src = src;
      img.decode?.().catch(() => {});
    });
    return () => {
      window.removeEventListener("resize", checkMobile);
      if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
    };
  }, []);

  const goToPhoto = (nextIdx) => {
    if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
    setSlideState((prev) => {
      if (prev.active === nextIdx) return prev;
      if (nextIdx === prev.base) {
        return {
          ...prev,
          active: nextIdx,
          entering: [],
        };
      }
      const existingPos = prev.entering.indexOf(nextIdx);
      if (existingPos !== -1) {
        return {
          ...prev,
          active: nextIdx,
          entering: prev.entering.slice(0, existingPos + 1),
        };
      }
      const nextTopZ = prev.topZ + 1;
      const nextZ = [...prev.z];
      nextZ[nextIdx] = nextTopZ;
      return {
        active: nextIdx,
        base: prev.base,
        entering: [...prev.entering, nextIdx],
        z: nextZ,
        topZ: nextTopZ,
      };
    });
    settleTimerRef.current = setTimeout(() => {
      setSlideState((prev) => ({
        active: prev.active,
        base: prev.active,
        entering: [],
        z: GALLERY_PHOTOS.map((_, i) => (i === prev.active ? 1 : 0)),
        topZ: 1,
      }));
    }, 600);
  };

  // offset "start start" → "end end": progres dihitung sepanjang tinggi container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Spring bikin gerakan tilt 3D & perpindahan slide sangat halus mengikuti scroll
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.55,
  });

  const rotate = useTransform(smoothProgress, [0, GALLERY_ENTRY_END], [22, 0]);
  const scale = useTransform(smoothProgress, [0, GALLERY_ENTRY_END], isMobile ? [0.75, 0.92] : [1.05, 1]);
  const translate = useTransform(smoothProgress, [0, GALLERY_ENTRY_END], [0, -80]);

  // Ganti foto aktif berdasarkan smoothProgress sehingga bebas lompatan/jitter saat scroll
  useEffect(() => {
    return smoothProgress.on("change", (v) => {
      let idx = 0;
      if (v > GALLERY_ENTRY_END) {
        const holdProgress = Math.min(
          1,
          Math.max(0, (v - GALLERY_ENTRY_END) / (GALLERY_HOLD_END - GALLERY_ENTRY_END))
        );
        idx = Math.min(
          GALLERY_PHOTOS.length - 1,
          Math.floor(holdProgress * GALLERY_PHOTOS.length)
        );
      }
      if (idx !== lastScrollIdxRef.current) {
        lastScrollIdxRef.current = idx;
        goToPhoto(idx);
      }
    });
  }, [smoothProgress]);

  // Touch gesture support di HP: usap foto ke kiri/kanan untuk ganti foto manual
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);

  const handleTouchStart = (e) => {
    if (!e.touches[0]) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (!e.changedTouches[0]) return;
    const dx = touchStartX.current - e.changedTouches[0].clientX;
    const dy = touchStartY.current - e.changedTouches[0].clientY;
    if (Math.abs(dx) > Math.abs(dy) + 10 && Math.abs(dx) > 30) {
      if (dx > 0) {
        goToPhoto(Math.min(GALLERY_PHOTOS.length - 1, activePhoto + 1));
      } else {
        goToPhoto(Math.max(0, activePhoto - 1));
      }
    }
  };

  return (
    <section id="gallery" className="zae-section-divider" style={{ position: "relative", background: "transparent", color: "var(--ink)" }}>
      {/* Container tinggi = jarak scroll untuk animasi 3D tilt & cycling foto */}
      <div ref={containerRef} style={{ position: "relative", height: isMobile ? "260vh" : "320vh" }}>
        {/* Sticky frame: nempel di viewport selama scroll di container */}
        <div
          style={{
            position: "sticky",
            top: 0,
            height: "100svh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: isMobile ? "8px" : "8px 56px",
            overflow: "hidden",
          }}
        >
          <div style={{ width: "100%", maxWidth: 1152, margin: "0 auto", position: "relative", perspective: "1000px" }}>

            {/* Animasi Title naik ke atas saat di-scroll */}
            <motion.div style={{ translateY: translate }}>
              <div style={{ maxWidth: 720, margin: "0 auto", textAlign: "center" }}>
                <p style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.3em", color: "var(--accent)", fontWeight: 600, marginBottom: 16 }}>
                  Gallery
                </p>
                <h2 style={{ fontSize: "clamp(30px, 4.5vw, 52px)", fontWeight: 500, letterSpacing: "-0.05em", lineHeight: 1.05 }}>
                  Moments behind <span className="font-playfair" style={{ fontWeight: 400 }}>the build.</span>
                </h2>
                <p style={{ color: "rgb(var(--ink-rgb) / 0.75)", fontSize: 15, lineHeight: 1.65, marginTop: 16 }}>
                  A few snapshots from the process — building, learning, and showing up.
                </p>
              </div>
            </motion.div>

            {/* Animasi 3D Tilt Kartu Foto (rotateX + scale) */}
            <motion.div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              style={{
                rotateX: rotate,
                scale,
                boxShadow: isMobile
                  ? "0 14px 32px rgb(var(--shade) / 0.2)"
                  : "0 24px 60px rgb(var(--shade) / 0.23)",
                maxWidth: 960,
                margin: isMobile ? "-24px auto 0" : "-48px auto 0",
                aspectRatio: "16/9",
                width: "100%",
                border: "4px solid rgb(var(--ink-rgb) / 0.15)",
                padding: isMobile ? 8 : 20,
                background: "linear-gradient(160deg,#fff9ef,#d9bd9f 45%,#f3dfc6)",
                borderRadius: 30,
                transformStyle: isMobile ? "flat" : "preserve-3d",
                willChange: "transform",
              }}
            >
              <div
                style={{
                  position: "relative",
                  height: "100%",
                  width: "100%",
                  overflow: "hidden",
                  borderRadius: 20,
                  background: "#0a0a0a",
                }}
              >
                {/* Layer Foto berlapis (base solid di bawah, slide baru fade-in di atas tanpa flash gelap) */}
                {GALLERY_PHOTOS.map((src, i) => {
                  const isBase = i === slideState.base;
                  const isEntering = slideState.entering.includes(i);
                  const isExiting = !isBase && !isEntering && slideState.z[i] > 0;
                  const visible = isBase || isEntering;
                  const isTransitioning = isEntering || isExiting;
                  return (
                    <img
                      key={src}
                      src={src}
                      alt={`Zae Labs moment ${i + 1}`}
                      loading="lazy"
                      decoding="async"
                      style={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                        zIndex: slideState.z[i],
                        opacity: visible ? 1 : 0,
                        transition: isTransitioning
                          ? "opacity 0.5s cubic-bezier(0.22, 1, 0.36, 1)"
                          : "none",
                        willChange: isTransitioning ? "opacity" : "auto",
                      }}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  );
                })}

                {/* Dot indicator dengan kontrol interaktif */}
                <div
                  style={{
                    position: "absolute",
                    bottom: isMobile ? 12 : 20,
                    left: 0,
                    right: 0,
                    display: "flex",
                    justifyContent: "center",
                    gap: 8,
                    zIndex: 100,
                  }}
                >
                  {GALLERY_PHOTOS.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => goToPhoto(i)}
                      aria-label={`Photo ${i + 1}`}
                      style={{
                        border: "none",
                        padding: 0,
                        cursor: "pointer",
                        width: activePhoto === i ? 22 : 6,
                        height: 6,
                        borderRadius: 9999,
                        background:
                          activePhoto === i ? "var(--accent)" : "rgb(var(--ink-rgb) / 0.39)",
                        boxShadow:
                          activePhoto === i ? "0 0 8px var(--accent)" : "none",
                        transition: "all 0.35s cubic-bezier(0.16,1,0.3,1)",
                      }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Tools Carousel (stacked drag-carousel, adapted from shadcn carousel-07) ──
function getToolsCarouselConfig(width) {
  if (width < 640) {
    return { distanceDivisor:120, velocityDivisor:500, sensitivity:180, xMultiplier:78, yMultiplier:16, rotationMultiplier:7, scaleReduction:0.08 };
  }
  if (width < 1024) {
    return { distanceDivisor:160, velocityDivisor:650, sensitivity:220, xMultiplier:120, yMultiplier:24, rotationMultiplier:9, scaleReduction:0.10 };
  }
  return { distanceDivisor:200, velocityDivisor:800, sensitivity:250, xMultiplier:150, yMultiplier:32, rotationMultiplier:10, scaleReduction:0.12 };
}

function ToolCard({ tool, index, total, progress, config }) {
  const offset = useTransform(progress, (p) => {
    if (total <= 1) return 0;
    let diff = (index - p) % total;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  });

  const x = useTransform(offset, (o) => o * config.xMultiplier);
  const rotate = useTransform(offset, (o) => o * config.rotationMultiplier);
  const y = useTransform(offset, (o) => Math.abs(o) * config.yMultiplier);
  const scale = useTransform(offset, (o) => 1 - Math.abs(o) * config.scaleReduction);
  const half = Math.max(total / 2, 1);
  const inner = Math.max(0.01, half - 0.6);
  const opacity = useTransform(
    offset,
    [-half, -inner, 0, inner, half],
    total <= 1 ? [1, 1, 1, 1, 1] : [0, 1, 1, 1, 0]
  );
  const zIndex = useTransform(offset, (o) => Math.round(100 - Math.abs(o) * 10));
  const contentOpacity = useTransform(offset, [-0.5, 0, 0.5], [0, 1, 0]);
  const dim = useTransform(offset, [-2, -0.5, 0, 0.5, 2], [0.55, 0.2, 0, 0.2, 0.55]);

  return (
    <motion.div
      style={{ x, rotate, y, scale, opacity, zIndex, position:"absolute", pointerEvents:"none", willChange:"transform, opacity", backfaceVisibility:"hidden" }}
      className="w-40 h-52 sm:w-52 sm:h-64 lg:w-56 lg:h-72"
    >
      <div className="zae-mobile-flat" style={{
        position:"relative", width:"100%", height:"100%", borderRadius:24, overflow:"hidden",
        border:"1px solid rgb(var(--ink-rgb) / 0.18)", background:"rgb(var(--surface) / 0.48)",
        backdropFilter:"blur(20px) saturate(180%)", WebkitBackdropFilter:"blur(20px) saturate(180%)",
        boxShadow:"0 12px 36px rgb(var(--shade) / 0.16), inset 0 1px 0 rgb(255 255 255 / .6)",
        display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:14, padding:16,
      }}>
        <motion.div style={{ position:"absolute", inset:0, background:"rgb(var(--page))", pointerEvents:"none", opacity: dim }} />
        <span style={{ fontSize:42, color:"var(--accent)", filter:"drop-shadow(0 4px 12px rgb(var(--accent-rgb) / 0.35))" }}>{tool.icon}</span>
        <span style={{ fontSize:14, fontWeight:600, color:"rgb(var(--ink-rgb) / 0.96)", textAlign:"center" }}>{tool.name}</span>
        <motion.span style={{
          opacity: contentOpacity, display:"inline-flex", alignItems:"center", gap:6,
          fontSize:11, color:"var(--accent)", fontWeight:500, textTransform:"uppercase", letterSpacing:"0.12em",
        }}>
          Open <ExternalLink size={11} />
        </motion.span>
      </div>
    </motion.div>
  );
}

function ToolsCarousel({ tools }) {
  const scrollProgress = useMotionValue(0);
  const startProgress = useRef(0);
  const targetRef = useRef(0);
  const animRef = useRef(null);
  const dragDistanceRef = useRef(0);
  const [windowWidth, setWindowWidth] = useState(typeof window !== "undefined" ? window.innerWidth : 1024);
  const [activeIndex, setActiveIndex] = useState(0);

  const total = tools.length;
  const config = getToolsCarouselConfig(windowWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    animRef.current?.stop();
    targetRef.current = 0;
    scrollProgress.set(0);
    setActiveIndex(0);
  }, [total, scrollProgress]);

  useEffect(() => {
    return () => animRef.current?.stop();
  }, []);

  useEffect(() => {
    if (total === 0) return;
    return scrollProgress.on("change", (v) => {
      const raw = Math.round(v);
      setActiveIndex(((raw % total) + total) % total);
    });
  }, [scrollProgress, total]);

  const animateTo = (nextTarget) => {
    targetRef.current = nextTarget;
    animRef.current?.stop();
    animRef.current = animate(scrollProgress, nextTarget, {
      type: "spring",
      stiffness: 200,
      damping: 30,
      mass: 1,
    });
  };

  const goTo = (step) => {
    animateTo(targetRef.current + step);
  };

  const openActive = () => {
    if (dragDistanceRef.current > 6) return;
    const raw = Math.round(scrollProgress.get());
    const idx = ((raw % total) + total) % total;
    window.open(tools[idx].href, "_blank", "noopener,noreferrer");
  };

  const handlePointerDown = () => {
    animRef.current?.stop();
    // Reset di SETIAP interaksi (tap maupun drag), bukan cuma pas drag beneran
    // mulai. Kalau cuma di-reset di onDragStart, tap tanpa gerakan gak pernah
    // reset ref-nya -> nilai lama dari drag sebelumnya "nyangkut" -> tap
    // berikutnya keanggap masih drag -> link gak kebuka.
    dragDistanceRef.current = 0;
  };

  const handleDragStart = () => {
    animRef.current?.stop();
    startProgress.current = scrollProgress.get();
  };

  const handleDrag = (_, info) => {
    dragDistanceRef.current += Math.abs(info.delta.x);
    const delta = -info.delta.x / config.sensitivity;
    const next = scrollProgress.get() + delta;
    targetRef.current = next;
    scrollProgress.set(next);
  };

  const handleDragEnd = (_, info) => {
    const distanceShift = -info.offset.x / config.distanceDivisor;
    const velocityShift = -info.velocity.x / config.velocityDivisor;
    let totalShift = Math.round(distanceShift + velocityShift);
    totalShift = Math.max(-3, Math.min(3, totalShift));
    const target = Math.round(startProgress.current) + totalShift;
    animateTo(target);
  };

  if (total === 0) return null;

  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", width:"100%" }}>
      <div style={{ position:"relative", width:"100%", maxWidth:960, height: windowWidth < 640 ? 240 : windowWidth < 1024 ? 300 : 340, display:"flex", alignItems:"center", justifyContent:"center", userSelect:"none" }}>
        <motion.div
          drag="x"
          dragConstraints={{ left:0, right:0 }}
          dragElastic={0}
          onPointerDown={handlePointerDown}
          onDragStart={handleDragStart}
          onDrag={handleDrag}
          onDragEnd={handleDragEnd}
          onClick={openActive}
          style={{ position:"absolute", inset:0, zIndex:50, cursor:"grab", touchAction:"pan-y" }}
          whileTap={{ cursor:"grabbing" }}
        />
        {tools.map((tool, i) => (
          <ToolCard key={tool.name} tool={tool} index={i} total={total} progress={scrollProgress} config={config} />
        ))}
      </div>

      {/* Controls */}
      <div style={{ display:"flex", alignItems:"center", gap:20, marginTop:28 }}>
        <button onClick={() => goTo(-1)} aria-label="Previous tool" style={{
          width:38, height:38, borderRadius:9999, border:"1px solid rgb(var(--ink-rgb) / 0.2)", background:"rgb(var(--surface) / 0.48)",
          color:"var(--ink)", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", transition:"all 0.25s",
        }}>
          <ChevronDown size={16} style={{ transform:"rotate(90deg)" }} />
        </button>
        <div style={{ fontSize:13, color:"rgb(var(--ink-rgb) / 0.75)", minWidth:120, textAlign:"center" }}>
          <span style={{ color:"var(--accent)", fontWeight:600 }}>{tools[activeIndex]?.name}</span>
          <span style={{ display:"block", fontSize:11, marginTop:2 }}>{activeIndex + 1} / {total}</span>
        </div>
        <button onClick={() => goTo(1)} aria-label="Next tool" style={{
          width:38, height:38, borderRadius:9999, border:"1px solid rgb(var(--ink-rgb) / 0.2)", background:"rgb(var(--surface) / 0.48)",
          color:"var(--ink)", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", transition:"all 0.25s",
        }}>
          <ChevronDown size={16} style={{ transform:"rotate(-90deg)" }} />
        </button>
      </div>
    </div>
  );
}

function ToolsSection() {
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState("wheel"); // "wheel" | "arc"

  const filtered = query.trim() === ""
    ? TOOLS
    : TOOLS.filter(t => t.keyword.toLowerCase().includes(query.toLowerCase()) || t.name.toLowerCase().includes(query.toLowerCase()));

  const wheelItems = filtered.map(t => ({
    title: t.name,
    icon: t.icon,
    href: t.href,
  }));

  return (
    <section id="tools" className="zae-section-divider" style={{ position:"relative",background:"transparent",color:"var(--ink)",padding:"clamp(64px, 8vw, 96px) clamp(16px, 5vw, 56px) clamp(420px, 44vw, 860px)" }}>
      <DesertScene name="harvester" focus={0.8} height={1000} flyer={{ to:"right",top:"33%" }} />
      <div style={{ position:"absolute",top:"4%",left:"-4%",opacity:0.6,pointerEvents:"none" }}>
        <ScrollSpin size={200} accent="var(--ink)" dim={0.7} reverse variant="triangle" />
      </div>
      <div style={{ maxWidth:1152,margin:"0 auto",position:"relative",zIndex:1 }}>
        <div className="tools-bento-layout">
          {/* Left Control Panel */}
          <div className="tools-control-card glass-panel">
            <div className="tools-header-block">
              <p style={{ fontSize:11,textTransform:"uppercase",letterSpacing:"0.3em",color:"var(--accent)",fontWeight:600,marginBottom:14 }}>Tools Collection</p>
              <h2 style={{ fontSize:"clamp(30px,4.2vw,48px)",fontWeight:500,letterSpacing:"-0.06em",lineHeight:0.96,marginBottom:14 }}>
                Quick access to <span className="font-playfair">all</span> tools.
              </h2>
              <p style={{ color:"rgb(var(--ink-rgb) / 0.77)",fontSize:14.5,lineHeight:1.65,maxWidth:360 }}>
                Every productivity tool in one searchable place. Turn the 3D wheel or browse the arc carousel.
              </p>
            </div>

            <div style={{ display:"flex",flexDirection:"column",gap:14 }}>
              {/* Search */}
              <div style={{ position:"relative",width:"100%" }}>
                <Search size={16} style={{ position:"absolute",left:18,top:"50%",transform:"translateY(-50%)",color:"rgb(var(--ink-rgb) / 0.63)",pointerEvents:"none" }} />
                <input className="search-input-styled" placeholder="Search tools (Github, Zae AI, etc)..." value={query} onChange={e => setQuery(e.target.value)} />
              </div>

              {/* View Toggle */}
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,padding:4,borderRadius:9999,background:"rgb(var(--surface) / 0.41)",border:"1px solid rgb(var(--ink-rgb) / 0.1)" }}>
                <button
                  type="button"
                  onClick={() => setViewMode("wheel")}
                  style={{
                    padding: "9px 14px",
                    borderRadius: 9999,
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: "0.02em",
                    cursor: "pointer",
                    transition: "all 0.25s ease",
                    border: viewMode === "wheel" ? "1px solid var(--accent)" : "1px solid transparent",
                    background: viewMode === "wheel" ? "linear-gradient(135deg, var(--accent) 0%, var(--accent-deep) 100%)" : "transparent",
                    color: viewMode === "wheel" ? "#fff" : "rgb(var(--ink-rgb) / 0.81)",
                    boxShadow: viewMode === "wheel" ? "0 4px 18px rgb(var(--accent-rgb) / 0.35)" : "none",
                  }}
                >
                  3D Wheel Drum
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("arc")}
                  style={{
                    padding: "9px 14px",
                    borderRadius: 9999,
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: "0.02em",
                    cursor: "pointer",
                    transition: "all 0.25s ease",
                    border: viewMode === "arc" ? "1px solid var(--accent)" : "1px solid transparent",
                    background: viewMode === "arc" ? "linear-gradient(135deg, var(--accent) 0%, var(--accent-deep) 100%)" : "transparent",
                    color: viewMode === "arc" ? "#fff" : "rgb(var(--ink-rgb) / 0.81)",
                    boxShadow: viewMode === "arc" ? "0 4px 18px rgb(var(--accent-rgb) / 0.35)" : "none",
                  }}
                >
                  Arc Carousel
                </button>
              </div>

              {viewMode === "wheel" && filtered.length > 0 && (
                <div style={{ paddingTop:10,borderTop:"1px solid rgb(var(--ink-rgb) / 0.09)",fontSize:11,color:"rgb(var(--ink-rgb) / 0.67)",letterSpacing:"0.08em",textTransform:"uppercase",fontFamily:"ui-monospace, SFMono-Regular, Menlo, monospace",textAlign:"center" }}>
                  Scroll or drag up/down to rotate • Click card to open
                </div>
              )}
            </div>
          </div>

          {/* Right Interactive Showcase Stage */}
          <div className="tools-stage-panel shadow-2xl backdrop-blur-md max-md:backdrop-blur-none" style={{ minHeight:520 }}>
            {filtered.length > 0 ? (
              viewMode === "wheel" ? (
                <div key={`${query}-${filtered.length}`} className="relative w-full h-[480px] sm:h-[560px]">
                  <Deferred fallback={
                    <div className="w-full h-full flex items-center justify-center text-ink/65 text-xs font-mono">
                      Loading 3D Wheel Drum...
                    </div>
                  }>
                    <WorksWheel
                      items={wheelItems}
                      label="Tools '26"
                      action="Open"
                      className="w-full h-full bg-transparent text-ink"
                    />
                  </Deferred>
                </div>
              ) : (
                <div className="w-full py-10 px-4">
                  <ToolsCarousel key={query} tools={filtered} />
                </div>
              )
            ) : (
              <div style={{ textAlign:"center",color:"rgb(var(--ink-rgb) / 0.66)",fontStyle:"italic",padding:40 }}>No tools found.</div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Prompts (Zae Labs) ───────────────────────────────────────────────────────
// ─── Wokwi Projects (image + code modal) ──────────────────────────────────────
// GANTI konten di bawah ini dengan project Wokwi kamu yang asli:
// - image: link gambar rasio 16:9 (screenshot circuit / hasil simulasi kamu)
// - code: isi kode Arduino/C++ dari project wokwi.com kamu
const WOKWI_PROJECTS = [
  {
    Icon: Code2,
    title: "Birthday Greetings Using Arduino",
    desc: "A creative Arduino project to display or play custom birthday greetings.",
    pill: "Get Code",
    image: "/HBD.png",
    code: `//code by ZaeLabs

#include <Wire.h>
#include <LiquidCrystal_I2C.h>

LiquidCrystal_I2C lcd(0x27, 16, 2);
#define NOTE_B0  31
#define NOTE_C1  33
#define NOTE_CS1 35
#define NOTE_D1  37
#define NOTE_DS1 39
#define NOTE_E1  41
#define NOTE_F1  44
#define NOTE_FS1 46
#define NOTE_G1  49
#define NOTE_GS1 52
#define NOTE_A1  55
#define NOTE_AS1 58
#define NOTE_B1  62
#define NOTE_C2  65
#define NOTE_CS2 69
#define NOTE_D2  73
#define NOTE_DS2 78
#define NOTE_E2  82
#define NOTE_F2  87
#define NOTE_FS2 93
#define NOTE_G2  98
#define NOTE_GS2 104
#define NOTE_A2  110
#define NOTE_AS2 117
#define NOTE_B2  123
#define NOTE_C3  131
#define NOTE_CS3 139
#define NOTE_D3  147
#define NOTE_DS3 156
#define NOTE_E3  165
#define NOTE_F3  175
#define NOTE_FS3 185
#define NOTE_G3  196
#define NOTE_GS3 208
#define NOTE_A3  220
#define NOTE_AS3 233
#define NOTE_B3  247
#define NOTE_C4  262
#define NOTE_CS4 277
#define NOTE_D4  294
#define NOTE_DS4 311
#define NOTE_E4  330
#define NOTE_F4  349
#define NOTE_FS4 370
#define NOTE_G4  392
#define NOTE_GS4 415
#define NOTE_A4  440
#define NOTE_AS4 466
#define NOTE_B4  494
#define NOTE_C5  523
#define NOTE_CS5 554
#define NOTE_D5  587
#define NOTE_DS5 622
#define NOTE_E5  659
#define NOTE_F5  698
#define NOTE_FS5 740
#define NOTE_G5  784
#define NOTE_GS5 831
#define NOTE_A5  880
#define NOTE_AS5 932
#define NOTE_B5  988
#define NOTE_C6  1047
#define NOTE_CS6 1109
#define NOTE_D6  1175
#define NOTE_DS6 1245
#define NOTE_E6  1319
#define NOTE_F6  1397
#define NOTE_FS6 1480
#define NOTE_G6  1568
#define NOTE_GS6 1661
#define NOTE_A6  1760
#define NOTE_AS6 1865
#define NOTE_B6  1976
#define NOTE_C7  2093
#define NOTE_CS7 2217
#define NOTE_D7  2349
#define NOTE_DS7 2489
#define NOTE_E7  2637
#define NOTE_F7  2794
#define NOTE_FS7 2960
#define NOTE_G7  3136
#define NOTE_GS7 3322
#define NOTE_A7  3520
#define NOTE_AS7 3729
#define NOTE_B7  3951
#define NOTE_C8  4186
#define NOTE_CS8 4435
#define NOTE_D8  4699
#define NOTE_DS8 4978
#define REST      0

int ledPin = A2;

int tempo = 250;

int buzzer = A3;

int melody[] = {

  // Happy Birthday Note

  NOTE_C4, 4, NOTE_C4, 8,
  NOTE_D4, -4, NOTE_C4, -4, NOTE_F4, -4,
  NOTE_E4, -2, NOTE_C4, 4, NOTE_C4, 8,
  NOTE_D4, -4, NOTE_C4, -4, NOTE_G4, -4,
  NOTE_F4, -2, NOTE_C4, 4, NOTE_C4, 8,

  NOTE_C5, -4, NOTE_A4, -4, NOTE_F4, -4,
  NOTE_E4, -4, NOTE_D4, -4, NOTE_AS4, 4, NOTE_AS4, 8,
  NOTE_A4, -4, NOTE_F4, -4, NOTE_G4, -4,
  NOTE_F4, -2,

  NOTE_C4, 4, NOTE_C4, 8,
  NOTE_D4, -4, NOTE_C4, -4, NOTE_F4, -4,
  NOTE_E4, -2, NOTE_C4, 4, NOTE_C4, 8,
  NOTE_D4, -4, NOTE_C4, -4, NOTE_G4, -4,
  NOTE_F4, -2, NOTE_C4, 4, NOTE_C4, 8,

  NOTE_C5, -4, NOTE_A4, -4, NOTE_F4, -4,
  NOTE_E4, -4, NOTE_D4, -4, NOTE_AS4, 4, NOTE_AS4, 8,
  NOTE_A4, -4, NOTE_F4, -4, NOTE_G4, -4,
  NOTE_F4, -2,

};

int notes = sizeof(melody) / sizeof(melody[0]) / 2;

int wholenote = (60000 * 4) / tempo;

int divider = 0, noteDuration = 0;

void setup() {

  lcd.init();
  lcd.backlight();
  lcd.setCursor(0, 0);
  lcd.print("Happy Birthday !");
  lcd.setCursor(0, 1);
  lcd.print("Pricilia BB");

  for (int thisNote = 0; thisNote < notes * 2; thisNote = thisNote + 2) {

    divider = melody[thisNote + 1];
    if (divider > 0) {
      noteDuration = (wholenote) / divider;
    } else if (divider < 0) {
      noteDuration = (wholenote) / abs(divider);
      noteDuration *= 1.5;
    }

    tone(buzzer, melody[thisNote], noteDuration * 0.9);

    delay(noteDuration);

    noTone(buzzer);

    pinMode(ledPin, OUTPUT);

    digitalWrite(ledPin, HIGH); 
    delay(noteDuration);          
    digitalWrite(ledPin, LOW);   
  }
}

void loop() {

}`,
  },
  {
    Icon: Code2,
    title: "Measuring Distance Using Ultrasonic Sensor",
    desc: "Learn how to accurately measure distance and detect objects using the HC-SR04 ultrasonic sensor with Arduino.",
    pill: "Get Code",
    image: "/Distance.png",
    code: `//code by ZaeLabs

#include <LiquidCrystal_I2C.h>
LiquidCrystal_I2C lcd(0x27, 16, 2);
const int greenLed = 5;
const int yellowLed = 6;
const int redLed = 7;
const float soundSpeed = 0.0342;

long getDistance(int trigPin, int echoPin) {
  pinMode(trigPin, OUTPUT);
  digitalWrite(trigPin, LOW);
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  pinMode(echoPin, INPUT);
  return pulseIn(echoPin, HIGH);
}

void turnOnGreenLed() {
  digitalWrite(greenLed, HIGH);
  digitalWrite(yellowLed, LOW);
  digitalWrite(redLed, LOW);
}

void turnOnYellowLed() {
  digitalWrite(greenLed, LOW);
  digitalWrite(yellowLed, HIGH);
  digitalWrite(redLed, LOW);
}

void turnOnRedLed() {
  digitalWrite(greenLed, LOW);
  digitalWrite(yellowLed, LOW);
  digitalWrite(redLed, HIGH);
}

void setup() {
  pinMode(greenLed, OUTPUT);
  pinMode(yellowLed, OUTPUT);
  pinMode(redLed, OUTPUT);
  lcd.init();
  lcd.begin(16, 2);
  lcd.backlight();
  Serial.begin(9600);
  Serial.println("Suprapto - TI721378");
}

void loop() {
  // Mengukur jarak menggunakan sensor ultrasonik
  int distance = round((getDistance(9, 10) * soundSpeed) / 2);

  // Menampilkan jarak di Serial Monitor
  Serial.print("Distance: ");
  Serial.print(distance);
  Serial.println(" cm");

  // Menampilkan jarak di LCD I2C
  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("Distance: ");
  lcd.print(distance);
  lcd.print(" cm");

  // Mengatur LED berdasarkan jarak
  if (distance > 15) {
    turnOnGreenLed();
  } else if (distance >= 5 && distance <= 15) {
    turnOnYellowLed();
  } else {
    turnOnRedLed();
  }
  delay(250);
}`,
  },
  {
    Icon: Code2,
    title: "Traffic Light With Push Button",
    desc: "Build an interactive traffic light system with a pedestrian crosswalk button using Arduino.",
    pill: "Get Code",
    image: "/Traffict.png",
    code: `//code by ZaeLabs

#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>

#define SCREEN_WIDTH 128
#define SCREEN_HEIGHT 64
Adafruit_SSD1306 display(SCREEN_WIDTH, SCREEN_HEIGHT, &Wire, -1);

String oled_last = ""; 

int sinal_pedestre[2] = { A1, A0 };     
int sinal_carros[3]   = { A2, A3, A4 }; 

byte botao = 7;

unsigned long t_0;
unsigned long t_1;
unsigned int safe_time;
unsigned int min_green = 4000; 
unsigned int total_green = 8000; 

int disp[10][8] = {
  { 0, 1, 1, 1, 1, 1, 1, 0 }, 
  { 0, 1, 0, 0, 1, 0, 0, 0 }, 
  { 0, 0, 1, 1, 1, 1, 0, 1 }, 
  { 0, 1, 1, 0, 1, 1, 0, 1 }, 
  { 0, 1, 0, 0, 1, 0, 1, 1 }, 
  { 0, 1, 1, 0, 0, 1, 1, 1 }, 
  { 0, 1, 1, 1, 0, 1, 1, 1 }, 
  { 0, 1, 0, 0, 1, 1, 0, 0 }, 
  { 0, 1, 1, 1, 1, 1, 1, 1 }, 
  { 0, 1, 1, 0, 1, 1, 1, 1 }  
};

void setup() {
  for (int i = 2; i < 9; i++) pinMode(i, OUTPUT);
  for (int i = A0; i <= A4; i++) pinMode(i, OUTPUT);

  pinMode(botao, INPUT_PULLUP);

  if (!display.begin(SSD1306_SWITCHCAPVCC, 0x3C)) {
    while (1); 
  }
  display.clearDisplay();
  display.display();

  t_0 = millis();
}

void loop() {
  number_display(5);
  oled_message("STOP");

  digitalWrite(sinal_carros[2], HIGH);
  digitalWrite(sinal_pedestre[0], HIGH);

  t_0 = millis();
  bool requested = false;

  while (true) {
    if (digitalRead(botao) == LOW) {
      delay(30); 
      if (digitalRead(botao) == LOW) requested = true;
    }

    t_1 = millis();

    if (requested && (t_1 - t_0) >= min_green) break;
  }

  safe_time = t_1 - t_0;
  if (safe_time > total_green) safe_time = total_green;

  delay(total_green - safe_time);

  digitalWrite(sinal_carros[2], LOW);
  digitalWrite(sinal_carros[1], HIGH);
  oled_message("SIAP-SIAP");
  delay(2500);

  digitalWrite(sinal_carros[1], LOW);
  digitalWrite(sinal_carros[0], HIGH);
  digitalWrite(sinal_pedestre[0], LOW);
  digitalWrite(sinal_pedestre[1], HIGH);
  oled_message("JALAN");

  unsigned long walk_start = millis();
  while (millis() - walk_start < 5000) {
    idle_display();
  }

  for (int k = 9; k > 0; k--) {
    number_display(k);
    oled_message("STOP " + String(k));
    delay(1000);
  }

  digitalWrite(sinal_carros[0], LOW);
  digitalWrite(sinal_pedestre[1], LOW);
  clear_number_display();
}

void number_display(int m) {
  for (int j = 2; j < 9; j++) {
    digitalWrite(j, disp[m][j - 1]);
  }
}

void clear_number_display() {
  for (int i = 2; i < 9; i++) {
    digitalWrite(i, 0);
  }
}

void idle_display() {
  clear_number_display();
  digitalWrite(3, 1);
  delay(150);
  digitalWrite(3, 0);
  digitalWrite(8, 1);
  delay(150);
  digitalWrite(8, 0);
  digitalWrite(6, 1);
  delay(150);
  digitalWrite(6, 0);
  delay(150);
}

void oled_message(String msg) {
  if (msg == oled_last) return;
  oled_last = msg;
  display.clearDisplay();
  display.setTextSize(2);
  display.setTextColor(SSD1306_WHITE);
  display.setCursor(10, 20);
  display.println(msg);
  display.display();
}
`,
  },
  {
    Icon: Code2,
    title: "Earthquake Detection Using ESP32",
    desc: "Create a smart IoT earthquake detector with ESP32 that monitors seismic vibrations and sends real-time alerts.",
    pill: "Get Code",
    image: "/Earthquake.png",
    code: `//code by ZaeLabs

#include <Adafruit_MPU6050.h>
#include <Adafruit_Sensor.h>
#include <Wire.h>

Adafruit_MPU6050 mpu;

float Scala_richter = 0;

#define THINGER_SERIAL_DEBUG

#include <ThingerESP32.h>

#define USERNAME "ZaeLabs"
#define DEVICE_ID "Earthquake"
#define DEVICE_CREDENTIAL "xxxxxxxxxxx"

#define SSID "Wokwi-GUEST"
#define SSID_PASSWORD "xxxxxxxxxxx"

ThingerESP32 thing(USERNAME, DEVICE_ID, DEVICE_CREDENTIAL);


void setup(void) {
  Serial.begin(115200);
  pinMode(19, OUTPUT);
  pinMode(18, OUTPUT);
  pinMode(5, OUTPUT);
  while (!mpu.begin()) {
    Serial.println("MPU6050 not connected!");
    delay(1000);
  }
  Serial.println("MPU6050 ready!");
  thing.add_wifi(SSID, SSID_PASSWORD);
}

sensors_event_t event;

void loop() {
  thing["valueSR"] >> outputValue(ScalaRichter());

  beeb();
  thing.handle();
}

float ScalaRichter(){
  mpu.getAccelerometerSensor()->getEvent(&event);
  float yKuadrat = event.acceleration.y * event.acceleration.y; 
  float xKuadrat = event.acceleration.x * event.acceleration.x;
  Scala_richter = sqrt(yKuadrat + xKuadrat);

  return Scala_richter;
}

void beeb(){
  float valueSR = ScalaRichter();
  Serial.print(valueSR);
  Serial.println(" Magnitude");
  if(event.acceleration.y >= 0 && event.acceleration.x >= 0){
    if(valueSR <= 0){
      tone(26, 0);
    }else if(valueSR > 0 && valueSR <= 3){
      tone(26, 500);
      digitalWrite(19, HIGH);
      delay(1000);
      noTone(26);
      digitalWrite(19, LOW);
      delay(1000);
    }else if(valueSR > 3 && valueSR <= 4.5){
      tone(26, 500);
      digitalWrite(18, HIGH);
      delay(500);
      noTone(26);
      digitalWrite(18, LOW);
      delay(500);
    }else if(valueSR > 4.5 && valueSR <= 6){
      tone(26, 500);
      digitalWrite(18, HIGH);
      delay(250);
      noTone(26);
      digitalWrite(18, LOW);
      delay(250);
    }else if(valueSR > 6){
      tone(26, 500);
      digitalWrite(5, HIGH);
      delay(100);
      noTone(26);
      digitalWrite(5, LOW);
      delay(100);
    }
  }else{
    tone(26, 0);
  }
}`,
  },
];

function PromptsSection() {
  return (
    <Deferred
      fallback={
        <section id="prompts" style={{ height: "100svh", display: "grid", placeItems: "center", color: "#666" }}>
          Loading Showcase…
        </section>
      }
    >
      <BuildsPromptsShowcase wokwiProjects={WOKWI_PROJECTS} promptItems={CHATGPT_PROMPTS} />
    </Deferred>
  );
}

// ─── ChatGPT Prompt Library ────────────────────────────────────────────────────
// GANTI konten "prompt" di bawah ini dengan prompt ChatGPT asli yang kamu buat.
const CHATGPT_PROMPTS = [
  {
    Icon: Code2,
    title: "Web Prompts",
    desc: 'This prompt specifies a dark, cinematic landing page for a creative studio called "Prisma," built with React + Vite + TypeScript + Tailwind CSS. It has three sections — a full-screen video Hero with animated giant title text, an About section with scroll-linked text reveal, and a Features section with four animated cards (one video, three checklist-style) — all styled with a warm cream-on-black color palette, custom Google Fonts, noise-texture overlays, and framer-motion animations throughout.',
    pill: "Get Prompt",
    prompt: `Create a React + Vite + TypeScript + Tailwind CSS landing page for a creative studio called "Prisma". The page has 3 sections: Hero, About, and Features. Use framer-motion for animations and lucide-react for icons. The design is dark, moody, and cinematic with a warm cream color palette.

FONTS

Load two Google Fonts in index.html:

Almarai (weights: 300, 400, 700, 800) -- used as the global default font
Instrument Serif (italic only) -- used for italic accent text in the About section
In index.css, set the global font family:


* { font-family: 'Almarai', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif; }
In tailwind.config.js, extend:

colors.primary: #DEDBC8 (warm cream, used for all primary text and accents)
fontFamily.serif: ['"Instrument Serif"', 'serif']
COLOR SYSTEM

Background: black (#000000) globally, #101010 for the About card, #212121 for Features cards
Primary text color: #E1E0CC (applied via inline style, slightly different from Tailwind primary)
Tailwind primary: #DEDBC8 (used for utility classes like text-primary, text-primary/70)
Gray text: text-gray-400, text-gray-500
Navbar link color: rgba(225, 224, 204, 0.8) with hover: #E1E0CC
CUSTOM CSS UTILITIES (index.css)

Two SVG noise texture utilities:

.noise-overlay: fractal noise (baseFrequency: 0.85, numOctaves: 3) used as overlay on hero video
.bg-noise: fractal noise (baseFrequency: 0.9, numOctaves: 4) used as subtle background in Features section
Both use inline SVG data URIs with feTurbulence filter.

SECTION 1: HERO

Full viewport height (h-screen). The entire section has p-4 md:p-6 padding creating an inset effect. Inside is a container with rounded-2xl md:rounded-[2rem] and overflow-hidden.

Background video:

URL: https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4
autoPlay loop muted playsInline, object-cover, fills entire container
Noise overlay on top: .noise-overlay with opacity-[0.7] mix-blend-overlay pointer-events-none
Gradient overlay: bg-gradient-to-b from-black/30 via-transparent to-black/60
Navbar:

Absolutely positioned at top center
Black background pill that hangs from top edge: bg-black rounded-b-2xl md:rounded-b-3xl px-4 py-2 md:px-8
5 nav items: "Our story", "Collective", "Workshops", "Programs", "Inquiries"
Text size: text-[10px] sm:text-xs md:text-sm
Gap between items: gap-3 sm:gap-6 md:gap-12 lg:gap-14
Link color: rgba(225, 224, 204, 0.8), hover: #E1E0CC (inline styles)
Hero Content (bottom-aligned):

Absolutely positioned at bottom: absolute bottom-0 left-0 right-0
12-column grid: left 8 columns for heading, right 4 columns for text + button
Giant heading "Prisma" using WordsPullUp component:
Responsive sizes: text-[26vw] sm:text-[24vw] md:text-[22vw] lg:text-[20vw] xl:text-[19vw] 2xl:text-[20vw]
font-medium leading-[0.85] tracking-[-0.07em]
Color: #E1E0CC
Has a superscript asterisk (*) on the final "a" of "Prisma": positioned with absolute top-[0.65em] -right-[0.3em] text-[0.31em]
Pull-up animation: each word slides up from y:20 with staggered delay of 0.08s, triggered by useInView
Description paragraph (right column):
"Prisma is a worldwide network of visual artists, filmmakers and storytellers bound not by place, status or labels but by passion and hunger to unlock potential through our unique perspectives."
text-primary/70 text-xs sm:text-sm md:text-base, line-height: 1.2
Framer motion: fade up from y:20, delay 0.5s, custom ease [0.16, 1, 0.3, 1]
CTA Button "Join the lab":
Pill shape: bg-primary rounded-full
Black text, font-medium, text-sm sm:text-base
Right side has a black circle (bg-black rounded-full w-9 h-9 sm:w-10 sm:h-10) containing a white/cream ArrowRight icon
Hover: gap increases (hover:gap-3), circle scales up (group-hover:scale-110)
Framer motion: fade up from y:20, delay 0.7s, same custom ease
SECTION 2: ABOUT

bg-black, padded section with centered content
Inner card: bg-[#101010], centered text, max-w-6xl
Top: small label "Visual arts" in text-primary, text-[10px] sm:text-xs
Main heading uses WordsPullUpMultiStyle component with 3 segments:
"I am Marcus Chen," -- font-normal (Almarai)
"a self-taught director." -- italic font-serif (Instrument Serif italic)
"I have skills in color grading, visual effects, and narrative design." -- font-normal
Container: text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl max-w-3xl mx-auto leading-[0.95] sm:leading-[0.9]
Each word animates in with pull-up effect (y:20 to y:0), staggered at 0.08s delay
Body paragraph below with scroll-linked character opacity animation:
Text: "Over the last seven years, I have worked with Parallax, a Berlin-based production house that crafts cinema, series, and Noir Studio in Paris. Together, we have created work that has earned international acclaim at several major festivals."
text-[#DEDBC8], text-xs sm:text-sm md:text-base
Each character is individually wrapped in an AnimatedLetter component
Uses useScroll with target offset ['start 0.8', 'end 0.2']
Each character's opacity transitions from 0.2 to 1 based on scroll position, creating a progressive text reveal effect
Character staggering: charProgress = index / totalChars, range [charProgress - 0.1, charProgress + 0.05]
SECTION 3: FEATURES

min-h-screen bg-black, with subtle .bg-noise overlay at opacity-[0.15]
Header text uses WordsPullUpMultiStyle:
Line 1: "Studio-grade workflows for visionary creators." in cream
Line 2: "Built for pure vision. Powered by art." in text-gray-500
Both: text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal
4-column card grid (lg:h-[480px], gap-3 sm:gap-2 md:gap-1):

Each card has staggered entrance animation: scale from 0.95 + fade in, triggered by useInView (once, margin "-100px"), staggered at 0.15s intervals with ease [0.22, 1, 0.36, 1].

Card 1 - Video card: Full video background (URL: https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4), autoPlay loop muted playsInline, object-cover. Bottom text: "Your creative canvas." in #E1E0CC.

Card 2 - "Project Storyboard." (01): bg-[#212121], small image icon at top (https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171918_4a5edc79-d78f-4637-ac8b-53c43c220606.png&w=1280&q=85, 10x10 sm:12x12 rounded), title with number, 4 checklist items with green Check icons, "Learn more" link with rotated arrow (-45deg).

Card 3 - "Smart Critiques." (02): Same layout as Card 2. Icon: https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171741_ed9845ab-f5b2-4018-8ce7-07cc01823522.png&w=1280&q=85. 3 checklist items about AI analysis, creative notes, tool integrations.

Card 4 - "Immersion Capsule." (03): Same layout. Icon: https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171809_f56666dc-c099-4778-ad82-9ad4f209567b.png&w=1280&q=85. 3 checklist items about notification silencing, ambient soundscapes, schedule syncing.

All feature card checklist items use Check icon from lucide-react in text-primary color, with text-gray-400 description text. "Learn more" buttons use ArrowRight rotated -45deg.

SHARED ANIMATION COMPONENTS

WordsPullUp: Splits text by spaces, each word is a motion.span that slides up (y:20 to 0) with staggered delay. Uses useInView (once: true). Supports showAsterisk prop that adds a superscript * after the last character "a" of the final word.

WordsPullUpMultiStyle: Takes an array of {text, className} segments, splits all into individual words preserving per-word className. Same pull-up animation. Words are wrapped in inline-flex flex-wrap justify-center.

RESPONSIVE BREAKPOINTS

The page is fully responsive across mobile, tablet, and desktop. Cards in Features switch from 1-col (mobile) to 2-col (md) to 4-col (lg). Hero text scales from 26vw down to 19vw. Navbar items compress with smaller gaps on mobile. All padding, font sizes, and spacing use Tailwind responsive prefixes (sm/md/lg/xl/2xl).

TECH STACK

Vite + React 18 + TypeScript
Tailwind CSS 3
framer-motion (for all animations: pull-up text, fade-in, scroll-linked opacity, card entrances)
lucide-react (ArrowRight, Check icons)`,
  },
  {
    Icon: Code2,
    title: "Web Prompts",
    desc: 'This is a spec for a full-screen dark hero section (deep blue-purple background) with a looping fade-in/fade-out background video controlled via requestAnimationFrame, a navbar with dropdown nav items and a "Sign Up" button, a huge "Power AI" headline (with "AI" in an indigo-purple-amber gradient), a subtitle and "Schedule a Consult" CTA, and an infinite-scrolling logo marquee at the bottom showcasing brand names with liquid-glass icon styling.',
    pill: "Get Prompt",
    prompt: `Create a full-screen dark hero section with a looping background video, navbar, headline, subtitle, CTA button, and a logo marquee at the bottom. Here are the exact specifications:

Theme & Colors (index.css CSS variables):
Background: 260 87% 3% (deep dark blue-purple)
Foreground: 40 6% 95% (off-white)
Hero sub text: 40 6% 82%
Body font: Geist Sans (via @fontsource/geist-sans)
Headline font: General Sans (loaded from Fontshare: https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600,700&display=swap)

Background Video (Index page wrapper):
Video URL: https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_065045_c44942da-53c6-4804-b734-f9e07fc22e08.mp4
Positioned absolute inset-0 w-full h-full object-cover behind all content
Starts with opacity: 0
Custom JS-controlled fade loop: 0.5s fade-in at start, 0.5s fade-out at end, using requestAnimationFrame. On ended, opacity resets to 0, waits 100ms, then replays from 0
No gradient overlays on the video
The wrapper div has overflow-hidden, the hero content sits in a relative z-10 div above

Blurred overlay shape (centered behind content):
w-[984px] h-[527px] opacity-90 bg-gray-950 blur-[82px]
Absolutely positioned at top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
pointer-events-none
The hero section has overflow-visible so the blur is not clipped

Navbar:
Full width, py-5 px-8, flex row with justify-between
Left: logo image (src/assets/logo.png, height 32px)
Center: nav items — "Features" (with ChevronDown), "Solutions", "Plans", "Learning" (with ChevronDown). Each is a button with text-foreground/90 and hover transition
Right: "Sign Up" button using heroSecondary variant, rounded-full px-4 py-2
Below navbar: a 1px divider line with gradient from-transparent via-foreground/20 to-transparent, offset mt-[3px]

Hero content (vertically centered in remaining space via flex-1):
Headline: "Power AI" at text-[220px], font-normal, leading-[1.02], tracking-[-0.024em], font-family General Sans
"Power " is plain text-foreground
"AI" uses bg-clip-text text-transparent with backgroundImage: linear-gradient(to left, #6366f1, #a855f7, #fcd34d) (indigo → purple → amber)
Subtitle: "The most powerful AI ever deployed / in talent acquisition" — text-hero-sub, text-lg, leading-8, max-w-md, mt-[9px], opacity-80
CTA: "Schedule a Consult" button, heroSecondary variant, px-[29px] py-[24px], mt-[25px]

Logo marquee (pinned to bottom of hero, pb-10):
Container: max-w-5xl mx-auto
Left side: static text "Relied on by brands / across the globe" in text-foreground/50 text-sm
Right side: infinite scrolling marquee with logos: Vortex, Nimbus, Prysma, Cirrus, Kynder, Halcyn (duplicated for seamless loop)
Each logo: a liquid-glass 24x24 rounded-lg icon showing the first letter, plus the name in text-base font-semibold text-foreground
Marquee animation: translateX(0%) → translateX(-50%), 20s linear infinite
gap-16 between logos, gap-12 between text and marquee

Liquid glass utility class (in index.css):
.liquid-glass { background: rgba(255, 255, 255, 0.01); background-blend-mode: luminosity; backdrop-filter: blur(4px); border: none; box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.1); position: relative; overflow: hidden; }
.liquid-glass::before { content: ""; position: absolute; inset: 0; border-radius: inherit; padding: 1.4px; background: linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.15) 20%, rgba(255,255,255,0) 40%, rgba(255,255,255,0) 60%, rgba(255,255,255,0.15) 80%, rgba(255,255,255,0.45) 100%); -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: xor; mask-composite: exclude; pointer-events: none; }

Section structure: min-h-screen flex flex-col — navbar at top, content centered via flex-1 flex items-center justify-center, marquee at bottom.`,
  },
  {
    Icon: Code2,
    title: "Liquid Glass",
    displayTitle: "Liquid Glass UI",
    image: "/prompts/liquid-glass-ui.png",
    desc: 'This is a task spec for integrating a pre-built "Liquid Glass" React component (a macOS-style frosted-glass dock/button UI with an SVG distortion filter) into an existing shadcn/Tailwind/TypeScript codebase. It includes the full component code, setup instructions to verify or install shadcn/Tailwind/TypeScript if missing, the exact file paths to copy the code into, required CSS keyframes to add, and a checklist for installing dependencies, sourcing image assets, and using lucide-react icons.',
    pill: "Get Prompt",
    prompt: `You are given a task to integrate an existing React component in the codebase

The codebase should support:
- shadcn project structure  
- Tailwind CSS
- Typescript

If it doesn't, provide instructions on how to setup project via shadcn CLI, install Tailwind or Typescript.

Determine the default path for components and styles. 
If default path for components is not /components/ui, provide instructions on why it's important to create this folder
Copy-paste this component to /components/ui folder:
\`\`\`tsx
liquid-glass.tsx
"use client";

import React from "react";

// Types
interface GlassEffectProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  href?: string;
  target?: string;
}

interface DockIcon {
  src: string;
  alt: string;
  onClick?: () => void;
}

// Glass Effect Wrapper Component
const GlassEffect: React.FC<GlassEffectProps> = ({
  children,
  className = "",
  style = {},
  href,
  target = "_blank",
}) => {
  const glassStyle = {
    boxShadow: "0 6px 6px rgba(0, 0, 0, 0.2), 0 0 20px rgba(0, 0, 0, 0.1)",
    transitionTimingFunction: "cubic-bezier(0.175, 0.885, 0.32, 2.2)",
    ...style,
  };

  const content = (
    <div
      className={\`relative flex font-semibold overflow-hidden text-black cursor-pointer transition-all duration-700 \${className}\`}
      style={glassStyle}
    >
      {/* Glass Layers */}
      <div
        className="absolute inset-0 z-0 overflow-hidden rounded-inherit rounded-3xl"
        style={{
          backdropFilter: "blur(3px)",
          filter: "url(#glass-distortion)",
          isolation: "isolate",
        }}
      />
      <div
        className="absolute inset-0 z-10 rounded-inherit"
        style={{ background: "rgba(255, 255, 255, 0.25)" }}
      />
      <div
        className="absolute inset-0 z-20 rounded-inherit rounded-3xl overflow-hidden"
        style={{
          boxShadow:
            "inset 2px 2px 1px 0 rgba(255, 255, 255, 0.5), inset -1px -1px 1px 1px rgba(255, 255, 255, 0.5)",
        }}
      />

      {/* Content */}
      <div className="relative z-30">{children}</div>
    </div>
  );

  return href ? (
    <a href={href} target={target} rel="noopener noreferrer" className="block">
      {content}
    </a>
  ) : (
    content
  );
};

// Dock Component
const GlassDock: React.FC<{ icons: DockIcon[]; href?: string }> = ({
  icons,
  href,
}) => (
  <GlassEffect
    href={href}
    className="rounded-3xl p-3 hover:p-4 hover:rounded-4xl"
  >
    <div className="flex items-center justify-center gap-2 rounded-3xl p-3 py-0 px-0.5 overflow-hidden">
      {icons.map((icon, index) => (
        <img
          key={index}
          src={icon.src}
          alt={icon.alt}
          loading="lazy"
          decoding="async"
          className="w-16 h-16 transition-all duration-700 hover:scale-110 cursor-pointer"
          style={{
            transformOrigin: "center center",
            transitionTimingFunction: "cubic-bezier(0.175, 0.885, 0.32, 2.2)",
          }}
          onClick={icon.onClick}
        />
      ))}
    </div>
  </GlassEffect>
);

// Button Component
const GlassButton: React.FC<{ children: React.ReactNode; href?: string }> = ({
  children,
  href,
}) => (
  <GlassEffect
    href={href}
    className="rounded-3xl px-10 py-6 hover:px-11 hover:py-7 hover:rounded-4xl overflow-hidden"
  >
    <div
      className="transition-all duration-700 hover:scale-95"
      style={{
        transitionTimingFunction: "cubic-bezier(0.175, 0.885, 0.32, 2.2)",
      }}
    >
      {children}
    </div>
  </GlassEffect>
);

// SVG Filter Component
const GlassFilter: React.FC = () => (
  <svg style={{ display: "none" }}>
    <filter
      id="glass-distortion"
      x="0%"
      y="0%"
      width="100%"
      height="100%"
      filterUnits="objectBoundingBox"
    >
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.001 0.005"
        numOctaves="1"
        seed="17"
        result="turbulence"
      />
      <feComponentTransfer in="turbulence" result="mapped">
        <feFuncR type="gamma" amplitude="1" exponent="10" offset="0.5" />
        <feFuncG type="gamma" amplitude="0" exponent="1" offset="0" />
        <feFuncB type="gamma" amplitude="0" exponent="1" offset="0.5" />
      </feComponentTransfer>
      <feGaussianBlur in="turbulence" stdDeviation="3" result="softMap" />
      <feSpecularLighting
        in="softMap"
        surfaceScale="5"
        specularConstant="1"
        specularExponent="100"
        lightingColor="white"
        result="specLight"
      >
        <fePointLight x="-200" y="-200" z="300" />
      </feSpecularLighting>
      <feComposite
        in="specLight"
        operator="arithmetic"
        k1="0"
        k2="1"
        k3="1"
        k4="0"
        result="litImage"
      />
      <feDisplacementMap
        in="SourceGraphic"
        in2="softMap"
        scale="200"
        xChannelSelector="R"
        yChannelSelector="G"
      />
    </filter>
  </svg>
);
// Main Component
export const Component = () => {
  const dockIcons: DockIcon[] = [
    {
      src: "https://parsefiles.back4app.com/JPaQcFfEEQ1ePBxbf6wvzkPMEqKYHhPYv8boI1Rc/a13d1acfd046f503f987c1c95af582c8_low_res_Claude.png",
      alt: "Claude",
    },
    {
      src: "https://parsefiles.back4app.com/JPaQcFfEEQ1ePBxbf6wvzkPMEqKYHhPYv8boI1Rc/9e80c50a5802d3b0a7ec66f3fe4ce348_low_res_Finder.png",
      alt: "Finder",
    },
    {
      src: "https://parsefiles.back4app.com/JPaQcFfEEQ1ePBxbf6wvzkPMEqKYHhPYv8boI1Rc/c2c4a538c2d42a8dc0927d7d6530d125_low_res_ChatGPT___Liquid_Glass__Default_.png",
      alt: "Chatgpt",
    },
    {
      src: "https://parsefiles.back4app.com/JPaQcFfEEQ1ePBxbf6wvzkPMEqKYHhPYv8boI1Rc/6d26d432bd65c522b0708185c0768ec3_low_res_Maps.png",
      alt: "Maps",
    },
    {
      src: "https://parsefiles.back4app.com/JPaQcFfEEQ1ePBxbf6wvzkPMEqKYHhPYv8boI1Rc/7c59c945731aecf4f91eb8c2c5f867ce_low_res_Safari.png",
      alt: "Safari",
    },
    {
      src: "https://parsefiles.back4app.com/JPaQcFfEEQ1ePBxbf6wvzkPMEqKYHhPYv8boI1Rc/b7f24edc7183f63dbe34c1943bef2967_low_res_Steam___Liquid_Glass__Default_.png",
      alt: "Steam",
    },
  ];

  return (
    <div
      className="min-h-screen h-full flex items-center justify-center font-light relative overflow-hidden w-full"
      style={{
        background: \`url("https://images.unsplash.com/photo-1432251407527-504a6b4174a2?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D") center center\`,
        animation: "moveBackground 60s linear infinite",
      }}
    >
      <GlassFilter />

      <div className="flex flex-col gap-6 items-center justify-center w-full">
        <GlassDock icons={dockIcons} href="https://x.com/notsurajgaud" />

        <GlassButton href="https://x.com/notsurajgaud">
          <div className="text-xl text-white">
            <p>How can i help you today?</p>
          </div>
        </GlassButton>
      </div>     
    </div>
  );
}



demo.tsx
import { Component } from "@/components/ui/liquid-glass";

const DemoOne = () => {
  return <Component />;
};

export { DemoOne };

\`\`\`

Extend existing Tailwind 4 index.css with this code (or if project uses Tailwind 3, extend tailwind.config.js or globals.css):
\`\`\`css
@import "tailwindcss";
@import "tw-animate-css";


@keyframes moveBackground {
  from {
    background-position: 0% 0%;
  }
  to {
    background-position: 0% -1000%;
  }
}
\`\`\`

Implementation Guidelines
 1. Analyze the component structure and identify all required dependencies
 2. Review the component's argumens and state
 3. Identify any required context providers or hooks and install them
 4. Questions to Ask
 - What data/props will be passed to this component?
 - Are there any specific state management requirements?
 - Are there any required assets (images, icons, etc.)?
 - What is the expected responsive behavior?
 - What is the best place to use this component in the app?

Steps to integrate
 0. Copy paste all the code above in the correct directories
 1. Install external dependencies
 2. Fill image assets with Unsplash stock images you know exist
 3. Use lucide-react icons for svgs or logos if component requires them`,
  },
  {
    Icon: Code2,
    title: "Liquid Glass Nav Bar",
    displayTitle: "Liquid Glass Nav Bar",
    image: "/prompts/liquid-glass-navbar.png",
    desc: 'Nimbus UI "Waterline" — a reactive WebGL liquid-glass navigation bar where water droplets stretch, split, merge, and ripple across interactive icon scenes on click or cursor movement, with zero dependencies besides React.',
    pill: "Get Prompt",
    prompt: LIQUID_GLASS_NAVBAR_PROMPT,
  },
];

// ─── Zae AI ───────────────────────────────────────────────────────────────────
// Otak jawabannya nyambung ke Gemini lewat serverless function /api/zae-chat
// (lihat file api/zae-chat.js) — API key Gemini disimpan aman di server (env var
// GEMINI_API_KEY di Vercel), TIDAK pernah dikirim ke browser.
// Ini isi portofolio yang bisa dicari & dibaca Zae AI lewat tool call-nya. Semuanya
// diambil dari data yang tampil di halaman, jadi ikut berubah kalau datanya diubah.
const LIVE_BUILDS = {
  "Zae AI": "AI chatbot",
  "Grammar Checker": "English grammar checker",
  "Instagram DL": "Instagram downloader",
  "TikTok DL": "TikTok downloader",
  "YouTube DL": "YouTube downloader",
  "Facebook DL": "Facebook downloader",
  "Twitter DL": "Twitter / X downloader",
};

const ZAE_PORTFOLIO = [
  {
    id: "profil",
    title: "Profil",
    items: [
      { title: "Irsya Zaelani (Zae)", text: "Tech Enthusiast & Student at IPB University" },
      { title: "Zae Labs", text: LABS_TEXT },
      { title: "Tentang", text: ABOUT_TEXT },
    ],
  },
  {
    id: "pengalaman",
    title: "Pengalaman",
    items: [...EXPERIENCE_TOP_JOURNEY, ...EXPERIENCE_BOTTOM_JOURNEY]
      .sort((a, b) => new Date(`${a.month} 1, ${a.year}`) - new Date(`${b.month} 1, ${b.year}`))
      .map((step) => ({ title: `${step.month} ${step.year}`, text: step.content })),
  },
  {
    id: "proyek",
    title: "Proyek",
    items: [
      ...WOKWI_PROJECTS.map((project) => ({ title: project.title, text: project.desc })),
      ...TOOLS.filter((tool) => LIVE_BUILDS[tool.name]).map((tool) => ({ title: tool.name, text: LIVE_BUILDS[tool.name], href: tool.href })),
    ],
  },
  {
    id: "sertifikat",
    title: "Sertifikat",
    items: CERTS.flatMap((cert) => cert.links.map((link) => ({ title: link.name, text: cert.title, href: link.href }))),
  },
  { id: "tools", title: "Tools", items: TOOLS.map((tool) => ({ title: tool.name, text: tool.keyword, href: tool.href })) },
  {
    id: "prompt",
    title: "Prompt",
    items: CHATGPT_PROMPTS.map((item) => ({ title: item.displayTitle || item.title, text: item.desc })),
  },
  { id: "kontak", title: "Kontak", items: SOCIAL_LINKS.map((social) => ({ title: social.label, href: social.href })) },
];

// ─── Final CTA ────────────────────────────────────────────────────────────────
function CTASection() {
  return (
    <section id="contact" className="zae-section-divider" style={{ position:"relative",background:"transparent",color:"var(--ink)",padding:"80px clamp(16px,5vw,56px) clamp(300px,37vw,720px)",boxSizing:"border-box" }}>
      <DesertScene name="fallen" focus={0.96} height={858} hold="clamp(130px, 11vw, 210px)" last />
      <div style={{ position:"relative",zIndex:1,maxWidth:1152,margin:"0 auto" }}>
        <div className="zae-mobile-flat" style={{ position:"relative",borderRadius:36,border:"1px solid rgb(var(--ink-rgb) / 0.11)",background:"rgb(var(--surface) / 0.44)",padding:"clamp(24px,5vw,52px) clamp(10px,3.5vw,44px)",boxSizing:"border-box",textAlign:"center",backdropFilter:"blur(12px)" }}>
          {/* Only the decoration is clipped: the menus of the chat may reach past the card. */}
          <div aria-hidden="true" style={{ position:"absolute",inset:0,overflow:"hidden",borderRadius:"inherit",pointerEvents:"none" }}>
            <div style={{ position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",width:600,height:300,background:"radial-gradient(ellipse,rgb(var(--accent-rgb) / 0.16) 0%,transparent 70%)" }} />
            <div style={{ position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",opacity:0.28 }}>
              <ScrollSpin size={320} accent="var(--ink)" dim={0.5} variant="arc" />
            </div>
          </div>
          <p style={{ position:"relative",display:"flex",alignItems:"center",justifyContent:"center",gap:8,fontSize:11,textTransform:"uppercase",letterSpacing:"0.3em",color:"var(--accent)",fontWeight:600,marginBottom:16 }}>
            <Sparkles size={13}/> Meet Zae AI
          </p>
          <h2 style={{ position:"relative",fontSize:"clamp(28px,4.4vw,48px)",fontWeight:500,letterSpacing:"-0.06em",lineHeight:0.98,marginBottom:14 }}>
            Ngobrol, bukan sekadar <span className="font-playfair">chat.</span>
          </h2>
          <p style={{ position:"relative",color:"rgb(var(--ink-rgb) / 0.81)",fontSize:15.5,lineHeight:1.65,maxWidth:540,margin:"0 auto 28px" }}>
            Asisten AI dari Zae Labs dalam satu ruang obrolan lengkap. Tanyakan sesuatu, tulis kode, atau visualisasikan data dengan model AI pilihanmu.
          </p>

          <div style={{ position:"relative",marginBottom:32 }}>
            <Deferred nearOnly
              fallback={
                <div style={{ height:220,display:"grid",placeItems:"center",borderRadius:24,border:"1px solid rgb(var(--ink-rgb) / 0.11)",background:"rgb(var(--surface) / 0.6)",color:"rgb(var(--ink-rgb) / 0.72)",fontSize:13 }}>
                  Loading Zae AI…
                </div>
              }
            >
              <ChatView embedded={true} minimal={true} portfolio={ZAE_PORTFOLIO} />
            </Deferred>
          </div>

          <div style={{ position:"relative",display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"center",gap:12 }}>
            <a href="#prompts" style={{ display:"inline-block",background:"var(--accent)",color:"#fff",fontSize:14,fontWeight:500,padding:"12px 28px",borderRadius:9999,transition:"all 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.background="var(--accent-deep)"; e.currentTarget.style.transform="scale(1.03)"; }}
              onMouseLeave={e => { e.currentTarget.style.background="var(--accent)"; e.currentTarget.style.transform="scale(1)"; }}>
              Get Prompts
            </a>
            <a href="https://www.instagram.com/irsyazaelani/" target="_blank" rel="noopener noreferrer"
              style={{ display:"inline-block",background:"var(--ink)",color:"rgb(var(--surface))",fontSize:14,fontWeight:600,padding:"12px 28px",borderRadius:9999,transition:"all 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.background="var(--accent)"; e.currentTarget.style.transform="scale(1.03)"; }}
              onMouseLeave={e => { e.currentTarget.style.background="var(--ink)"; e.currentTarget.style.transform="scale(1)"; }}>
              Follow @irsyazaelani
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const navCols = [
    {
      heading:"NAVIGATION",
      links:[
        { label:"About", href:"https://portofolio-iota-one-64.vercel.app/" },
        { label:"Experiments", href:"https://portofolio-iota-one-64.vercel.app/" },
        { label:"Sessions", href:"https://portofolio-iota-one-64.vercel.app/" },
        { label:"Community", href:"https://portofolio-iota-one-64.vercel.app/" },
      ],
    },
  ];

  const socials = SOCIAL_LINKS;

  return (
    <footer className="zae-footer" style={{ position:"relative",background:"transparent",color:"var(--ink)",padding:"56px clamp(20px, 5vw, 56px) 48px",borderTop:"1px solid rgb(var(--ink-rgb) / 0.09)" }}>
      <style>{`@media(max-width:959px){ .zae-footer{ padding-bottom: 120px !important; } }`}</style>
      <div style={{ maxWidth:1152,margin:"0 auto" }}>
        <div style={{ display:"flex",flexWrap:"wrap",justifyContent:"space-between",gap:40,marginBottom:40 }}>
          {/* Left brand */}
          <div style={{ maxWidth:340 }}>
            <a href="#hero" style={{ display:"flex",alignItems:"center",gap:10,marginBottom:16 }}>
              <ZaeLogo height={72} />
            </a>
            <p style={{ fontSize:13,color:"rgb(var(--ink-rgb) / 0.69)",lineHeight:1.65,marginBottom:24 }}>
              Stay connected for early access to our newest tools and local events. AI workflows, prompt systems, and web development experiments for modern builders.
            </p>
            {/* Newsletter signup pill */}
            <div style={{ display:"flex",alignItems:"center",gap:10,flexWrap:"wrap" }}>
              {socials.map(({ icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  title={label}
                  style={{ width:40,height:40,borderRadius:"50%",border:"1px solid rgb(var(--ink-rgb) / 0.2)",background:"transparent",display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,transition:"all 0.3s" }}
                  onMouseEnter={e => { e.currentTarget.style.background="rgb(var(--surface) / 0.58)"; e.currentTarget.style.borderColor="rgb(var(--ink-rgb) / 0.55)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background="transparent"; e.currentTarget.style.borderColor="rgb(var(--ink-rgb) / 0.2)"; }}>
                  {icon}
                </a>
              ))}
              <a href="https://maszae-bit.github.io/Login-Zae-Group/" target="_blank" rel="noopener noreferrer"
                style={{ height:40,padding:"0 20px",borderRadius:9999,background:"var(--ink)",color:"rgb(var(--surface))",fontSize:13,fontWeight:600,display:"inline-flex",alignItems:"center",transition:"background 0.3s" }}
                onMouseEnter={e => e.currentTarget.style.background="var(--accent)"}
                onMouseLeave={e => e.currentTarget.style.background="var(--ink)"}>
                Sign up for newsletter
              </a>
            </div>
          </div>

          <DotOrnithopter style={{ flex:"1 1 280px",maxWidth:440,minWidth:0,alignSelf:"center" }} />

          {/* Right columns */}
          <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:32 }}>
            {navCols.map(({ heading, links }) => (
              <div key={heading}>
                <h4 style={{ fontSize:10,letterSpacing:"1.5px",color:"rgb(var(--ink-rgb) / 0.63)",marginBottom:18,fontWeight:600,textTransform:"uppercase" }}>{heading}</h4>
                <ul style={{ listStyle:"none",display:"flex",flexDirection:"column",gap:13 }}>
                  {links.map(({ label, href }) => (
                    <li key={label}>
                      <a href={href} target="_blank" rel="noopener noreferrer"
                        style={{ fontSize:13,color:"rgb(var(--ink-rgb) / 0.78)",transition:"color 0.3s" }}
                        onMouseEnter={e => e.currentTarget.style.color="var(--ink)"}
                        onMouseLeave={e => e.currentTarget.style.color="rgb(var(--ink-rgb) / 0.78)"}>
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div style={{ borderTop:"1px solid rgb(var(--ink-rgb) / 0.08)",paddingTop:24 }}>
          <p style={{ fontSize:12,color:"rgb(var(--ink-rgb) / 0.6)" }}>© 2026 Zae Labs · Irsya Zaelani. Built for creators, students, and builders.</p>
        </div>
      </div>
    </footer>
  );
}

// ─── Intro Loader ─────────────────────────────────────────────────────────────
function IntroLoader({ onDone }) {
  // <html> is the scroll container here (it sets overflow-x), so lock it, not <body>.
  useLayoutEffect(() => {
    const html = document.documentElement;
    html.style.overflow = "hidden";
    html.classList.add("zae-intro", "zae-landing"); // hold the hero entrance until the reveal, the person in the scene until the letters land
    return () => {
      html.style.overflow = "";
      html.classList.remove("zae-intro", "zae-landing");
    };
  }, []);

  const revealPage = () => {
    document.documentElement.style.overflow = "";
    document.documentElement.classList.remove("zae-intro");
  };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 9999, pointerEvents: "none" }}>
      <ZaeLogoIntro onCovered={revealPage} onComplete={onDone} />
    </div>
  );
}

// ─── App Root ─────────────────────────────────────────────────────────────────
export default function App() {
  const [unlocked] = useState(true);
  const [introDone, setIntroDone] = useState(false);
  useSmoothScroll(introDone);
  useSkipOffscreen(["portfolio", "builds", "certifications", "tools"]);
  const pageRef = useRef(null);
  const navStateRef = useRef({ raf: 0, timer: 0, token: 0, cancelListeners: null });

  useEffect(() => {
    if (introDone) {
      requestAnimationFrame(() => ScrollTrigger.refresh());
      startDeferred();
    }
  }, [introDone]);

  useEffect(() => {
    const stopActiveNav = () => {
      const s = navStateRef.current;
      s.token += 1;
      if (s.raf) {
        cancelAnimationFrame(s.raf);
        s.raf = 0;
      }
      if (s.timer) {
        clearTimeout(s.timer);
        s.timer = 0;
      }
      if (s.cancelListeners) {
        s.cancelListeners();
        s.cancelListeners = null;
      }
      if (pageRef.current) {
        pageRef.current.style.transition = "";
        pageRef.current.style.opacity = "1";
      }
      if (window.__zaeNavScrolling) {
        window.__zaeNavScrolling = false;
        window.dispatchEvent(new Event("zae-nav-scroll-end"));
      }
    };

    const getTargetEl = (id) => {
      if (id === "hero") return null;
      const el = document.getElementById(id);
      if (!el) return null;
      return el.parentElement?.classList?.contains("pin-spacer") ? el.parentElement : el;
    };

    const getTargetTop = (id) => {
      if (id === "hero") return 0;
      const target = getTargetEl(id);
      if (!target) return null;
      return Math.max(0, target.getBoundingClientRect().top + window.scrollY);
    };

    const crossesPinnedOrSticky = (startY, endY) => {
      const minY = Math.min(startY, endY);
      const maxY = Math.max(startY, endY);
      const vh = window.innerHeight || 800;

      const expTarget = getTargetEl("experience");
      if (expTarget) {
        const top = expTarget.getBoundingClientRect().top + window.scrollY;
        if (minY + 40 < top && maxY > top + vh * 0.6) return true;
      }
      const galEl = document.getElementById("gallery");
      if (galEl) {
        const top = galEl.getBoundingClientRect().top + window.scrollY;
        if (minY + 40 < top && maxY > top + vh * 0.6) return true;
      }
      return false;
    };

    const navigateTo = (id) => {
      flushDeferred();
      const targetTop = getTargetTop(id);
      if (targetTop === null) return;

      stopActiveNav();
      window.dispatchEvent(new CustomEvent("zae-nav-active", { detail: { id } }));
      const s = navStateRef.current;
      const myToken = s.token;
      const startY = window.scrollY;
      const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

      if (reduced || Math.abs(targetTop - startY) < 4) {
        window.scrollTo({ top: targetTop, behavior: "instant" });
        return;
      }

      window.__zaeNavScrolling = true;

      if (crossesPinnedOrSticky(startY, targetTop) && pageRef.current) {
        const wrap = pageRef.current;
        wrap.style.transition = "opacity 160ms cubic-bezier(0.4, 0, 1, 1)";
        wrap.style.opacity = "0";

        s.timer = window.setTimeout(() => {
          if (s.token !== myToken) return;
          const jumpTop = getTargetTop(id);
          if (jumpTop !== null) {
            window.scrollTo({ top: jumpTop, behavior: "instant" });
          }
          ScrollTrigger.refresh();
          const finalTop = getTargetTop(id);
          if (finalTop !== null) {
            window.scrollTo({ top: finalTop, behavior: "instant" });
          }
          requestAnimationFrame(() => {
            if (s.token !== myToken || !pageRef.current) return;
            pageRef.current.style.transition = "opacity 280ms cubic-bezier(0.22, 1, 0.36, 1)";
            pageRef.current.style.opacity = "1";
            s.timer = window.setTimeout(() => {
              if (s.token !== myToken) return;
              if (pageRef.current) pageRef.current.style.transition = "";
              window.__zaeNavScrolling = false;
              window.dispatchEvent(new Event("zae-nav-scroll-end"));
            }, 290);
          });
        }, 165);
        return;
      }

      // Direct rAF ease-in-out scroll for smooth nearby transitions
      const dist = Math.abs(targetTop - startY);
      const duration = Math.min(760, Math.max(380, 320 + dist * 0.24));
      const startTime = performance.now();
      const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

      const onUserInterrupt = () => stopActiveNav();
      window.addEventListener("wheel", onUserInterrupt, { passive: true, once: true });
      window.addEventListener("touchstart", onUserInterrupt, { passive: true, once: true });
      s.cancelListeners = () => {
        window.removeEventListener("wheel", onUserInterrupt);
        window.removeEventListener("touchstart", onUserInterrupt);
      };

      const step = (now) => {
        if (s.token !== myToken) return;
        const t = Math.min(1, (now - startTime) / duration);
        const liveTop = getTargetTop(id) ?? targetTop;
        const curY = startY + (liveTop - startY) * easeInOutCubic(t);
        window.scrollTo({ top: curY, behavior: "instant" });
        if (t < 1) {
          s.raf = requestAnimationFrame(step);
        } else {
          s.raf = 0;
          if (s.cancelListeners) {
            s.cancelListeners();
            s.cancelListeners = null;
          }
          window.__zaeNavScrolling = false;
          window.dispatchEvent(new Event("zae-nav-scroll-end"));
        }
      };

      s.raf = requestAnimationFrame(step);
    };

    const onAnchorClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const id = href.slice(1);
      if (id !== "hero" && !document.getElementById(id)) return;
      e.preventDefault();
      navigateTo(id);
    };

    const onCustomNavigate = (e) => {
      const id = e?.detail?.id;
      if (!id) return;
      if (id !== "hero" && !document.getElementById(id)) return;
      e.preventDefault();
      navigateTo(id);
    };

    document.addEventListener("click", onAnchorClick);
    window.addEventListener("zae-navigate", onCustomNavigate);
    return () => {
      stopActiveNav();
      document.removeEventListener("click", onAnchorClick);
      window.removeEventListener("zae-navigate", onCustomNavigate);
    };
  }, []);

  return (
    <>
      <style>{SONG_CSS}</style>
      <style>{GLOBAL_CSS}</style>
      {!introDone && <IntroLoader onDone={() => setIntroDone(true)} />}
      <AmbientBackdrop />
      <GalaxyBackdrop />
      <Nav unlocked={unlocked} />
      <div ref={pageRef} style={{ position:"relative",zIndex:1,minHeight:"100vh",background:"transparent",letterSpacing:"-0.02em",fontFamily:"'Inter',sans-serif" }}>
        <HeroSection />
        <PortfolioHero />
        <BuildsSection />
        <ExperienceSection />
        <CertificationsSection />
        <GalleryScrollSection />
        <ToolsSection />
        <PromptsSection />
        <CTASection />
        <Footer />
      </div>
    </>
  );
}
