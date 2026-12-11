"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Code2, Copy, Cpu, Sparkles, X } from "lucide-react";
import ArcGallery, { type ArcGalleryHandle, type ArcItem } from "./arc-gallery";
import { LiquidNavbar, NimbusIcons } from "./liquid-glass-navbar";

export interface WokwiProjectItem {
  title: string;
  desc: string;
  pill?: string;
  image: string;
  code: string;
}

export interface PromptLibraryItem {
  title: string;
  displayTitle?: string;
  desc: string;
  pill?: string;
  image?: string;
  prompt: string;
}

type UnifiedShowcaseEntry =
  | {
      kind: "wokwi";
      id: string;
      displayTitle: string;
      caption: string;
      image: string;
      project: WokwiProjectItem;
    }
  | {
      kind: "prompt";
      id: string;
      displayTitle: string;
      caption: string;
      image: string;
      item: PromptLibraryItem;
    };

type FilterTab = "all" | "wokwi" | "prompt";

const promptCoverCache: Record<string, string> = {};

/**
 * Generates crisp offscreen canvas cover previews tailored to each prompt's visual aesthetic,
 * guaranteeing instant offline/CORS-safe WebGL2 texture uploads.
 */
function buildPromptCover(variant: "prisma" | "power-ai" | "liquid-glass"): string {
  if (typeof document === "undefined") return "";
  if (promptCoverCache[variant]) return promptCoverCache[variant];

  const W = 1080;
  const H = 730;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");
  if (!ctx) return "";

  if (variant === "prisma") {
    ctx.fillStyle = "#080808";
    ctx.fillRect(0, 0, W, H);
    const glow = ctx.createRadialGradient(W * 0.5, H * 0.25, 20, W * 0.5, H * 0.35, 520);
    glow.addColorStop(0, "rgba(222, 219, 200, 0.16)");
    glow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    // Subtle editorial bento preview cards inside canvas
    ctx.strokeStyle = "rgba(222, 219, 200, 0.18)";
    ctx.lineWidth = 2;
    [
      [110, 420, 270, 210],
      [405, 420, 270, 210],
      [700, 420, 270, 210],
    ].forEach(([x, y, rw, rh]) => {
      ctx.fillStyle = "#141414";
      ctx.beginPath();
      ctx.roundRect(x, y, rw, rh, 18);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "rgba(222, 219, 200, 0.35)";
      ctx.fillRect(x + 26, y + 34, 68, 8);
      ctx.fillStyle = "rgba(222, 219, 200, 0.18)";
      ctx.fillRect(x + 26, y + 58, 175, 6);
      ctx.fillRect(x + 26, y + 76, 130, 6);
    });

    ctx.fillStyle = "rgba(222, 219, 200, 0.55)";
    ctx.font = "600 18px ui-monospace, monospace";
    ctx.fillText("PROMPT SYSTEM · CREATIVE STUDIO SPEC", 110, 124);

    ctx.fillStyle = "#E1E0CC";
    ctx.font = "600 102px Georgia, serif";
    ctx.fillText("Prisma", 110, 245);

    ctx.fillStyle = "rgba(222, 219, 200, 0.65)";
    ctx.font = "400 28px system-ui, sans-serif";
    ctx.fillText("Hero + Scroll Narrative + Cream-on-Black Editorial Palette", 110, 315);
  } else if (variant === "power-ai") {
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#050714");
    bg.addColorStop(0.55, "#0d0b26");
    bg.addColorStop(1, "#090612");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const orb = ctx.createRadialGradient(W * 0.68, H * 0.42, 30, W * 0.68, H * 0.42, 420);
    orb.addColorStop(0, "rgba(255, 168, 76, 0.48)");
    orb.addColorStop(0.45, "rgba(124, 58, 237, 0.34)");
    orb.addColorStop(1, "rgba(15, 23, 42, 0)");
    ctx.fillStyle = orb;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = "rgba(255,255,255,0.08)";
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(110, 88, 300, 44, 22);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#d8d5ff";
    ctx.font = "600 16px ui-monospace, monospace";
    ctx.fillText("HERO SECTION ARCHITECTURE", 136, 116);

    const txtGrad = ctx.createLinearGradient(110, 210, 620, 320);
    txtGrad.addColorStop(0, "#ffffff");
    txtGrad.addColorStop(0.55, "#a78bfa");
    txtGrad.addColorStop(1, "#fb923c");
    ctx.fillStyle = txtGrad;
    ctx.font = "700 106px system-ui, sans-serif";
    ctx.fillText("Power AI", 110, 300);

    ctx.fillStyle = "rgba(255,255,255,0.72)";
    ctx.font = "400 28px system-ui, sans-serif";
    ctx.fillText("Full-Bleed Backdrop + Liquid Glass Marquee + CTA Prompt", 110, 372);

    ctx.fillStyle = "rgba(255,255,255,0.08)";
    ctx.beginPath();
    ctx.roundRect(110, 520, 860, 88, 44);
    ctx.fill();
    ctx.stroke();
  } else {
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#0b0d14");
    bg.addColorStop(1, "#18131d");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const orbA = ctx.createRadialGradient(340, 290, 20, 340, 290, 280);
    orbA.addColorStop(0, "rgba(232, 112, 42, 0.55)");
    orbA.addColorStop(1, "rgba(232, 112, 42, 0)");
    ctx.fillStyle = orbA;
    ctx.fillRect(0, 0, W, H);

    const orbB = ctx.createRadialGradient(780, 460, 20, 780, 460, 290);
    orbB.addColorStop(0, "rgba(56, 189, 248, 0.42)");
    orbB.addColorStop(1, "rgba(56, 189, 248, 0)");
    ctx.fillStyle = orbB;
    ctx.fillRect(0, 0, W, H);

    // Layered frosted glass dock mockup
    ctx.fillStyle = "rgba(255, 255, 255, 0.10)";
    ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(140, 175, 800, 380, 42);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "rgba(255, 255, 255, 0.14)";
    ctx.beginPath();
    ctx.roundRect(220, 405, 640, 96, 30);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.font = "600 68px system-ui, sans-serif";
    ctx.fillText("Liquid Glass UI", 210, 290);

    ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
    ctx.font = "400 26px system-ui, sans-serif";
    ctx.fillText("SVG Refraction Filter + Specular Edge Highlight Spec", 210, 345);
  }

  promptCoverCache[variant] = c.toDataURL("image/png");
  return promptCoverCache[variant];
}

