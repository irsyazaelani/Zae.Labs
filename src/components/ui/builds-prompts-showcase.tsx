"use client";

import { DesertScene } from "@/components/ui/desert-scene";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Code2, Copy, Cpu, Sparkles, X } from "lucide-react";
import { useSong } from "./song-themes";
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
        className="absolute inset-0 bg-ink/45 backdrop-blur-sm transition-opacity duration-300"
        style={{ opacity: visible ? 1 : 0 }}
      />
      <div
        className="relative w-full max-w-[840px] max-h-[88vh] overflow-y-auto rounded-t-[28px] border border-ink/15 border-b-0 bg-surface/95 px-5 sm:px-7 pt-5 pb-8 text-ink shadow-[0_-20px_60px_rgb(var(--shade) / 0.22)] backdrop-blur-xl transition-transform duration-300"
        style={{
          transform: visible ? "translateY(0)" : "translateY(100%)",
        }}
      >
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-surface/80" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-ink/15 bg-surface/60 text-ink hover:bg-surface/80 transition-colors cursor-pointer"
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
  const song = useSong();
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

    const promptCovers = [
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
      image: item.image || `/covers/${promptCovers[idx % promptCovers.length]}.webp`,
      item,
    }));

    return [...wokwiEntries, ...promptEntries];
  }, [wokwiProjects, promptItems]);

  // The folders under Portfolio open a project here without leaving their place.
  useEffect(() => {
    const onOpen = (e: Event) => {
      const image = (e as CustomEvent<{ image?: string }>).detail?.image;
      const entry = allEntries.find((item) => item.kind === "wokwi" && item.image === image);
      if (!entry) return;
      setCopied(false);
      e.preventDefault();
      setWokwiTab("circuit");
      setSelected(entry);
    };
    window.addEventListener("zae-open-build", onOpen);
    return () => window.removeEventListener("zae-open-build", onOpen);
  }, [allEntries]);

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
      className="zae-section-divider relative w-full bg-transparent pb-[clamp(420px,45vw,880px)] text-ink"
    >
      <DesertScene name="strike" focus={0.62} height={1000} />
      <span id="prompt-library" className="sr-only" aria-hidden="true" />

      <ArcGallery
        items={arcItems}
        curve={1}
        split={1}
        parallax={1}
        ratio={1.48}
        accent={song.vars.ink}
        ink={`rgb(${song.vars["ink-rgb"]} / 0.8)`}
        titleWeight={500}
        captionWeight={400}
        wheelMode="horizontal"
        carouselRef={galleryRef}
        onItemSelect={handleSelectItem}
        cursor={
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[color:var(--accent)] text-[12px] font-semibold text-white shadow-[0_14px_34px_rgb(var(--accent-rgb)/0.5)]">
            Open
          </span>
        }
      >
        <div className="mx-auto max-w-[1152px] px-5 pt-24 sm:pt-28 md:px-10">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[color:var(--accent)]">
            Wokwi Circuits &amp; Prompt Library
          </p>

          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-[clamp(28px,4.5vw,52px)] font-medium leading-[0.98] tracking-[-0.055em] text-ink">
                Circuits &amp; ready-to-use <span className="font-playfair">prompts.</span>
              </h2>
              <p className="mt-2.5 max-w-[560px] text-[14px] sm:text-[15px] leading-[1.6] text-ink/80">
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
                        ? "bg-[color:var(--accent)] border-[color:var(--accent)] text-white"
                        : "bg-surface/45 border-ink/15 text-ink/85 hover:text-ink hover:border-ink/30"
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
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/15 bg-surface/50 text-ink/90 hover:bg-surface/70 hover:text-ink transition-colors cursor-pointer"
                >
                  <ArrowLeft size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => galleryRef.current?.stepBy(1)}
                  aria-label="Next project or prompt"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/15 bg-surface/50 text-ink/90 hover:bg-surface/70 hover:text-ink transition-colors cursor-pointer"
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
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[rgb(var(--accent-rgb)/0.15)] text-[color:var(--accent)]">
                  <Cpu size={16} />
                </div>
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[color:var(--accent)]">
                    Wokwi Circuit Project
                  </span>
                  <h3 className="text-lg sm:text-xl font-semibold text-ink">
                    {selected.project.title}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-1.5 rounded-full border border-ink/12 bg-surface/45 p-1">
                <button
                  type="button"
                  onClick={() => setWokwiTab("circuit")}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    wokwiTab === "circuit"
                      ? "bg-[color:var(--accent)] text-white"
                      : "text-ink/85 hover:text-ink"
                  }`}
                >
                  Circuit Diagram
                </button>
                <button
                  type="button"
                  onClick={() => setWokwiTab("code")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    wokwiTab === "code"
                      ? "bg-[color:var(--accent)] text-white"
                      : "text-ink/85 hover:text-ink"
                  }`}
                >
                  <Code2 size={12} />
                  <span>{selected.project.pill || "Get Code"}</span>
                </button>
              </div>
            </div>

            {wokwiTab === "circuit" ? (
              <div>
                <div className="aspect-video w-full overflow-hidden rounded-2xl border border-ink/10 bg-black">
                  <img
                    src={selected.project.image}
                    alt={selected.project.title}
                    className="h-full w-full object-cover block"
                  />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink/80">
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
                <pre className="m-0 max-h-[55vh] overflow-auto rounded-2xl border border-ink/15 bg-ink p-4 sm:p-5 pt-12 sm:pt-5 sm:pr-24 text-[13px] leading-relaxed text-white/85 font-mono">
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
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[rgb(var(--accent-rgb)/0.15)] text-[color:var(--accent)]">
                  <Sparkles size={16} />
                </div>
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[color:var(--accent)]">
                    Claude AI Prompt System
                  </span>
                  <h3 className="text-lg sm:text-xl font-semibold text-ink">
                    {selected.displayTitle}
                  </h3>
                </div>
              </div>

              {selected.item.image && (
                <div className="flex items-center gap-1.5 rounded-full border border-ink/12 bg-surface/45 p-1">
                  <button
                    type="button"
                    onClick={() => setPromptTab("prompt")}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                      promptTab === "prompt"
                        ? "bg-[color:var(--accent)] text-white"
                        : "text-ink/85 hover:text-ink"
                    }`}
                  >
                    {selected.item.pill || "Get Prompt"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPromptTab("preview")}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                      promptTab === "preview"
                        ? "bg-[color:var(--accent)] text-white"
                        : "text-ink/85 hover:text-ink"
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
                  <div className="flex min-h-[260px] flex-col items-center justify-center gap-5 rounded-2xl border border-ink/10 bg-[#DCEBF5] p-6">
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
                  <div className="aspect-video w-full overflow-hidden rounded-2xl border border-ink/10 bg-white">
                    <img
                      src={selected.item.image}
                      alt={selected.displayTitle}
                      className="h-full w-full object-contain block"
                    />
                  </div>
                )}
                <p className="mt-4 text-sm leading-relaxed text-ink/80">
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
                  <pre className="m-0 max-h-[55vh] overflow-auto whitespace-pre-wrap rounded-2xl border border-ink/15 bg-ink p-4 sm:p-5 pt-12 sm:pt-5 sm:pr-24 text-[13px] leading-relaxed text-white/85 font-mono">
                    <code>{selected.item.prompt}</code>
                  </pre>
                </div>

                <p className="mt-3.5 text-xs text-ink/70">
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