function ModalSheet({
  open,
  onClose,
  children,
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const raf = requestAnimationFrame(() => setVisible(true));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      setVisible(false);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-end justify-center">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/75 backdrop-blur-sm transition-opacity duration-300"
        style={{ opacity: visible ? 1 : 0 }}
      />
      <div
        className="relative w-full max-w-[840px] max-h-[88vh] overflow-y-auto rounded-t-[28px] border border-white/15 border-b-0 bg-[#0d0d11]/95 px-5 sm:px-7 pt-5 pb-8 text-white shadow-[0_-20px_60px_rgba(0,0,0,0.6)] backdrop-blur-xl transition-transform duration-300"
        style={{
          transform: visible ? "translateY(0)" : "translateY(100%)",
        }}
      >
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/20" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
        >
          <X size={16} />
        </button>
        {children}
      </div>
    </div>
  );
}

interface BuildsPromptsShowcaseProps {
  wokwiProjects: WokwiProjectItem[];
  promptItems: PromptLibraryItem[];
}

export default function BuildsPromptsShowcase({
  wokwiProjects,
  promptItems,
}: BuildsPromptsShowcaseProps) {
  const [filter, setFilter] = useState<FilterTab>("all");
  const [selected, setSelected] = useState<UnifiedShowcaseEntry | null>(null);
  const [wokwiTab, setWokwiTab] = useState<"circuit" | "code">("circuit");
  const [promptTab, setPromptTab] = useState<"prompt" | "preview">("prompt");
  const [copied, setCopied] = useState(false);
  const galleryRef = useRef<ArcGalleryHandle | null>(null);

  const allEntries = useMemo<UnifiedShowcaseEntry[]>(() => {
    const wokwiEntries: UnifiedShowcaseEntry[] = wokwiProjects.map((project, idx) => ({
      kind: "wokwi",
      id: `wokwi-${idx}`,
      displayTitle: project.title,
      caption: project.desc,
      image: project.image,
      project,
    }));

    const promptCovers: Array<"prisma" | "power-ai" | "liquid-glass"> = [
      "prisma",
      "power-ai",
      "liquid-glass",
    ];
    const promptNames = [
      "Prisma Studio Prompt",
      "Power AI Hero Prompt",
      "Liquid Glass UI",
      "Liquid Glass Nav Bar",
    ];

    const promptEntries: UnifiedShowcaseEntry[] = promptItems.map((item, idx) => ({
      kind: "prompt",
      id: `prompt-${idx}`,
      displayTitle: item.displayTitle || promptNames[idx] || item.title,
      caption: item.desc,
      image: item.image || buildPromptCover(promptCovers[idx % promptCovers.length]),
      item,
    }));

    return [...wokwiEntries, ...promptEntries];
  }, [wokwiProjects, promptItems]);

  const filteredEntries = useMemo(() => {
    if (filter === "all") return allEntries;
    return allEntries.filter((entry) => entry.kind === filter);
  }, [allEntries, filter]);

  const arcItems = useMemo<ArcItem[]>(
    () =>
      filteredEntries.map((entry) => ({
        image: entry.image,
        title: entry.displayTitle,
        caption: entry.caption,
      })),
    [filteredEntries]
  );

  const handleSelectItem = (_item: ArcItem, index: number) => {
    const entry = filteredEntries[index];
    if (!entry) return;
    setCopied(false);
    setWokwiTab("circuit");
    setPromptTab("prompt");
    setSelected(entry);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    });
  };

  return (
    <section
      id="prompts"
      className="zae-section-divider relative w-full bg-transparent text-white"
    >
      <span id="prompt-library" className="sr-only" aria-hidden="true" />

      <ArcGallery
        items={arcItems}
        curve={1}
        split={1}
        parallax={1}
        ratio={1.48}
        accent="#f4efe6"
        ink="rgba(255,255,255,0.66)"
        titleWeight={500}
        captionWeight={400}
        wheelMode="horizontal"
        carouselRef={galleryRef}
        onItemSelect={handleSelectItem}
        cursor={
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#e8702a] text-[12px] font-semibold text-white shadow-[0_14px_34px_rgba(232,112,42,0.5)]">
            Open
          </span>
        }
      >
        <div className="mx-auto max-w-[1152px] px-5 pt-24 sm:pt-28 md:px-10">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#e8702a]">
            Wokwi Circuits &amp; Prompt Library
          </p>

          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-[clamp(28px,4.5vw,52px)] font-medium leading-[0.98] tracking-[-0.055em] text-white">
                Circuits &amp; ready-to-use <span className="font-playfair">prompts.</span>
              </h2>
              <p className="mt-2.5 max-w-[560px] text-[14px] sm:text-[15px] leading-[1.6] text-white/60">
                Eksperimen Arduino/ESP32 dari Wokwi dan sistem prompt siap pakai untuk Claude AI dalam satu galeri interaktif — klik kartu mana saja untuk lihat rangkaian, kode, atau copy prompt.
              </p>
            </div>

            <div className="pointer-events-auto flex flex-wrap items-center gap-2 shrink-0">
              {(
                [
                  { id: "all", label: `All (${allEntries.length})` },
                  { id: "wokwi", label: `Wokwi Circuits (${wokwiProjects.length})` },
                  { id: "prompt", label: `Claude Prompts (${promptItems.length})` },
                ] as Array<{ id: FilterTab; label: string }>
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                      active
                        ? "bg-[#e8702a] border-[#e8702a] text-white"
                        : "bg-white/[0.05] border-white/15 text-white/70 hover:text-white hover:border-white/30"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}

              <div className="ml-1 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => galleryRef.current?.stepBy(-1)}
                  aria-label="Previous project or prompt"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/80 hover:bg-white/15 hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowLeft size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => galleryRef.current?.stepBy(1)}
                  aria-label="Next project or prompt"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/80 hover:bg-white/15 hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </ArcGallery>

      <ModalSheet open={selected !== null} onClose={() => setSelected(null)}>
        {selected?.kind === "wokwi" && (
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 pr-9">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e8702a]/15 text-[#e8702a]">
                  <Cpu size={16} />
                </div>
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e8702a]">
                    Wokwi Circuit Project
                  </span>
                  <h3 className="text-lg sm:text-xl font-semibold text-white">
                    {selected.project.title}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] p-1">
                <button
                  type="button"
                  onClick={() => setWokwiTab("circuit")}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    wokwiTab === "circuit"
                      ? "bg-[#e8702a] text-white"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  Circuit Diagram
                </button>
                <button
                  type="button"
                  onClick={() => setWokwiTab("code")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    wokwiTab === "code"
                      ? "bg-[#e8702a] text-white"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  <Code2 size={12} />
                  <span>{selected.project.pill || "Get Code"}</span>
                </button>
              </div>
            </div>

            {wokwiTab === "circuit" ? (
              <div>
                <div className="aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black">
                  <img
                    src={selected.project.image}
                    alt={selected.project.title}
                    className="h-full w-full object-cover block"
                  />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-white/65">
                  {selected.project.desc}
                </p>
              </div>
            ) : (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => handleCopy(selected.project.code)}
                  className="absolute right-3 top-3 flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-xs text-white hover:bg-white/20 transition-colors cursor-pointer"
                >
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
                <pre className="m-0 max-h-[55vh] overflow-auto rounded-2xl border border-white/10 bg-black/50 p-4 sm:p-5 pt-12 sm:pt-5 sm:pr-24 text-[13px] leading-relaxed text-white/85 font-mono">
                  <code>{selected.project.code}</code>
                </pre>
              </div>
            )}
          </div>
        )}

        {selected?.kind === "prompt" && (
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 pr-9">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e8702a]/15 text-[#e8702a]">
                  <Sparkles size={16} />
                </div>
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e8702a]">
                    Claude AI Prompt System
                  </span>
                  <h3 className="text-lg sm:text-xl font-semibold text-white">
                    {selected.displayTitle}
                  </h3>
                </div>
              </div>

              {selected.item.image && (
                <div className="flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] p-1">
                  <button
                    type="button"
                    onClick={() => setPromptTab("prompt")}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                      promptTab === "prompt"
                        ? "bg-[#e8702a] text-white"
                        : "text-white/70 hover:text-white"
                    }`}
                  >
                    {selected.item.pill || "Get Prompt"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPromptTab("preview")}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                      promptTab === "preview"
                        ? "bg-[#e8702a] text-white"
                        : "text-white/70 hover:text-white"
                    }`}
                  >
                    UI Preview
                  </button>
                </div>
              )}
            </div>

            {promptTab === "preview" && selected.item.image ? (
              <div>
                {selected.displayTitle === "Liquid Glass Nav Bar" ? (
                  <div className="flex min-h-[260px] flex-col items-center justify-center gap-5 rounded-2xl border border-white/10 bg-[#DCEBF5] p-6">
                    <LiquidNavbar
                      tone="light"
                      defaultActive={0}
                      sound={false}
                      items={[
                        { label: "Home", icon: NimbusIcons.home, fx: "glow" },
                        { label: "Explore", icon: NimbusIcons.globe, fx: "spin" },
                        { label: "Flights", icon: NimbusIcons.plane, fx: "plane" },
                        { label: "Weather", icon: NimbusIcons.drop, fx: "drop" },
                        { label: "Profile", icon: NimbusIcons.user, fx: "wave" },
                      ]}
                    />
                    <span className="text-xs font-medium text-[#0B132B]/60">
                      Interactive WebGL preview — click any pill item to test droplet physics
                    </span>
                  </div>
                ) : (
                  <div className="aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-white">
                    <img
                      src={selected.item.image}
                      alt={selected.displayTitle}
                      className="h-full w-full object-contain block"
                    />
                  </div>
                )}
                <p className="mt-4 text-sm leading-relaxed text-white/65">
                  {selected.caption}
                </p>
              </div>
            ) : (
              <>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => handleCopy(selected.item.prompt)}
                    className="absolute right-3 top-3 flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-xs text-white hover:bg-white/20 transition-colors cursor-pointer"
                  >
                    {copied ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>
                  <pre className="m-0 max-h-[55vh] overflow-auto whitespace-pre-wrap rounded-2xl border border-white/10 bg-black/50 p-4 sm:p-5 pt-12 sm:pt-5 sm:pr-24 text-[13px] leading-relaxed text-white/85 font-mono">
                    <code>{selected.item.prompt}</code>
                  </pre>
                </div>

                <p className="mt-3.5 text-xs text-white/50">
                  Copy prompt ini lalu paste ke Claude AI.
                </p>
              </>
            )}
          </div>
        )}
      </ModalSheet>
    </section>
  );
}
